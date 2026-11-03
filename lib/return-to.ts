/**
 * The quiz app sends users here to log in and expects to be sent back.
 * Only same-site paths and explicitly allowlisted origins are honoured, so a
 * crafted `returnTo` cannot turn login into an open redirect.
 */

function trimTrailingSlash(value: string) {
  return value.replace(/\/+$/, "");
}

function allowedOrigins(): string[] {
  return [
    process.env.NEXT_PUBLIC_QUIZ_APP_URL,
    process.env.NEXT_PUBLIC_SITE_URL,
  ]
    .filter((value): value is string => Boolean(value))
    .map((value) => {
      try {
        return new URL(trimTrailingSlash(value)).origin;
      } catch {
        return "";
      }
    })
    .filter(Boolean);
}

export function safeReturnTo(raw: string | null | undefined): string | null {
  if (!raw) return null;

  // Relative path. `//host` is protocol-relative and must be rejected.
  if (raw.startsWith("/") && !raw.startsWith("//")) return raw;

  try {
    const url = new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return allowedOrigins().includes(url.origin) ? url.toString() : null;
  } catch {
    return null;
  }
}

export function isExternalReturnTo(target: string) {
  return /^https?:\/\//i.test(target);
}
