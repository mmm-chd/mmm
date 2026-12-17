import nodemailer from "nodemailer";

export function createEmailSender({ transport, user, pass, from } = {}) {
  let transporter = transport;

  return {
    async sendPasswordResetEmail({ to, resetUrl, expiresInMinutes }) {
      const gmailUser = user ?? process.env.GMAIL_USER;
      const gmailPass = pass ?? process.env.GMAIL_APP_PASSWORD;
      const sender =
        from ??
        process.env.EMAIL_FROM ??
        (gmailUser ? `TechCom <${gmailUser}>` : null);

      if (!transporter) {
        if (!gmailUser) throw new Error("GMAIL_USER is not configured.");
        if (!gmailPass) {
          throw new Error("GMAIL_APP_PASSWORD is not configured.");
        }

        transporter = nodemailer.createTransport({
          service: "gmail",
          auth: { user: gmailUser, pass: gmailPass },
        });
      }

      if (!sender) throw new Error("EMAIL_FROM is not configured.");

      await transporter.sendMail({
        from: sender,
        to,
        subject: "Reset your Hesper password",
        text: `We received a request to reset your Hesper password.\n\nOpen this link to choose a new password (valid for ${expiresInMinutes} minutes):\n${resetUrl}\n\nIf you did not request this, you can ignore this email.`,
        html: `<p>We received a request to reset your Hesper password.</p><p><a href="${resetUrl}">Reset password</a></p><p>This link is valid for ${expiresInMinutes} minutes. If you did not request this, you can ignore this email.</p>`,
      });
    },
  };
}

const defaultEmailSender = createEmailSender();

export function sendPasswordResetEmail(message) {
  return defaultEmailSender.sendPasswordResetEmail(message);
}
