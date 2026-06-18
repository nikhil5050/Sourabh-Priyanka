"use client";
import { useEffect, useState } from "react";

interface Petal {
  id: number;
  left: string;
  animDuration: string;
  animDelay: string;
  size: string;
  opacity: number;
  rotate: string;
  colorIdx: number;
}

const PETAL_COLORS = [
  { from: "#D4AF70", mid: "#F0D090", to: "#fff8e7" },
  { from: "#C87090", mid: "#F0B8CC", to: "#fff0f5" },
  { from: "#D4AF70", mid: "#C87090", to: "#F0D090" },
];

export default function FloatingPetals({ count = 20 }: { count?: number }) {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generated: Petal[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animDuration: `${8 + Math.random() * 12}s`,
      animDelay: `${Math.random() * 10}s`,
      size: `${12 + Math.random() * 20}px`,
      opacity: 0.35 + Math.random() * 0.55,
      rotate: `${Math.random() * 360}deg`,
      colorIdx: Math.floor(Math.random() * PETAL_COLORS.length),
    }));
    setPetals(generated);
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((petal) => {
        const colors = PETAL_COLORS[petal.colorIdx];
        const gradId = `petalGrad${petal.id}`;
        return (
          <div
            key={petal.id}
            className="absolute"
            style={{
              left: petal.left,
              top: "-20px",
              width: petal.size,
              height: petal.size,
              opacity: petal.opacity,
              animation: `petalsFloat ${petal.animDuration} linear ${petal.animDelay} infinite`,
            }}
          >
            <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M25 2C25 2 35 15 35 25C35 35 25 48 25 48C25 48 15 35 15 25C15 15 25 2 25 2Z"
                fill={`url(#${gradId})`}
                style={{ transform: `rotate(${petal.rotate})`, transformOrigin: "center" }}
              />
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={colors.from} stopOpacity="0.9" />
                  <stop offset="50%" stopColor={colors.mid} stopOpacity="0.7" />
                  <stop offset="100%" stopColor={colors.to} stopOpacity="0.5" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        );
      })}
    </div>
  );
}
