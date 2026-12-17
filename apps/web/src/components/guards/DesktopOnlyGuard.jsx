
"use client";

import { useEffect, useState } from "react";

export function DesktopOnlyGuard({ children }) {
  const [isDesktop, setIsDesktop] = useState(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const checkScreen = () => {
      setIsDesktop(mediaQuery.matches);
    };

    checkScreen();

    mediaQuery.addEventListener("change", checkScreen);

    return () => {
      mediaQuery.removeEventListener("change", checkScreen);
    };
  }, []);

  // Tunggu sampai ukuran layar berhasil diperiksa.
  if (isDesktop === null) {
    return null;
  }

  // Tampilan untuk mobile.
  if (!isDesktop) {
    return (
      <main className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden bg-[#24150f] px-6 py-10">
        <div className="w-full max-w-sm text-center">
          <div className="mb-8 flex justify-center">
            <div className="flex h-24 w-24 items-center justify-center border-4 border-[#2a1a14] bg-[#6d4028] shadow-[0_6px_0_#160d09]">
              <span className="text-5xl">🖥️</span>
            </div>
          </div>

          <h1
            className="mb-4 text-xl font-bold leading-relaxed text-[#f8c765]"
            style={{ fontFamily: "var(--font-pixel, monospace)" }}
          >
            A LITTLE MORE ROOM!
          </h1>

          <p className="mb-6 text-sm leading-7 text-[#e8cba3]">
            Terrarium is designed for a bigger screen.
            Please open this little world on your desktop
            or laptop to enjoy the full experience.
          </p>

          <div className="border-2 border-[#b8651f] bg-[#3a2117] px-4 py-3">
            <p
              className="text-xs leading-6 text-[#f2b84b]"
              style={{ fontFamily: "var(--font-pixel, monospace)" }}
            >
              YOUR TERRARIUM IS WAITING!
            </p>
          </div>
        </div>
      </main>
    );
  }

  return children;
}
