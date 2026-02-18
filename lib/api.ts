import { cookies } from "next/headers";
import { logApiError } from "./error-logger";

/** Message thrown on 401 so client can redirect to login (redirect() from server actions doesn't navigate in prod) */
export const UNAUTHORIZED_MESSAGE = "UNAUTHORIZED";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface FetchOptions extends RequestInit {}

export async function apiRequest<T = any>(
  endpoint: string,
  options: FetchOptions = {}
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
      // Handle 401 Unauthorized - delete token and throw so client can redirect (redirect() from server actions doesn't navigate browser in prod)
      if (response.status === 401) {
        cookieStore.delete("token");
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
