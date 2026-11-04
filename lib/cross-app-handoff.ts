/**
 * TEMPORARY — remove in production.
 *
 * Cross-origin session handoff for deploys where the main site and quiz app
 * cannot share cookies (e.g. two different `*.vercel.app` hosts). Login stays
 * on the main site only; after OTP success we send the session to the quiz
 * `/auth/bridge` route via the URL hash (never query string).
 *
 * Enable with NEXT_PUBLIC_CROSS_APP_HANDOFF=true.
 * Delete this module (and its call sites) once both apps use a real shared
 * parent domain and COOKIE_DOMAIN=.yourdomain.com.
 */

export type CrossAppHandoffSession = {
  accessToken: string;
  refreshToken?: string;
  user: unknown;
};

function trimTrailingSlash(value: string) {
  return value.replace(/\/+$/, "");
}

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
 * When enabled, rewrite an external quiz returnTo into the bridge URL + hash.
 */
export function maybeBuildCrossAppHandoffUrl(
  returnTo: string,
  session: CrossAppHandoffSession,
): string | null {
  // TEMPORARY — remove in production (shared COOKIE_DOMAIN replaces this).
  if (process.env.NEXT_PUBLIC_CROSS_APP_HANDOFF !== "true") return null;
  if (!session?.accessToken || session.user == null) return null;

  try {
    const target = new URL(returnTo);
    const quizOrigin = process.env.NEXT_PUBLIC_QUIZ_APP_URL
      ? new URL(trimTrailingSlash(process.env.NEXT_PUBLIC_QUIZ_APP_URL)).origin
      : null;
    if (!quizOrigin || target.origin !== quizOrigin) return null;

    const nextPath = `${target.pathname}${target.search}${target.hash}` || "/";
    const bridge = new URL("/auth/bridge", quizOrigin);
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
