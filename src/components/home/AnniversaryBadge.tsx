"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Award } from "lucide-react";

interface ConfettiPiece {
  tx: string;
  ty: string;
  rot: string;
  color: string;
  delay: string;
  w: string;
  h: string;
}

const CONFETTI_PIECES: ConfettiPiece[] = [
  { tx: "-56px", ty: "-34px", rot: "-45deg", color: "#ef4444", delay: "0ms", w: "7px", h: "4px" },
  { tx: "-32px", ty: "-48px", rot: "65deg", color: "#f59e0b", delay: "30ms", w: "6px", h: "5px" },
  { tx: "0px", ty: "-52px", rot: "120deg", color: "#3b82f6", delay: "50ms", w: "7px", h: "4px" },
  { tx: "36px", ty: "-46px", rot: "-75deg", color: "#ec4899", delay: "20ms", w: "6px", h: "4px" },
  { tx: "58px", ty: "-30px", rot: "55deg", color: "#22c55e", delay: "40ms", w: "7px", h: "4px" },
  { tx: "66px", ty: "6px", rot: "140deg", color: "#a855f7", delay: "60ms", w: "6px", h: "4px" },
  { tx: "48px", ty: "34px", rot: "-110deg", color: "#f97316", delay: "30ms", w: "7px", h: "4px" },
  { tx: "14px", ty: "42px", rot: "85deg", color: "#06b6d4", delay: "70ms", w: "5px", h: "5px" },
  { tx: "-24px", ty: "40px", rot: "-95deg", color: "#eab308", delay: "45ms", w: "6px", h: "4px" },
  { tx: "-54px", ty: "30px", rot: "110deg", color: "#ec4899", delay: "25ms", w: "7px", h: "4px" },
  { tx: "-66px", ty: "2px", rot: "-60deg", color: "#22c55e", delay: "55ms", w: "6px", h: "4px" },
  { tx: "22px", ty: "-38px", rot: "160deg", color: "#3b82f6", delay: "80ms", w: "5px", h: "4px" },
];

export function AnniversaryBadge() {
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const interval = setInterval(() => {
      setBurstKey((k) => k + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setBurstKey((k) => k + 1)}
      onClick={() => setBurstKey((k) => k + 1)}
    >
      {/* Paper blasting confetti */}
      <span
        key={burstKey}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-visible"
      >
        {CONFETTI_PIECES.map((piece, idx) => (
          <span
            key={idx}
            className="animate-paper-blast absolute left-1/2 top-1/2 rounded-[1px] shadow-xs"
            style={
              {
                width: piece.w,
                height: piece.h,
                backgroundColor: piece.color,
                animationDelay: piece.delay,
                "--tx": piece.tx,
                "--ty": piece.ty,
                "--rot": piece.rot,
              } as CSSProperties
            }
          />
        ))}
      </span>

      <span className="relative inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#A7C9A9]/60 bg-gradient-to-r from-[#102C46] via-[#1d5260] to-[#4f7d58] px-3.5 py-1 font-display text-[10px] font-semibold uppercase tracking-wider text-white shadow-[0_6px_18px_-4px_rgba(16,44,70,0.38)] transition-transform duration-200 hover:scale-[1.03] sm:px-4 sm:py-1.5 sm:text-xs">
        <Award className="h-3 w-3 text-white sm:h-3.5 sm:w-3.5" aria-hidden="true" />
        <span>
          18<span className="lowercase">th</span> Anniversary
        </span>
      </span>
    </div>
  );
}
