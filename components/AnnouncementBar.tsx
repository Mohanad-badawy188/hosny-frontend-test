"use client";

import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  type MouseEvent,
} from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { getAnnouncement } from "@/server-actions/announcement";
import type { SiteAnnouncement } from "@/types/announcement";
import { cn } from "@/lib/utils";

const STORAGE_PREFIX = "hosni_announcement_dismissed_";
const DEFAULT_GRADIENT =
  "linear-gradient(90deg, #4a2040 0%, #873B6F 45%, #ad445f 100%)";

function digestKey(a: SiteAnnouncement): string {
  const base = `${a.updated_at ?? ""}|${a.content_text}|${a.target_link ?? ""}|${a.is_active}`;
  let h = 2166136261;
  for (let i = 0; i < base.length; i++) {
    h ^= base.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return String(h >>> 0);
}

function isRenderable(a: SiteAnnouncement | null): a is SiteAnnouncement {
  return Boolean(
    a &&
      a.is_active &&
      typeof a.content_text === "string" &&
      a.content_text.trim().length > 0
  );
}

export default function AnnouncementBar() {
  const [data, setData] = useState<SiteAnnouncement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const a = await getAnnouncement();
        if (cancelled) return;
        if (a && isRenderable(a)) {
          const sig = digestKey(a);
          try {
            if (typeof sessionStorage !== "undefined" && sessionStorage.getItem(STORAGE_PREFIX + sig)) {
              setDismissed(true);
            }
          } catch {
            // ignore
          }
        }
        setData(a);
      } finally {
        if (!cancelled) setLoaded(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const signature = useMemo(() => (data ? digestKey(data) : ""), [data]);

  const visible = loaded && isRenderable(data) && !dismissed;
  const link = data?.target_link?.trim() || "/";

  const applyCssVar = useCallback((height: string) => {
    if (typeof document === "undefined") return;
    document.documentElement.style.setProperty(
      "--announcement-banner-height",
      height
    );
  }, []);

  useEffect(() => {
    if (!visible) {
      applyCssVar("0px");
      return;
    }
    applyCssVar("44px");
    return () => applyCssVar("0px");
  }, [visible, applyCssVar]);

  const close = useCallback(
    (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      try {
        sessionStorage.setItem(STORAGE_PREFIX + signature, "1");
      } catch {
        // ignore
      }
      setDismissed(true);
    },
    [signature]
  );

  if (!visible || !data) return null;

  const bg =
    data.background_color?.trim() ||
    DEFAULT_GRADIENT;
  const fg = data.text_color?.trim() || "#ffffff";
  const isGradient = bg.includes("gradient");

  return (
    <div
      className="relative z-[1] flex w-full shrink-0 items-stretch justify-center border-b border-white/10 shadow-sm"
      style={
        isGradient
          ? { background: bg, color: fg }
          : { backgroundColor: bg, color: fg }
      }
      dir="rtl"
    >
      <button
        type="button"
        onClick={close}
        aria-label="إغلاق الإعلان"
        className={cn(
          "absolute left-3 top-1/2 z-10 flex size-8 -translate-y-1/2 items-center justify-center rounded-full",
          "bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25"
        )}
      >
        <X className="size-4" strokeWidth={2.5} />
      </button>

      <Link
        href={link}
        className={cn(
          "flex min-h-11 w-full items-center justify-center px-14 py-2 text-center text-sm font-medium leading-snug",
          "transition-opacity hover:opacity-95"
        )}
        {...(link.startsWith("http://") || link.startsWith("https://")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        <span className="line-clamp-2">{data.content_text}</span>
      </Link>
    </div>
  );
}
