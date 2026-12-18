import test from "node:test";
import assert from "node:assert/strict";
import { createEmailSender } from "../src/lib/email.js";
import { verifyPassword } from "../src/modules/auth/password.js";
import {
  RESET_TOKEN_TTL_MINUTES,
  createPasswordResetToken,
  forgotPassword,
  hashPasswordResetToken,
  passwordResetUrl,
  resetPassword
} from "../src/modules/auth/password-reset.js";

const NOW = Date.UTC(2026, 0, 1);
const USER = { id: "user-1", email: "user@example.com" };

function createFakeRepository({ user = USER, tokens = [] } = {}) {
  const state = {
    user,
    tokens: tokens.map((token) => ({ ...token })),
    passwordHash: "old-password-hash",
    passwordUpdates: [],
    deletedSessionsFor: [],
    transactions: 0
  };

  const repository = {
    async findUserByEmail(email) {
      return state.user?.email === email ? state.user : null;
    },
    async transaction(work) {
      state.transactions += 1;
      return work(repository);
    },
    async deletePasswordResetTokensByUser(userId) {
      state.tokens = state.tokens.filter((token) => token.userId !== userId);
      return { count: 0 };
    },
    async createPasswordResetToken(data) {
      const token = {
        id: `reset-${state.tokens.length + 1}`,
        ...data,
        usedAt: null
      };
      state.tokens.push(token);
      return token;
    },
    async findPasswordResetTokenByHash(tokenHash) {
      return state.tokens.find((token) => token.tokenHash === tokenHash) ?? null;
    },
    async markPasswordResetTokenUsed(id, usedAt) {
      const token = state.tokens.find((entry) => entry.id === id);

      if (!token || token.usedAt) return { count: 0 };

      token.usedAt = usedAt;
      return { count: 1 };
    },
    async updateUserPassword(userId, passwordHash) {
      state.passwordUpdates.push({ userId, passwordHash });
      state.passwordHash = passwordHash;
      return { id: userId };
    },
    async deleteSessionsByUserId(userId) {
      state.deletedSessionsFor.push(userId);
      return { count: 1 };
    }
  };

  return { repository, state };
}

function tokenFromResetUrl(resetUrl) {
  return new URL(resetUrl).searchParams.get("token");
}

test("reset tokens are random and stored hashed", () => {
  const first = createPasswordResetToken();
  const second = createPasswordResetToken();

  assert.notEqual(first, second);
  assert.notEqual(hashPasswordResetToken(first), first);
  assert.equal(hashPasswordResetToken(first), hashPasswordResetToken(first));
});

test("password reset URL uses WEB_ORIGIN and encodes the token", () => {
  assert.equal(
    passwordResetUrl("abc123", "https://app.example.com/"),
    "https://app.example.com/reset-password?token=abc123"
  );
});

test("forgotPassword rejects malformed email before touching storage", async () => {
  const { repository, state } = createFakeRepository();
  const mailer = { sendPasswordResetEmail: async () => {} };
  const result = await forgotPassword(
    { email: "not-an-email" },
    { repository, mailer }
  );

  assert.equal(result.status, 400);
  assert.equal(state.transactions, 0);
});

test("forgotPassword returns generic 202 for unknown email and sends nothing", async () => {
  const { repository, state } = createFakeRepository({ user: null });
  const sent = [];
  const result = await forgotPassword(
    { email: "missing@example.com" },
    {
      repository,
      mailer: {
        sendPasswordResetEmail: async (message) => sent.push(message)
      }
    }
  );

  assert.equal(result.status, 202);
  assert.equal(state.transactions, 0);
  assert.equal(state.tokens.length, 0);
  assert.equal(sent.length, 0);
});

test("forgotPassword stores one hashed token, replaces old tokens, and emails link", async () => {
  const oldToken = {
    id: "old",
    userId: USER.id,
    tokenHash: "old-hash",
    expiresAt: new Date(NOW + 1000),
    usedAt: null
  };
  const { repository, state } = createFakeRepository({ tokens: [oldToken] });
  const sent = [];
  const result = await forgotPassword(
    { email: " User@Example.COM " },
    {
      repository,
      now: () => NOW,
      webOrigin: "https://app.example.com",
      mailer: {
        sendPasswordResetEmail: async (message) => sent.push(message)
      }
    }
  );

  assert.equal(result.status, 202);
  assert.equal(state.tokens.length, 1);
  assert.equal(state.tokens[0].userId, USER.id);
  assert.equal(
    state.tokens[0].expiresAt.getTime(),
    NOW + RESET_TOKEN_TTL_MINUTES * 60 * 1000
  );
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, USER.email);
  assert.equal(sent[0].expiresInMinutes, RESET_TOKEN_TTL_MINUTES);

  const token = tokenFromResetUrl(sent[0].resetUrl);
  assert.ok(token);
  assert.equal(state.tokens[0].tokenHash, hashPasswordResetToken(token));
  assert.notEqual(state.tokens[0].tokenHash, token);
});

test("forgotPassword can defer email delivery until after responding", async () => {
  const { repository, state } = createFakeRepository();
  let task = null;
  let sent = 0;
  const result = await forgotPassword(
    { email: USER.email },
    {
      repository,
      defer: (work) => {
        task = work;
      },
      mailer: {
        sendPasswordResetEmail: async () => {
          sent += 1;
        }
      }
    }
  );

  assert.equal(result.status, 202);
  assert.equal(state.tokens.length, 1);
  assert.equal(typeof task, "function");
  assert.equal(sent, 0);

  await task();
  assert.equal(sent, 1);
});

