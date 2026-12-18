import { createHash, randomBytes } from "node:crypto";
import * as prismaRepository from "./repository.js";
import { sendPasswordResetEmail } from "../../lib/email.js";
import { hashPassword } from "./password.js";
import { validateEmail, validatePassword } from "./validation.js";

const TOKEN_BYTES = 32;
export const RESET_TOKEN_TTL_MINUTES = 30;
const RESET_TOKEN_TTL_MS = RESET_TOKEN_TTL_MINUTES * 60 * 1000;
const GENERIC_ACCEPTED_MESSAGE =
  "If that email is registered, a password reset link has been sent.";

export function createPasswordResetToken() {
  return randomBytes(TOKEN_BYTES).toString("base64url");
}

export function hashPasswordResetToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

export function passwordResetUrl(token, webOrigin = process.env.WEB_ORIGIN) {
  const origin = (webOrigin || "http://localhost:3000").replace(/\/+$/, "");

  return `${origin}/reset-password?token=${encodeURIComponent(token)}`;
}

function accepted() {
  return {
    ok: true,
    status: 202,
    body: { message: GENERIC_ACCEPTED_MESSAGE }
  };
}

function logError(operation, error) {
  console.error(operation, error?.message ?? "Unknown error.");
}

export async function forgotPassword(input, options = {}) {
  const {
    repository = prismaRepository,
    mailer = { sendPasswordResetEmail },
    defer = (work) => work(),
    now = Date.now,
    webOrigin = process.env.WEB_ORIGIN
  } = options;
  const email = validateEmail(input?.email);

  if (!email) {
    return { ok: false, status: 400, error: "Enter a valid email address." };
  }

  let user;

  try {
    user = await repository.findUserByEmail(email);
  } catch (error) {
    logError("Unable to look up account for password reset.", error);
    return { ok: false, status: 500, error: "Unable to process request." };
  }

  if (!user) return accepted();

  const token = createPasswordResetToken();
  const expiresAt = new Date(now() + RESET_TOKEN_TTL_MS);

  try {
    await repository.transaction(async (tx) => {
      await repository.deletePasswordResetTokensByUser(user.id, tx);
      await repository.createPasswordResetToken(
        {
          userId: user.id,
          tokenHash: hashPasswordResetToken(token),
          expiresAt
        },
        tx
      );
    });
  } catch (error) {
    logError("Unable to store password reset token.", error);
    return accepted();
  }

  const sendEmail = async () => {
    try {
      await mailer.sendPasswordResetEmail({
        to: user.email,
        resetUrl: passwordResetUrl(token, webOrigin),
        expiresInMinutes: RESET_TOKEN_TTL_MINUTES
      });
    } catch (error) {
      logError("Unable to send password reset email.", error);
    }
  };

  try {
    await defer(sendEmail);
  } catch (error) {
    logError("Unable to schedule password reset email.", error);
  }

  return accepted();
}

export async function resetPassword(input, options = {}) {
  const { repository = prismaRepository, now = Date.now } = options;
  const token = typeof input?.token === "string" ? input.token.trim() : "";
  const password = typeof input?.password === "string" ? input.password : "";
  const passwordError = validatePassword(password);

  if (passwordError) {
    return { ok: false, status: 400, error: passwordError };
  }

  if (!token) {
    return {
      ok: false,
      status: 400,
      error: "Invalid or expired reset token."
    };
  }

  try {
    const nowMs = now();
    const tokenHash = hashPasswordResetToken(token);
    // Keep the slow password hash outside the transaction, after a cheap
    // validity check so invalid tokens still do not trigger hashing.
    const candidate = await repository.findPasswordResetTokenByHash(tokenHash);

    if (
      !candidate ||
      candidate.usedAt ||
      candidate.expiresAt.getTime() <= nowMs
    ) {
      return {
        ok: false,
        status: 400,
        error: "Invalid or expired reset token."
      };
    }

    const passwordHash = await hashPassword(password);
    const outcome = await repository.transaction(async (tx) => {
      const record = await repository.findPasswordResetTokenByHash(
        tokenHash,
        tx
      );

      if (
        !record ||
        record.usedAt ||
        record.expiresAt.getTime() <= nowMs
      ) {
        return { valid: false };
      }

      const claimed = await repository.markPasswordResetTokenUsed(
        record.id,
        new Date(nowMs),
        tx
      );

      if (claimed.count !== 1) return { valid: false };

      await repository.updateUserPassword(record.userId, passwordHash, tx);
      await repository.deleteSessionsByUserId(record.userId, tx);

      return { valid: true };
    });

    if (!outcome.valid) {
      return {
        ok: false,
        status: 400,
        error: "Invalid or expired reset token."
      };
    }

    return { ok: true, status: 204 };
  } catch (error) {
    logError("Unable to reset password.", error);
    return { ok: false, status: 500, error: "Unable to reset password." };
  }
}
