"use client";

import { useEffect, useState } from "react";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { DesktopOnlyGuard } from "@/components/guards/DesktopOnlyGuard";

export default function ResetPasswordPage() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setToken(params.get("token") || "");
  }, []);

  if (token === null) {
    return (
      <main className="fixed inset-0 flex items-center justify-center bg-[#080e0a] text-[#a8b99d]">
        <p className="text-sm tracking-[0.2em]">LOADING...</p>
      </main>
    );
  }

  return (
    <DesktopOnlyGuard>
      <AuthScreen
        initialMode="reset"
        resetToken={token}
        onAuthenticated={() => window.location.assign("/")}
      />
    </DesktopOnlyGuard>
  );
}
