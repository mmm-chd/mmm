
"use client";

import { useEffect, useState } from "react";

const PARTICLES = Array.from({ length: 32 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 13) % 100}%`,
  top: `${(index * 53 + 19) % 100}%`,
  delay: `${(index % 8) * 0.4}s`,
  duration: `${5 + (index % 5)}s`,
}));

export function AwakeningScene({ onContinue }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="awakening-scene">
      {/* Ambient light */}
      <div
        className={`awakening-glow ${
          ready ? "is-visible" : ""
        }`}
      />

      {/* Floating particles */}
      <div className="awakening-particles">
        {PARTICLES.map((particle) => (
          <span
            key={particle.id}
            className="awakening-particle"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      {/* Opening text */}
      <div
        className={`awakening-content ${
          ready ? "is-visible" : ""
        }`}
      >
        <p>. . .</p>
      </div>
    </section>
  );
}
