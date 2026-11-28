"use server";

/**
 * TEMPORARY — remove in production with shared COOKIE_DOMAIN.
 * Reads the main-site session so dashboard → quiz links can hand off
 * access + refresh tokens without forcing another login.
 */

import { cookies } from "next/headers";

export type QuizLaunchSession = {
  accessToken: string;
  refreshToken?: string;
  user: unknown;
};

export async function getQuizLaunchSession(): Promise<QuizLaunchSession | null> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("token")?.value;
  const userRaw = cookieStore.get("user")?.value;
  const refreshToken = cookieStore.get("refresh_token")?.value;

  if (!accessToken || !userRaw) return null;

  try {
    return {
      accessToken,
      refreshToken,
      user: JSON.parse(userRaw),
    };
  } catch {
    return null;
  }
}
