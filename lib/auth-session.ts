import { cookies } from "next/headers";

const THIRTY_DAYS_IN_SECONDS = 60 * 60 * 24 * 30;

const BASE_COOKIE_OPTIONS = {
  maxAge: THIRTY_DAYS_IN_SECONDS,
  path: "/",
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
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
    cookieStore.set("refresh_token", payload.refreshToken, REFRESH_COOKIE_OPTIONS);
  }
}

export async function clearAuthSessionCookies() {
  const cookieStore = await cookies();
  cookieStore.delete("token");
  cookieStore.delete("user");
  cookieStore.delete("refresh_token");
}
