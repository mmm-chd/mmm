import {
  assertSessionConfig,
  createSession,
  destroySession
} from "./session.js";
import { createUser, findUserByEmail } from "./repository.js";
import { hashPassword, verifyPassword } from "./password.js";
import { validateCredentials } from "./validation.js";

export async function register(input) {
  const credentials = validateCredentials(input);

  if (credentials.error) {
    return { ok: false, status: 400, error: credentials.error };
  }

  try {
    assertSessionConfig();

    const user = await createUser({
      email: credentials.email,
      passwordHash: await hashPassword(credentials.password),
      config: { create: {} },
      runtime: { create: {} }
    });
    const session = await createSession(user.id);

    return {
      ok: true,
      status: 201,
      body: { token: session.token, expiresAt: session.expiresAt, user }
    };
  } catch (error) {
    if (error?.code === "P2002") {
      return {
        ok: false,
        status: 409,
        error: "An account with that email already exists."
      };
    }

    console.error("Unable to register user.", error);
    return { ok: false, status: 500, error: "Unable to create account." };
  }
}

export async function login(input) {
  const credentials = validateCredentials(input);

  if (credentials.error) {
    return { ok: false, status: 401, error: "Invalid email or password." };
  }

  try {
    const user = await findUserByEmail(credentials.email);

    if (
      !user ||
      !(await verifyPassword(credentials.password, user.passwordHash))
    ) {
      return { ok: false, status: 401, error: "Invalid email or password." };
    }

    const session = await createSession(user.id);

    return {
      ok: true,
      status: 200,
      body: {
        token: session.token,
        expiresAt: session.expiresAt,
        user: { id: user.id, email: user.email }
      }
    };
  } catch (error) {
    console.error("Unable to log in.", error);
    return { ok: false, status: 500, error: "Unable to log in." };
  }
}

export async function logout(token) {
  if (!token) {
    return { ok: false, status: 401, error: "Authentication required." };
  }

  try {
    await destroySession(token);
    return { ok: true, status: 204 };
  } catch (error) {
    console.error("Unable to log out.", error);
    return { ok: false, status: 500, error: "Unable to log out." };
  }
}
