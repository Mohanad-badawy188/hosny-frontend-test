"use server";

/**
 * Announcement API (external backend on NEXT_PUBLIC_API_URL):
 * - GET    /announcement          — public, no auth
 * - PATCH  /admin/announcement    — ADMIN, Bearer token (via `api.put`, which sends HTTP PATCH — see lib/api.ts)
 */

import { api } from "@/lib/api";
import type { SiteAnnouncement, UpdateSiteAnnouncementInput } from "@/types/announcement";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function getAnnouncement(): Promise<SiteAnnouncement | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/announcement`, {
      method: "GET",
      headers: { Accept: "application/json" },
      credentials: "include",
      next: { revalidate: 60 },
    });
    if (res.status === 404) return null;
    if (!res.ok) return null;
    const data = (await res.json()) as SiteAnnouncement;
    return data;
  } catch {
    return null;
  }
}

export async function updateAnnouncement(
  input: UpdateSiteAnnouncementInput
): Promise<SiteAnnouncement> {
  const body = {
    is_active: input.is_active,
    content_text: input.content_text,
    target_link: input.target_link,
    background_color: input.background_color ?? undefined,
    text_color: input.text_color ?? undefined,
  };
  return api.put<SiteAnnouncement>("/admin/announcement", body);
}
