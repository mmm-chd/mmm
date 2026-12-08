import { createHmac, randomBytes } from "node:crypto";
import { compare, hash } from "bcryptjs";
import { getPrisma } from "./prisma.js";

const PASSWORD_ROUNDS = 12;
const TOKEN_BYTES = 32;
const DEFAULT_SESSION_TTL_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

export function hashPassword(password) {
  return hash(password, PASSWORD_ROUNDS);
}

export function verifyPassword(password, passwordHash) {
  return compare(password, passwordHash);
}

export function createSessionToken() {
  return randomBytes(TOKEN_BYTES).toString("base64url");
}

function sessionSecret() {
  const secret = process.env.SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must be at least 32 characters.");
  }

  return secret;
}

export function assertSessionConfig() {
  sessionSecret();
}

export function hashSessionToken(token) {
  return createHmac("sha256", sessionSecret()).update(token).digest("hex");
}

export function sessionTtlDays() {
  const days = Number(process.env.SESSION_TTL_DAYS);

  return Number.isInteger(days) && days > 0 && days <= 365
    ? days
    : DEFAULT_SESSION_TTL_DAYS;
}

export function sessionExpiresAt(now = Date.now()) {
  return new Date(now + sessionTtlDays() * DAY_MS);
}

export async function createSession(userId, now = Date.now()) {
  const token = createSessionToken();
  const expiresAt = sessionExpiresAt(now);

  await getPrisma().session.create({
    data: {
      tokenHash: hashSessionToken(token),
      userId,
      expiresAt
    }
  });

  return { token, expiresAt };
}

export async function findSession(token, now = Date.now()) {
  if (!token) return null;

  const prisma = getPrisma();
  const session = await prisma.session.findUnique({
    where: { tokenHash: hashSessionToken(token) },
    include: {
      user: {
        select: { id: true, email: true }
      }
    }
  });

  if (!session) return null;

  if (session.expiresAt.getTime() <= now) {
    await prisma.session.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }

  return session;
}

export async function destroySession(token) {
  if (!token) return;

  await getPrisma().session.deleteMany({
    where: { tokenHash: hashSessionToken(token) }
  });
}

export function bearerToken(request) {
  const header = request.headers.get("authorization");

  if (!header?.startsWith("Bearer ")) return null;

  const token = header.slice("Bearer ".length).trim();

  return token || null;
}
