import { compare, hash } from "bcryptjs";

const PASSWORD_ROUNDS = 12;

export function hashPassword(password) {
  return hash(password, PASSWORD_ROUNDS);
}

export function verifyPassword(password, passwordHash) {
  return compare(password, passwordHash);
}
