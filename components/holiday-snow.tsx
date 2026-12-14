"use client";

import { useEffect, useMemo, useState } from "react";

/** Dec + Jan — auto on for New Year season. */
function inHolidaySeason(date = new Date()) {
  const month = date.getMonth();
  return month === 11 || month === 0;
}

const FLAKE_COUNT = 42;

type Flake = {
  id: number;
  left: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
  drift: number;
  kind: 0 | 1 | 2;
};

function buildFlakes(): Flake[] {
  return Array.from({ length: FLAKE_COUNT }, (_, i) => ({
    id: i,
    left: `${((i * 37) % 100) + (i % 7) * 0.15}%`,
    size: 3 + (i % 6) * 1.6,
    delay: `${-((i * 0.73) % 14)}s`,
    duration: `${11 + (i % 10) * 1.1}s`,
    opacity: 0.22 + (i % 6) * 0.08,
    drift: (i % 2 === 0 ? 1 : -1) * (10 + (i % 9) * 5),
    kind: (i % 3) as 0 | 1 | 2,
  }));
}

function FlakeGlyph({ kind, size }: { kind: Flake["kind"]; size: number }) {
  if (kind === 0) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 2v20M4.9 6.5l14.2 11M4.9 17.5l14.2-11M12 2l2.2 3.8M12 2l-2.2 3.8M12 22l2.2-3.8M12 22l-2.2-3.8M4.9 6.5l4.1-.3M4.9 6.5l1.2 3.9M19.1 17.5l-4.1.3M19.1 17.5l-1.2-3.9M4.9 17.5l4.1.3M4.9 17.5l1.2-3.9M19.1 6.5l-4.1-.3M19.1 6.5l-1.2 3.9"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (kind === 1) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2.5 13.6 9.2 20.5 9.5 15 13.8 17.2 20.5 12 16.6 6.8 20.5 9 13.8 3.5 9.5 10.4 9.2 12 2.5Z" />
      </svg>
    );
  }
  return (
    <span
      className="block rounded-full bg-current"
      style={{ width: size * 0.45, height: size * 0.45 }}
    />
  );
}

export function HolidaySnow() {
  const [enabled, setEnabled] = useState(false);
  const flakes = useMemo(buildFlakes, []);

  useEffect(() => {
    if (!inHolidaySeason()) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  if (!enabled) return null;

  return (
    <div className="holiday-snow pointer-events-none fixed inset-0 z-[45] overflow-hidden" aria-hidden>
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="holiday-flake absolute top-[-2rem] text-white"
          style={{
            left: flake.left,
            opacity: flake.opacity,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            ["--flake-drift" as string]: `${flake.drift}px`,
          }}
        >
          <FlakeGlyph kind={flake.kind} size={flake.size} />
        </span>
      ))}
    </div>
  );
}
