"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeftRight } from "@/components/icons";

export function BeforeAfter({
  before,
  after,
  alt,
  initial = 50,
}: {
  before: string;
  after: string;
  alt: string;
  initial?: number;
}) {
  const [position, setPosition] = useState(initial);

  return (
    <div className="group relative aspect-[4/3] select-none overflow-hidden rounded-[24px] bg-cream-2">
      <Image
        src={before}
        alt={`${alt} — до лечения`}
        fill
        sizes="(max-width: 768px) 100vw, 600px"
        className="pointer-events-none object-cover"
      />

      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${position}%)` }}
      >
        <Image
          src={after}
          alt={`${alt} — после лечения`}
          fill
          sizes="(max-width: 768px) 100vw, 600px"
          className="pointer-events-none object-cover"
        />
      </div>

      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-pine/80 px-3.5 py-1.5 text-xs font-bold text-cream backdrop-blur-sm">
        До
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-cream/95 px-3.5 py-1.5 text-xs font-bold text-pine backdrop-blur-sm">
        После
      </span>

      <div
        className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-cream shadow-[0_0_18px_rgba(18,60,54,0.35)]"
        style={{ left: `${position}%` }}
      >
        <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-pine/10 bg-cream text-pine shadow-[0_10px_28px_-8px_rgba(18,60,54,0.55)] transition-transform duration-300 group-hover:scale-110">
          <ArrowLeftRight className="h-5 w-5" />
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label="Сравнить фото до и после лечения"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
