/**
 * TEMPORARY — remove in production.
 *
 * Cross-origin session handoff for deploys where the main site and quiz app
 * cannot share cookies (e.g. two different `*.vercel.app` hosts, or any two
 * different origins without COOKIE_DOMAIN). Login stays on the main site only;
 * we send the session to the quiz `/auth/bridge` route via the URL hash.
 *
 * Delete this module (and its call sites) once both apps use a real shared
 * parent domain and COOKIE_DOMAIN=.yourdomain.com.
 */

export type CrossAppHandoffSession = {
  accessToken: string;
  refreshToken?: string;
  user: unknown;
};

/** Base64url encode (browser + Node). */
function encodePayload(value: unknown): string {
  const json = JSON.stringify(value);
  if (typeof window !== "undefined" && typeof window.btoa === "function") {
    const bytes = new TextEncoder().encode(json);
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return window
      .btoa(binary)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
  }
  return Buffer.from(json, "utf8")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

/**
 * TEMPORARY — remove in production.
 * True when returnTo is absolute http(s) on a different origin than main.
 * Caller must already have allowlisted returnTo via safeReturnTo().
 */
export function needsCrossAppHandoff(returnTo: string): boolean {
  try {
    const target = new URL(returnTo);
    if (target.protocol !== "http:" && target.protocol !== "https:") {
      return false;
    }

    if (typeof window !== "undefined") {
      return target.origin !== window.location.origin;
    }

    // Server: separate quiz app needs handoff unless shared COOKIE_DOMAIN is set.
    return (
      process.env.NEXT_PUBLIC_CROSS_APP_HANDOFF === "true" ||
      !process.env.COOKIE_DOMAIN
    );
  } catch {
    return false;
  }
}

/**
 * TEMPORARY — remove in production.
 * Rewrite an external quiz returnTo into the bridge URL + hash payload.
 * Uses the returnTo origin (already allowlisted) as the bridge host.
 */
export function maybeBuildCrossAppHandoffUrl(
  returnTo: string,
  session: CrossAppHandoffSession,
): string | null {
  if (!session?.accessToken || session.user == null) return null;
  if (!needsCrossAppHandoff(returnTo)) return null;

  try {
    const target = new URL(returnTo);
    const nextPath = `${target.pathname}${target.search}${target.hash}` || "/";
    const bridge = new URL("/auth/bridge", target.origin);
    const payload = encodePayload({
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
      user: session.user,
      next: nextPath.startsWith("/") ? nextPath : "/",
    });
    bridge.hash = `payload=${payload}`;
    return bridge.toString();
  } catch {
    return null;
  }
}
