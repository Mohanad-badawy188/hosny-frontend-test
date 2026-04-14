import "server-only";
import { cookies } from "next/headers";
import { logApiError } from "./error-logger";
import { UNAUTHORIZED_MESSAGE } from "./api-constants";
import {
  REFRESH_COOKIE_OPTIONS,
  TOKEN_COOKIE_OPTIONS,
  USER_COOKIE_OPTIONS,
  clearAuthSessionCookies,
} from "./auth-session";

export { UNAUTHORIZED_MESSAGE };

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface FetchOptions extends RequestInit {}

type RefreshResponse = {
  access_token?: string;
  refresh_token?: string;
  refreshToken?: string;
  user?: unknown;
};

async function revokeServerSession(refreshToken?: string) {
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (refreshToken) {
      headers.Cookie = `refresh_token=${refreshToken}`;
    }

    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: "POST",
      headers,
      credentials: "include",
    });
  } catch {
    // best-effort revocation
  }
}

async function refreshAccessToken(): Promise<string | null> {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refresh_token")?.value;

  if (!refreshToken) {
    return null;
  }

  const refreshResponse = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: `refresh_token=${refreshToken}`,
    },
    credentials: "include",
    body: JSON.stringify({ refreshToken }),
  });

  if (!refreshResponse.ok) {
    return null;
  }

  const payload = (await refreshResponse.json()) as RefreshResponse;
  if (!payload.access_token) {
    return null;
  }

  cookieStore.set("token", payload.access_token, TOKEN_COOKIE_OPTIONS);
  if (payload.user !== undefined) {
    cookieStore.set("user", JSON.stringify(payload.user), USER_COOKIE_OPTIONS);
  }
  const rotatedRefreshToken = payload.refresh_token ?? payload.refreshToken;
  if (rotatedRefreshToken) {
    cookieStore.set("refresh_token", rotatedRefreshToken, REFRESH_COOKIE_OPTIONS);
  }

  return payload.access_token;
}

export async function tryRefreshSession(): Promise<boolean> {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refresh_token")?.value;
  try {
    const refreshedToken = await refreshAccessToken();
    if (!refreshedToken) {
      await revokeServerSession(refreshToken);
      await clearAuthSessionCookies();
      return false;
    }
    return true;
  } catch {
    await revokeServerSession(refreshToken);
    await clearAuthSessionCookies();
    return false;
  }
}

export async function apiRequest<T = any>(
  endpoint: string,
  options: FetchOptions = {},
  canRetry = true
): Promise<any> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const url = `${API_BASE_URL}${endpoint}`;
  // Log URL for debugging (only in development)
  if (process.env.NODE_ENV === "development") {
    console.log("API Request URL:", url);
  }
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  // Only set Content-Type for JSON requests
  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  try {
    const response = await fetch(url, {
      ...options,
      headers,
      credentials: "include",
    });

    let data;
    try {
      data = await response.json();
    } catch (jsonError) {
      // If response is not JSON, create a meaningful error
      data = {
        message: `Server returned ${response.status} ${response.statusText}`,
        status: response.status,
      };
    }

    if (!response.ok) {
      // On 401, attempt a single refresh before forcing logout.
      if (response.status === 401) {
        if (canRetry && endpoint !== "/auth/refresh") {
          const hasRefreshed = await tryRefreshSession();
          if (hasRefreshed) {
            return apiRequest<T>(endpoint, options, false);
          }
        }
        await revokeServerSession(cookieStore.get("refresh_token")?.value);
        await clearAuthSessionCookies();
        const err = new Error(UNAUTHORIZED_MESSAGE) as Error & { status?: number };
        err.status = 401;
        throw err;
      }

      // Create an error object that preserves the original response data
      const error = new Error(
        data.message || `HTTP error! status: ${response.status}`
      );
      (error as any).response = { data, status: response.status };
      (error as any).data = data;
      (error as any).status = response.status;

      // Log error details using our error logger
      logApiError(error, {
        url,
        status: response.status,
        responseData: data,
      });

      throw error;
    }

    return data;
  } catch (error: any) {
    // Log network errors and other issues
    logApiError(error, {
      url,
    });

    // Ensure error has proper structure for server actions
    if (!error.response && !error.data) {
      const enhancedError = new Error(
        error.message || "Network error occurred"
      );
      (enhancedError as any).response = {
        data: { message: error.message || "Network error occurred" },
      };
      (enhancedError as any).data = {
        message: error.message || "Network error occurred",
      };
      throw enhancedError;
    }

    throw error;
  }
}

// Helper functions for common HTTP methods
export const api = {
  get: <T = any>(endpoint: string) =>
    apiRequest<T>(endpoint, { method: "GET" }),

  post: <T = any>(endpoint: string, body: any) =>
    apiRequest<T>(endpoint, {
      method: "POST",
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),

  put: <T = any>(endpoint: string, body: any) =>
    apiRequest<T>(endpoint, {
      method: "PATCH",
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),

  delete: <T = any>(endpoint: string) =>
    apiRequest<T>(endpoint, { method: "DELETE" }),
};
