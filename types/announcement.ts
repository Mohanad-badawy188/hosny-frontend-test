/**
 * Site-wide announcement bar (singleton from GET /announcement).
 * Matches the external API contract; UTF-8 for Arabic and emoji in content_text.
 */
export interface SiteAnnouncement {
  id: string;
  is_active: boolean;
  content_text: string;
  target_link: string | null;
  background_color?: string | null;
  text_color?: string | null;
  updated_at?: string | null;
}

export interface UpdateSiteAnnouncementInput {
  is_active: boolean;
  content_text: string;
  target_link: string;
  background_color?: string | null;
  text_color?: string | null;
}
