import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Megaphone,
  ListChecks,
  GraduationCap,
  Video,
  FileText,
} from "lucide-react";

export type NotificationColorKey =
  | "purple"
  | "green"
  | "blue"
  | "red"
  | "yellow";

export type NotificationIconKey =
  | "book"
  | "announcement"
  | "quiz"
  | "exam"
  | "live"
  | "document";

export const NOTIFICATION_COLOR_KEYS: NotificationColorKey[] = [
  "purple",
  "green",
  "blue",
  "red",
  "yellow",
];

export const NOTIFICATION_ICON_KEYS: NotificationIconKey[] = [
  "book",
  "announcement",
  "quiz",
  "exam",
  "live",
  "document",
];

/** Brand-aligned palette (icons, dots, calendar accents) */
export const NOTIFICATION_COLOR_HEX: Record<NotificationColorKey, string> = {
  purple: "#873b6f",
  green: "#15803d",
  blue: "#2563eb",
  red: "#dc2626",
  yellow: "#ca8a04",
};

/** Arabic labels for teacher dropdowns */
export const NOTIFICATION_COLOR_LABELS_AR: Record<
  NotificationColorKey,
  string
> = {
  purple: "أرجواني (هوية المنصة)",
  green: "أخضر",
  blue: "أزرق",
  red: "أحمر",
  yellow: "أصفر / ذهبي",
};

/**
 * Options for scheduling dropdown: next ~400 days from today, plus any extra
 * YYYY-MM-DD (e.g. past date when editing) merged in and sorted.
 */
export function getNotificationScheduledDateSelectOptions(
  extraDateValue?: string | null
): { value: string; label: string }[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const map = new Map<string, string>();

  const addOption = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const value = `${y}-${m}-${day}`;
    if (map.has(value)) return;
    const label = d.toLocaleDateString("ar-EG", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    map.set(value, label);
  };

  for (let i = 0; i < 400; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    addOption(d);
  }

  if (extraDateValue?.trim()) {
    const v = extraDateValue.trim().slice(0, 10);
    const parsed = new Date(`${v}T12:00:00`);
    if (!Number.isNaN(parsed.getTime())) addOption(parsed);
  }

  return Array.from(map.entries())
    .map(([value, label]) => ({ value, label }))
    .sort((a, b) => a.value.localeCompare(b.value));
}

/** Light cell background tint (RGBA) for calendar days */
export const NOTIFICATION_CALENDAR_TINT_BG: Record<
  NotificationColorKey,
  string
> = {
  purple: "rgba(135, 59, 111, 0.14)",
  green: "rgba(21, 128, 61, 0.14)",
  blue: "rgba(37, 99, 235, 0.14)",
  red: "rgba(220, 38, 38, 0.14)",
  yellow: "rgba(202, 138, 4, 0.18)",
};

export const NOTIFICATION_ICON_LABELS_AR: Record<
  NotificationIconKey,
  string
> = {
  book: "درس / كتاب",
  announcement: "إعلان",
  quiz: "اختبار",
  exam: "امتحان",
  live: "جلسة مباشرة",
  document: "مستند",
};

const ICON_MAP: Record<NotificationIconKey, LucideIcon> = {
  book: BookOpen,
  announcement: Megaphone,
  quiz: ListChecks,
  exam: GraduationCap,
  live: Video,
  document: FileText,
};

export function getNotificationLucideIcon(
  key: NotificationIconKey | string | null | undefined
): LucideIcon {
  if (key && key in ICON_MAP) {
    return ICON_MAP[key as NotificationIconKey];
  }
  return BookOpen;
}

export function parseColorKey(
  raw: unknown
): NotificationColorKey | undefined {
  if (
    typeof raw === "string" &&
    NOTIFICATION_COLOR_KEYS.includes(raw as NotificationColorKey)
  ) {
    return raw as NotificationColorKey;
  }
  return undefined;
}

export function parseIconKey(raw: unknown): NotificationIconKey | undefined {
  if (
    typeof raw === "string" &&
    NOTIFICATION_ICON_KEYS.includes(raw as NotificationIconKey)
  ) {
    return raw as NotificationIconKey;
  }
  return undefined;
}
