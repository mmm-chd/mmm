import { getPrisma } from "../../lib/prisma.js";

export function createUser(data) {
  return getPrisma().user.create({
    data,
    select: { id: true, email: true }
  });
}

export function findUserByEmail(email) {
  return getPrisma().user.findUnique({
    where: { email },
    select: { id: true, email: true, passwordHash: true }
  });
}

export function createSessionRow(data) {
  return getPrisma().session.create({ data });
}

export function findSessionByTokenHash(tokenHash) {
  return getPrisma().session.findUnique({
    where: { tokenHash },
    include: {
      user: {
        select: { id: true, email: true, role: true }
      }
    }
  });
}

export function deleteSessionById(id) {
  return getPrisma().session.delete({ where: { id } });
}

export function deleteSessionsByTokenHash(tokenHash) {
  return getPrisma().session.deleteMany({ where: { tokenHash } });
}
