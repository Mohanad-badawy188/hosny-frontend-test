"use client";

/**
 * TEMPORARY — remove in production with lib/cross-app-handoff.ts.
 *
 * If the user is already signed in on the main site and arrived with an
 * external quiz `returnTo`, copy the session to the quiz app via /auth/bridge
 * instead of showing the login form again (which caused an endless loop).
 */

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

import {
  maybeBuildCrossAppHandoffUrl,
  needsCrossAppHandoff,
} from "@/lib/cross-app-handoff";
import { getExistingSessionForCrossAppHandoff } from "@/server-actions/cross-app-handoff";

export function CrossAppHandoffContinue({
  children,
}: {
  children: React.ReactNode;
}) {
  const searchParams = useSearchParams();
  const [checking, setChecking] = useState(true);
  const [handoff, setHandoff] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      const rawReturnTo = searchParams.get("returnTo");
      if (!rawReturnTo) {
        setChecking(false);
        return;
      }

      try {
        const session = await getExistingSessionForCrossAppHandoff(rawReturnTo);
        if (cancelled) return;

        if (!session) {
          setChecking(false);
          return;
        }

        if (needsCrossAppHandoff(session.returnTo)) {
          const url = maybeBuildCrossAppHandoffUrl(session.returnTo, {
            accessToken: session.accessToken,
            refreshToken: session.refreshToken,
            user: session.user,
          });
          if (url) {
            setHandoff(true);
            window.location.assign(url);
            return;
          }
        }

        // Same-site / shared-cookie case: just go back.
        window.location.assign(session.returnTo);
      } catch {
        if (!cancelled) setChecking(false);
      }
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [searchParams]);

  if (checking || handoff) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-[#873b6f]" />
      </div>
    );
  }

  return <>{children}</>;
}