test("forgotPassword still returns 202 when email delivery fails", async () => {
  const { repository, state } = createFakeRepository();
  const originalError = console.error;
  const logged = [];

  console.error = (...args) => logged.push(args);

  try {
    const result = await forgotPassword(
      { email: USER.email },
      {
        repository,
        mailer: {
          sendPasswordResetEmail: async () => {
            throw new Error("Gmail is down");
          }
        }
      }
    );

    assert.equal(result.status, 202);
    assert.equal(state.tokens.length, 1);
    assert.equal(logged.length, 1);
  } finally {
    console.error = originalError;
  }
});

test("resetPassword validates password before using the token", async () => {
  const { repository, state } = createFakeRepository();
  const result = await resetPassword(
    { token: "some-token", password: "short" },
    { repository }
  );

  assert.equal(result.status, 400);
  assert.equal(state.transactions, 0);
});

test("resetPassword rejects unknown, expired, and used tokens", async () => {
  const token = "valid-token";
  const cases = [
    [],
    [
      {
        id: "expired",
        userId: USER.id,
        tokenHash: hashPasswordResetToken(token),
        expiresAt: new Date(NOW),
        usedAt: null
      }
    ],
    [
      {
        id: "used",
        userId: USER.id,
        tokenHash: hashPasswordResetToken(token),
        expiresAt: new Date(NOW + 60_000),
        usedAt: new Date(NOW - 1)
      }
    ]
  ];

  for (const tokens of cases) {
    const { repository, state } = createFakeRepository({ tokens });
    const result = await resetPassword(
      { token, password: "new-password-123" },
      { repository, now: () => NOW }
    );

    assert.equal(result.status, 400);
    assert.equal(result.error, "Invalid or expired reset token.");
    assert.equal(state.passwordUpdates.length, 0);
    assert.equal(state.deletedSessionsFor.length, 0);
  }
});

test("resetPassword updates the password, consumes the token, and revokes sessions", async () => {
  const token = "valid-token";
  const { repository, state } = createFakeRepository({
    tokens: [
      {
        id: "reset-1",
        userId: USER.id,
        tokenHash: hashPasswordResetToken(token),
        expiresAt: new Date(NOW + 60_000),
        usedAt: null
      }
    ]
  });
  const result = await resetPassword(
    { token, password: "new-password-123" },
    { repository, now: () => NOW }
  );

  assert.equal(result.status, 204);
  assert.equal(state.passwordUpdates.length, 1);
  assert.equal(state.passwordUpdates[0].userId, USER.id);
  assert.equal(await verifyPassword("new-password-123", state.passwordHash), true);
  assert.equal(await verifyPassword("old-password", state.passwordHash), false);
  assert.deepEqual(state.deletedSessionsFor, [USER.id]);
  assert.equal(state.tokens[0].usedAt.getTime(), NOW);

  const replay = await resetPassword(
    { token, password: "another-password-123" },
    { repository, now: () => NOW + 1 }
  );

  assert.equal(replay.status, 400);
  assert.equal(state.passwordUpdates.length, 1);
});

test("resetPassword rejects a token claimed by a concurrent request", async () => {
  const token = "race-token";
  const { repository, state } = createFakeRepository({
    tokens: [
      {
        id: "reset-race",
        userId: USER.id,
        tokenHash: hashPasswordResetToken(token),
        expiresAt: new Date(NOW + 60_000),
        usedAt: null
      }
    ]
  });

  repository.markPasswordResetTokenUsed = async () => ({ count: 0 });

  const result = await resetPassword(
    { token, password: "new-password-123" },
    { repository, now: () => NOW }
  );

  assert.equal(result.status, 400);
  assert.equal(state.passwordUpdates.length, 0);
  assert.equal(state.deletedSessionsFor.length, 0);
});

test("email sender sends password reset email through Gmail transport", async () => {
  const sent = [];
  const sender = createEmailSender({
    transport: {
      sendMail: async (payload) => {
        sent.push(payload);
        return { messageId: "email-1" };
      }
    },
    from: "TechCom <no-reply@example.com>"
  });

  await sender.sendPasswordResetEmail({
    to: "user@example.com",
    resetUrl: "https://app.example.com/reset-password?token=abc",
    expiresInMinutes: 30
  });

  assert.equal(sent.length, 1);
  assert.equal(sent[0].from, "TechCom <no-reply@example.com>");
  assert.equal(sent[0].to, "user@example.com");
  assert.match(sent[0].text, /reset-password\?token=abc/);
});

test("email sender requires Gmail credentials when no transport is injected", async () => {
  const sender = createEmailSender({
    user: "",
    pass: "",
    from: "TechCom <no-reply@example.com>"
  });

  await assert.rejects(
    sender.sendPasswordResetEmail({
      to: "user@example.com",
      resetUrl: "https://app.example.com/reset-password?token=abc",
      expiresInMinutes: 30
    }),
    /GMAIL_USER is not configured/
  );
});

test("email sender surfaces Gmail transport errors", async () => {
  const sender = createEmailSender({
    transport: {
      sendMail: async () => {
        throw new Error("Invalid login");
      }
    },
    from: "TechCom <no-reply@example.com>"
  });

  await assert.rejects(
    sender.sendPasswordResetEmail({
      to: "user@example.com",
      resetUrl: "https://app.example.com/reset-password?token=abc",
      expiresInMinutes: 30
    }),
    /Invalid login/
  );
});
