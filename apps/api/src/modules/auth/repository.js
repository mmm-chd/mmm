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

export function deleteSessionsByUserId(userId, tx = getPrisma()) {
  return tx.session.deleteMany({ where: { userId } });
}

export function createPasswordResetToken(data, tx = getPrisma()) {
  return tx.passwordResetToken.create({ data });
}

export function deletePasswordResetTokensByUser(userId, tx = getPrisma()) {
  return tx.passwordResetToken.deleteMany({ where: { userId } });
}

export function findPasswordResetTokenByHash(tokenHash, tx = getPrisma()) {
  return tx.passwordResetToken.findUnique({ where: { tokenHash } });
}

export function markPasswordResetTokenUsed(id, usedAt, tx = getPrisma()) {
  return tx.passwordResetToken.updateMany({
    where: { id, usedAt: null },
    data: { usedAt }
  });
}

export function updateUserPassword(userId, passwordHash, tx = getPrisma()) {
  return tx.user.update({ where: { id: userId }, data: { passwordHash } });
}

export function transaction(work) {
  return getPrisma().$transaction(work);
}
