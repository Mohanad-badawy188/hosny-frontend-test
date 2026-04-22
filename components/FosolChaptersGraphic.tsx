"use client";

import { useEffect, useState } from "react";
import { Lock, LockOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  "الفصل الأول",
  "الفصل الثاني",
  "الفصل الثالث",
  "الفصل الرابع",
] as const;

const fontStyle = {
  fontFamily: "Makdessi, Arial, Helvetica, sans-serif",
  fontWeight: 600,
  lineHeight: 1.35,
  wordBreak: "keep-all" as const,
  overflowWrap: "break-word" as const,
  WebkitFontSmoothing: "antialiased" as const,
  textRendering: "optimizeLegibility" as const,
  unicodeBidi: "embed" as const,
  fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1',
};

function ChapterRow({ label, isActive }: { label: string; isActive: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-expanded={isActive}
      className={cn(
        "relative flex h-[52px] w-full cursor-default items-center justify-center rounded-[10.5px] border border-solid px-5 transition-[background-color,border-color,border-radius] duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B95C6B]/45",
        isActive
          ? "rounded-[20px] border-[1.5px] border-white bg-[#B95C6B] dark:bg-[#B95C6B]"
          : "border-[#CCCCCC] bg-[#F0F0F0] dark:border-zinc-600 dark:bg-zinc-800"
      )}
    >
      <span className="pointer-events-none flex flex-row items-center justify-center gap-[14px]">
        <span
          className={cn(
            "text-[15px] transition-colors duration-200 ease-out md:text-[15.5px]",
            isActive ? "text-white" : "text-[#5C5C5C]"
          )}
          style={fontStyle}
          dir="rtl"
        >
          {label}
        </span>
        <span
          className={cn(
            "relative inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center transition-colors duration-200 ease-out",
            isActive ? "text-white" : "text-[#5C5C5C]"
          )}
        >
          <Lock
            strokeWidth={2.25}
            className={cn(
              "absolute h-[22px] w-[22px] transition-opacity duration-200 ease-out",
              isActive ? "opacity-0" : "opacity-100"
            )}
            aria-hidden
          />
          <LockOpen
            strokeWidth={2.25}
            className={cn(
              "absolute h-[22px] w-[22px] transition-opacity duration-200 ease-out",
              isActive ? "opacity-100" : "opacity-0"
            )}
            aria-hidden
          />
        </span>
      </span>
    </button>
  );
}

/** Chapter strip: same layout as legacy `fosol.svg` (335×248): 4×52px rows, 13px gaps. Auto sequence: rows 1→1+2→…→all (2s steps), then repeat. */
export default function FosolChaptersGraphic() {
  /** How many chapters from the top are in the “active” (colored / open) state, 1–4. */
  const [activeCount, setActiveCount] = useState(1);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveCount((c) => (c >= 4 ? 1 : c + 1));
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="flex w-full max-w-sm flex-col gap-[13px] lg:max-w-md"
      style={{ maxWidth: 335 }}
    >
      {CHAPTERS.map((label, index) => (
        <ChapterRow
          key={label}
          label={label}
          isActive={index < activeCount}
        />
      ))}
    </div>
  );
}
