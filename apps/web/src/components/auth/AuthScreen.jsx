
"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { authService } from "@/lib/api/authService";

export function AuthScreen() {
  const { establishSession } = useAuth();

  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const payload = { email, password };

      const result =
        mode === "login"
          ? await authService.login(payload)
          : await authService.register(payload);

      establishSession(result);
    } catch (err) {
      setError(err.message || "Autentikasi gagal.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="fixed inset-0 flex items-center justify-center bg-[#080e0a] px-6 text-[#e5eddf]">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-[#a2bd8b]/20 bg-[#142017] p-8"
      >
        <p className="mb-3 text-xs tracking-[0.3em] text-[#a2bd8b]">
          YOUR LITTLE PLACE TO GROW
        </p>

        <h1 className="mb-2 font-serif text-4xl">
          {mode === "login" ? "Welcome back" : "Begin your journey"}
        </h1>

        <p className="mb-8 text-sm text-[#a8b99d]">
          {mode === "login"
            ? "Enter your little world again."
            : "Create your own little place to grow."}
        </p>

        <label className="mb-2 block text-sm">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mb-5 w-full rounded-lg border border-[#a2bd8b]/20 bg-black/20 px-4 py-3 outline-none focus:border-[#a2bd8b]"
          placeholder="hello@example.com"
        />

        <label className="mb-2 block text-sm">Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mb-5 w-full rounded-lg border border-[#a2bd8b]/20 bg-black/20 px-4 py-3 outline-none focus:border-[#a2bd8b]"
          placeholder="Your password"
        />

        {error && (
          <p className="mb-4 text-sm text-red-300">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#a2bd8b] py-3 font-medium text-[#142017] transition hover:bg-[#bfd5a9] disabled:opacity-50"
        >
          {loading
            ? "Please wait..."
            : mode === "login"
              ? "Login"
              : "Create account"}
        </button>

        <button
          type="button"
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setError("");
          }}
          className="mt-5 w-full text-sm text-[#a8b99d] hover:text-white"
        >
          {mode === "login"
            ? "Don't have an account? Register"
            : "Already have an account? Login"}
        </button>
      </form>
    </main>
  );
}
