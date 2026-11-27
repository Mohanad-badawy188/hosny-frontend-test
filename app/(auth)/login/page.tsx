import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import LoginForm from "@/components/auth/login/login-form";
import { CrossAppHandoffContinue } from "@/components/auth/login/cross-app-handoff-continue";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-[#873b6f]" />
        </div>
      }
    >
      {/* TEMPORARY — remove CrossAppHandoffContinue in production with shared COOKIE_DOMAIN */}
      <CrossAppHandoffContinue>
        <LoginForm />
      </CrossAppHandoffContinue>
    </Suspense>
  );
}
