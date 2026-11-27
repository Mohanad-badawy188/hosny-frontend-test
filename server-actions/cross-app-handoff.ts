"use server";

/**
 * TEMPORARY — remove in production with lib/cross-app-handoff.ts.
 *
 * Reads the existing main-site session so an already-logged-in user can be
 * handed to the quiz app without entering OTP again.
 */

import { cookies } from "next/headers";

import { isExternalReturnTo, safeReturnTo } from "@/lib/return-to";

export type ExistingHandoffSession = {
  accessToken: string;
  refreshToken?: string;
  user: unknown;
  returnTo: string;
};

export async function getExistingSessionForCrossAppHandoff(
  rawReturnTo: string | null | undefined,
): Promise<ExistingHandoffSession | null> {
  const returnTo = safeReturnTo(rawReturnTo);
  if (!returnTo || !isExternalReturnTo(returnTo)) return null;

  const cookieStore = await cookies();
  const accessToken = cookieStore.get("token")?.value;
  const userRaw = cookieStore.get("user")?.value;
  const refreshToken = cookieStore.get("refresh_token")?.value;

  if (!accessToken || !userRaw) return null;

  let user: unknown;
  try {
    user = JSON.parse(userRaw);
  } catch {
    return null;
  }

  return {
    accessToken,
    refreshToken,
    user,
    returnTo,
  };
}
