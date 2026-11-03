import { cookies } from "next/headers";

const THIRTY_DAYS_IN_SECONDS = 60 * 60 * 24 * 30;

/**
 * Parent domain shared with the quiz app, e.g. `.husniacademy.com`.
 * Unset on localhost: cookies are not port-scoped, so :3001 and :3002 already
 * share them. Both apps must use the same value.
 */
const COOKIE_DOMAIN = process.env.COOKIE_DOMAIN || undefined;

const BASE_COOKIE_OPTIONS = {
  maxAge: THIRTY_DAYS_IN_SECONDS,
  path: "/",
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  domain: COOKIE_DOMAIN,
};

export const TOKEN_COOKIE_OPTIONS = {
  ...BASE_COOKIE_OPTIONS,
  httpOnly: false,
};

export const USER_COOKIE_OPTIONS = {
  ...BASE_COOKIE_OPTIONS,
  httpOnly: false,
};

export const REFRESH_COOKIE_OPTIONS = {
  ...BASE_COOKIE_OPTIONS,
  httpOnly: true,
};

interface AuthSessionPayload {
  accessToken: string;
  user?: unknown;
  refreshToken?: string;
}

export async function setAuthSessionCookies(payload: AuthSessionPayload) {
  const cookieStore = await cookies();

  cookieStore.set("token", payload.accessToken, TOKEN_COOKIE_OPTIONS);
  if (payload.user !== undefined) {
    cookieStore.set("user", JSON.stringify(payload.user), USER_COOKIE_OPTIONS);
  }
  if (payload.refreshToken) {
    cookieStore.set(
      "refresh_token",
      payload.refreshToken,
      REFRESH_COOKIE_OPTIONS,
    );
  }
}

export async function clearAuthSessionCookies() {
  const cookieStore = await cookies();
  for (const name of ["token", "user", "refresh_token"]) {
    cookieStore.delete({ name, path: "/", domain: COOKIE_DOMAIN });
  }
}
