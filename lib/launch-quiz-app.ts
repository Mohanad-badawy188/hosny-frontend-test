/**
 * TEMPORARY — remove in production once COOKIE_DOMAIN shares the session.
 * Opens the quiz app via /auth/bridge with access + refresh tokens so the
 * user does not have to log in again after leaving the main dashboard.
 */

import { maybeBuildCrossAppHandoffUrl } from "@/lib/cross-app-handoff";
import { getQuizLaunchSession } from "@/server-actions/quiz-launch";

export async function launchQuizApp(targetUrl: string) {
  const session = await getQuizLaunchSession();

  if (!session) {
    window.location.assign(
      `/login?returnTo=${encodeURIComponent(targetUrl)}`,
    );
    return;
  }

  const handoffUrl = maybeBuildCrossAppHandoffUrl(targetUrl, {
    accessToken: session.accessToken,
    refreshToken: session.refreshToken,
    user: session.user,
  });

  window.location.assign(handoffUrl || targetUrl);
}
