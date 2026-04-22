"use client";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const ACCESS_TOKEN_KEY = "access_token";

type RefreshResponse = {
  access_token?: string;
};

function decodeJwtPayload(token: string): { exp?: number } | null {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = atob(normalized);
    return JSON.parse(decoded) as { exp?: number };
  } catch {
    return null;
  }
}

export function isTokenExpired(token: string): boolean {
  const payload = decodeJwtPayload(token);
  if (!payload?.exp) return true;
  return payload.exp * 1000 <= Date.now() + 10_000;
}

export function getStoredAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function storeAccessToken(token: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ACCESS_TOKEN_KEY, token);
}

export function clearStoredAccessToken() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
}

export async function refreshAccessTokenClient(): Promise<string> {
  const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Refresh failed");
  }

  const payload = (await response.json()) as RefreshResponse;
  if (!payload.access_token) {
    throw new Error("Missing access token in refresh response");
  }

  storeAccessToken(payload.access_token);
  return payload.access_token;
}

export async function initClientAuthSession() {
  const token = getStoredAccessToken();
  if (token && !isTokenExpired(token)) {
    return token;
  }
  return refreshAccessTokenClient();
}

function buildHeaders(initHeaders: HeadersInit | undefined, token: string | null): Headers {
  const headers = new Headers(initHeaders);
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  return headers;
}

export async function authFetchWithRefresh(
  input: string,
  init: RequestInit = {}
): Promise<Response> {
  let token = getStoredAccessToken();
  let response = await fetch(input, {
    ...init,
    headers: buildHeaders(init.headers, token),
    credentials: "include",
  });

  if (response.status !== 401) {
    return response;
  }

  try {
    token = await refreshAccessTokenClient();
  } catch {
    clearStoredAccessToken();
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
    return response;
  }

  response = await fetch(input, {
    ...init,
    headers: buildHeaders(init.headers, token),
    credentials: "include",
  });

  return response;
}
