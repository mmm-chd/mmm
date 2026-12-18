"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { authService } from "@/lib/api/authService";

const FORGOT_MESSAGE =
  "If that email is registered, a password reset link has been sent.";

export function AuthScreen({
  initialMode = "login",
  resetToken = "",
  onAuthenticated,
}) {
  const { establishSession } = useAuth();

  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function switchMode(nextMode) {
    setMode(nextMode);
    setPassword("");
    setConfirmPassword("");
    setError("");
    setNotice("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (mode === "reset") {
      if (!resetToken) {
        setError("This reset link is missing or invalid.");
        return;
      }

      if (password.length < 8 || password.length > 72) {
        setError("Password must be between 8 and 72 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    setLoading(true);
    setError("");
    setNotice("");

    try {
      if (mode === "forgot") {
        const result = await authService.forgotPassword({ email });
        setNotice(result?.message || FORGOT_MESSAGE);
        setMode("reset-sent");
        return;
      }

      if (mode === "reset") {
        await authService.resetPassword({ token: resetToken, password });
        setPassword("");
        setConfirmPassword("");
        setNotice("Password updated. You can log in with your new password.");
        setMode("reset-done");
        return;
      }

      const payload = { email, password };
      const result =
        mode === "login"
          ? await authService.login(payload)
          : await authService.register(payload);

      establishSession(result);
      onAuthenticated?.();
    } catch (err) {
      setError(err.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }

  const isResetComplete = mode === "reset-sent" || mode === "reset-done";
  const showEmail = ["login", "register", "forgot"].includes(mode);
  const showPassword = ["login", "register", "reset"].includes(mode);

  const title =
    mode === "login"
      ? "Welcome back"
      : mode === "register"
        ? "Begin your journey"
        : mode === "forgot"
          ? "Reset your password"
          : mode === "reset"
            ? "Choose a new password"
            : mode === "reset-sent"
              ? "Check your email"
              : "Password updated";

  const subtitle =
    mode === "login"
      ? "Enter your little world again."
      : mode === "register"
        ? "Create your own little place to grow."
        : mode === "forgot"
          ? "Enter your email and we will send you a reset link."
          : mode === "reset"
            ? "Enter a new password for your account."
            : mode === "reset-sent"
              ? "We sent a password reset link to your email if it is registered."
              : "You can now log in with your new password.";

  return (
    <main className="fixed inset-0 flex items-center justify-center bg-[#080e0a] px-6 text-[#e5eddf]">
      {isResetComplete ? (
        <section className="w-full max-w-md rounded-2xl border border-[var(--color-primary-on-dark)]/20 bg-[var(--color-night)] p-8">
          <p className="mb-3 text-xs tracking-[0.3em] text-[var(--color-primary-on-dark)]">
            YOUR LITTLE PLACE TO GROW
          </p>

          <h1 className="mb-2 font-serif text-4xl">{title}</h1>
          <p className="mb-8 text-sm text-[#a8b99d]">{subtitle}</p>

          <p
            role="status"
            className="mb-5 rounded-lg border border-[var(--color-primary-on-dark)]/20 bg-black/20 px-4 py-3 text-sm text-[#cfe0c2]"
          >
            {notice}
          </p>

          {mode === "reset-sent" && (
            <p className="mb-5 text-sm text-[#a8b99d]">
              The link is valid for 30 minutes. Check your spam folder if it
              does not arrive.
            </p>
          )}

          <button
            type="button"
            onClick={() => switchMode("login")}
            className="w-full rounded-lg bg-[var(--color-primary-on-dark)] py-3 font-medium text-[var(--color-night)] transition hover:bg-[var(--color-primary-on-dark-hover)]"
          >
            Back to login
          </button>
        </section>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md rounded-2xl border border-[var(--color-primary-on-dark)]/20 bg-[var(--color-night)] p-8"
        >
          <p className="mb-3 text-xs tracking-[0.3em] text-[var(--color-primary-on-dark)]">
            YOUR LITTLE PLACE TO GROW
          </p>

          <h1 className="mb-2 font-serif text-4xl">{title}</h1>
          <p className="mb-8 text-sm text-[#a8b99d]">{subtitle}</p>

          {showEmail && (
            <>
              <label className="mb-2 block text-sm" htmlFor="auth-email">
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mb-5 w-full rounded-lg border border-[var(--color-primary-on-dark)]/20 bg-black/20 px-4 py-3 outline-none focus:border-[var(--color-primary-on-dark)]"
                placeholder="hello@example.com"
              />
            </>
          )}

          {showPassword && (
            <>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label className="block text-sm" htmlFor="auth-password">
                  {mode === "reset" ? "New password" : "Password"}
                </label>

                {mode === "login" && (
                  <button
                    type="button"
                    onClick={() => switchMode("forgot")}
                    className="text-xs text-[#a8b99d] hover:text-white"
                  >
                    Forgot password?
                  </button>
                )}
              </div>

              <input
                id="auth-password"
                type="password"
                required
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mb-5 w-full rounded-lg border border-[var(--color-primary-on-dark)]/20 bg-black/20 px-4 py-3 outline-none focus:border-[var(--color-primary-on-dark)]"
                placeholder={
                  mode === "reset" ? "At least 8 characters" : "Your password"
                }
              />
            </>
          )}

          {mode === "reset" && (
            <>
              <label className="mb-2 block text-sm" htmlFor="auth-confirm">
                Confirm new password
              </label>
              <input
                id="auth-confirm"
                type="password"
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="mb-5 w-full rounded-lg border border-[var(--color-primary-on-dark)]/20 bg-black/20 px-4 py-3 outline-none focus:border-[var(--color-primary-on-dark)]"
                placeholder="Repeat your new password"
              />
            </>
          )}

          {mode === "reset" && !resetToken && (
            <p role="alert" className="mb-4 text-sm text-red-300">
              This reset link is missing or invalid. Request a new link.
            </p>
          )}

          {error && (
            <p role="alert" className="mb-4 text-sm text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || (mode === "reset" && !resetToken)}
            className="w-full rounded-lg bg-[var(--color-primary-on-dark)] py-3 font-medium text-[var(--color-night)] transition hover:bg-[var(--color-primary-on-dark-hover)] disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Login"
                : mode === "register"
                  ? "Create account"
                  : mode === "forgot"
                    ? "Send reset link"
                    : "Reset password"}
          </button>

          <button
            type="button"
            onClick={() =>
              switchMode(mode === "login" ? "register" : "login")
            }
            className="mt-5 w-full text-sm text-[#a8b99d] hover:text-white"
          >
            {mode === "login"
              ? "Don't have an account? Register"
              : mode === "register"
                ? "Already have an account? Login"
                : "Back to login"}
          </button>
        </form>
      )}
    </main>
  );
}
