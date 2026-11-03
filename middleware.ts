import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

interface User {
  id: string;
  email: string;
  role: "STUDENT" | "TEACHER" | "ADMIN";
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Get token and user from cookies
  const token = request.cookies.get("token")?.value;
  const userCookie = request.cookies.get("user")?.value;

  // Public routes that should not be protected (even if they start with protected prefixes)
  const publicRoutes = ["/teacher-profile"];
  const isPublicRoute = publicRoutes.some((route) =>
    pathname.startsWith(route),
  );

  // Routes that require authentication
  const protectedRoutes = ["/student", "/teacher", "/admin"];
  const isProtectedRoute =
    protectedRoutes.some((route) => pathname.startsWith(route)) &&
    !isPublicRoute; // Exclude public routes

  // If accessing protected route without token or user, redirect to login
  if (isProtectedRoute && (!token || !userCookie)) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  // If token and user exist and accessing protected route, verify role
  if (token && userCookie && isProtectedRoute) {
    try {
      const user: User = JSON.parse(userCookie);
      const userRole = user.role;

      // Role-based route protection
      if (pathname.startsWith("/student") && userRole !== "STUDENT") {
        // If not a student trying to access student routes, redirect based on their role
        if (userRole === "TEACHER") {
          return NextResponse.redirect(
            new URL("/teacher/dashboard", request.url),
          );
        } else {
          return NextResponse.redirect(new URL("/", request.url));
        }
      }

      if (
        pathname.startsWith("/teacher") &&
        !pathname.startsWith("/teacher-profile") &&
        userRole !== "TEACHER"
      ) {
        // If not a teacher trying to access teacher routes, redirect based on their role
        // Exclude teacher-profile routes as they are public
        if (userRole === "STUDENT") {
          return NextResponse.redirect(
            new URL("/student/dashboard", request.url),
          );
        } else {
          return NextResponse.redirect(new URL("/", request.url));
        }
      }

      if (pathname.startsWith("/admin") && userRole !== "ADMIN") {
        // If not an admin trying to access admin routes, redirect based on their role
        if (userRole === "TEACHER") {
          return NextResponse.redirect(
            new URL("/teacher/dashboard", request.url),
          );
        } else if (userRole === "STUDENT") {
          return NextResponse.redirect(
            new URL("/student/dashboard", request.url),
          );
        } else {
          return NextResponse.redirect(new URL("/", request.url));
        }
      }
    } catch (error) {
      // Invalid token, remove cookies and redirect to login
      console.error("Invalid token:", error);
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete("token");
      response.cookies.delete("user");
      response.cookies.delete("refresh_token");
      return response;
    }
  }

  // If user has valid token and tries to access login/signup, redirect to appropriate dashboard.
  // A `returnTo` means another app (e.g. the quiz system) sent them here on
  // purpose, so let the login page run and honour the return trip.
  if (
    token &&
    userCookie &&
    (pathname === "/login" || pathname === "/signup") &&
    !request.nextUrl.searchParams.has("returnTo")
  ) {
    try {
      const user: User = JSON.parse(userCookie);
      const userRole = user.role;

      if (userRole === "TEACHER") {
        return NextResponse.redirect(
          new URL("/teacher/dashboard", request.url),
        );
      } else if (userRole === "STUDENT") {
        return NextResponse.redirect(
          new URL("/student/dashboard", request.url),
        );
      }
    } catch (error) {
      // Invalid user cookie, let them access login/signup
      console.error("Invalid user cookie on auth pages:", error);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
