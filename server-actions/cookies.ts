"use server";

import { cookies } from "next/headers";

export async function setTokenCookie(token: string) {
  cookies().set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 1 week
  });
}

export async function removeTokenCookie() {
  cookies().set("token", "", { maxAge: 0 });
}
