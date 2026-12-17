import test from "node:test";
import assert from "node:assert/strict";
import { getPrisma } from "../../src/lib/prisma.js";
import { hashPassword, verifyPassword } from "../../src/modules/auth/password.js";
import {
  forgotPassword,
  hashPasswordResetToken,
  resetPassword
} from "../../src/modules/auth/password-reset.js";
import { createSession, findSession } from "../../src/modules/auth/session.js";

// Runs only through `pnpm test:db`, which points DATABASE_URL at a disposable DB.
const skip = !process.env.TEST_DATABASE_URL;

process.env.SESSION_SECRET = "test-secret-that-is-long-enough-123456";

async function withUser(t) {
  const prisma = getPrisma();
  const user = await prisma.user.create({
    data: {
      email: `reset-${Date.now()}-${Math.random().toString(36).slice(2)}@example.com`,
      passwordHash: await hashPassword("old-password-123")
    }
  });

  t.after(async () => {
    await prisma.user.delete({ where: { id: user.id } }).catch(() => {});
  });

  return user;
}

function captureResetToken() {
  const sent = [];
  const mailer = {
    sendPasswordResetEmail: async (message) => {
      sent.push(message);
    }
  };

  return { mailer, sent };
}

test("forgot to reset password stores a hash, revokes sessions, and is single-use", { skip }, async (t) => {
  const prisma = getPrisma();
  const user = await withUser(t);
  const { mailer, sent } = captureResetToken();

  const forgot = await forgotPassword(
    { email: user.email },
    { mailer, webOrigin: "https://app.example.com" }
  );

  assert.equal(forgot.status, 202);
  assert.equal(sent.length, 1);

  const token = new URL(sent[0].resetUrl).searchParams.get("token");
  const stored = await prisma.passwordResetToken.findFirst({
    where: { userId: user.id }
  });

  assert.ok(token);
  assert.ok(stored);
  assert.equal(stored.tokenHash, hashPasswordResetToken(token));
  assert.notEqual(stored.tokenHash, token);
  assert.equal(stored.usedAt, null);

  const remainingMs = stored.expiresAt.getTime() - Date.now();
  assert.ok(remainingMs > 29 * 60 * 1000 && remainingMs <= 30 * 60 * 1000);

  const session = await createSession(user.id);
  const result = await resetPassword({
    token,
    password: "new-password-123"
  });

  assert.equal(result.status, 204);

  const updated = await prisma.user.findUnique({ where: { id: user.id } });
  assert.equal(await verifyPassword("new-password-123", updated.passwordHash), true);
  assert.equal(await verifyPassword("old-password-123", updated.passwordHash), false);
  assert.equal(await findSession(session.token), null);

  const consumed = await prisma.passwordResetToken.findUnique({
    where: { id: stored.id }
  });
  assert.ok(consumed.usedAt);

  const replay = await resetPassword({
    token,
    password: "another-password-123"
  });
  assert.equal(replay.status, 400);
});

test("a new forgot-password request invalidates the previous token", { skip }, async (t) => {
  const prisma = getPrisma();
  const user = await withUser(t);
  const { mailer, sent } = captureResetToken();

  await forgotPassword({ email: user.email }, { mailer });
  await forgotPassword({ email: user.email }, { mailer });

  const firstToken = new URL(sent[0].resetUrl).searchParams.get("token");
  const secondToken = new URL(sent[1].resetUrl).searchParams.get("token");

  assert.equal(
    await prisma.passwordResetToken.count({ where: { userId: user.id } }),
    1
  );

  const oldResult = await resetPassword({
    token: firstToken,
    password: "new-password-123"
  });
  assert.equal(oldResult.status, 400);

  const newResult = await resetPassword({
    token: secondToken,
    password: "new-password-123"
  });
  assert.equal(newResult.status, 204);
});
