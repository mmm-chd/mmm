const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 72;

export function normalizeEmail(value) {
  return String(value ?? "").trim().toLowerCase();
}

export function validateEmail(value) {
  const email = normalizeEmail(value);

  return email.length <= 254 && EMAIL_PATTERN.test(email) ? email : null;
}

export function validatePassword(value) {
  const password = typeof value === "string" ? value : "";

  if (
    password.length < PASSWORD_MIN_LENGTH ||
    password.length > PASSWORD_MAX_LENGTH
  ) {
    return `Password must be between ${PASSWORD_MIN_LENGTH} and ${PASSWORD_MAX_LENGTH} characters.`;
  }

  return null;
}

export function validateCredentials(input) {
  const email = validateEmail(input?.email);

  if (!email) {
    return { error: "Enter a valid email address." };
  }

  const password = typeof input?.password === "string" ? input.password : "";
  const passwordError = validatePassword(password);

  if (passwordError) {
    return { error: passwordError };
  }

  return { email, password };
}
