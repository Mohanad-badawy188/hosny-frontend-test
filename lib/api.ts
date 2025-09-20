import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface FetchOptions extends RequestInit {}

export async function apiRequest<T = any>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<any> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const url = `${API_BASE_URL}${endpoint}`;
  console.log("url", url);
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

    const data = await response.json();
    if (!response.ok) {
      // Handle 401 Unauthorized - delete token and redirect to login
      if (response.status === 401) {
        // Delete the token cookie
        cookieStore.delete("token");
        // Redirect to login page
        redirect("/login");
      }

      // Create an error object that preserves the original response data
      const error = new Error(
        data.message || `HTTP error! status: ${response.status}`
      );
      (error as any).response = { data };
      (error as any).data = data;
      throw error;
    }

    return data;
  } catch (error) {
    console.error("API Request Error:", error);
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
