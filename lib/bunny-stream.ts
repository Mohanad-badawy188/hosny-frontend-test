/**
 * Bunny Stream Video Utilities
 *
 * This utility helps with Bunny Stream video URL handling and integration.
 * Bunny Stream supports multiple video formats and delivery methods.
 */

export interface BunnyStreamConfig {
  pullZoneHostname?: string;
  libraryId?: string;
}

/**
 * Checks if a URL is a Bunny Stream URL
 */
export function isBunnyStreamUrl(url: string): boolean {
  if (!url) return false;

  // Check for common Bunny Stream patterns
  return (
    url.includes(".b-cdn.net") ||
    url.includes("bunnycdn.com") ||
    url.includes("iframe.mediadelivery.net")
  );
}

/**
 * Constructs a Bunny Stream video URL
 * @param videoId - The video ID or GUID from Bunny Stream
 * @param options - Configuration options
 * @returns Full video URL
 */
export function getBunnyStreamUrl(
  videoId: string,
  options: {
    pullZoneHostname?: string;
    libraryId?: string;
    format?: "hls" | "mp4";
  } = {}
): string {
  const {
    pullZoneHostname = process.env.NEXT_PUBLIC_BUNNY_STREAM_HOSTNAME,
    libraryId = process.env.NEXT_PUBLIC_BUNNY_STREAM_LIBRARY_ID,
    format = "hls",
  } = options;

  // If videoId is already a full URL, return it
  if (videoId.startsWith("http://") || videoId.startsWith("https://")) {
    return videoId;
  }

  // If no hostname is configured, return the videoId as-is (might be a relative URL)
  if (!pullZoneHostname) {
    console.warn("NEXT_PUBLIC_BUNNY_STREAM_HOSTNAME is not configured");
    return videoId;
  }

  // Construct Bunny Stream URL
  // Format: https://{hostname}/{library-id}/{video-id}/playlist.m3u8
  if (libraryId) {
    if (format === "hls") {
      return `https://${pullZoneHostname}/${libraryId}/${videoId}/playlist.m3u8`;
    } else {
      return `https://${pullZoneHostname}/${libraryId}/${videoId}/play_720p.mp4`;
    }
  }

  // If no library ID, assume direct CDN URL format
  if (format === "hls") {
    return `https://${pullZoneHostname}/${videoId}/playlist.m3u8`;
  } else {
    return `https://${pullZoneHostname}/${videoId}/play_720p.mp4`;
  }
}

/**
 * Gets the appropriate video source URL, handling both Bunny Stream and regular URLs
 */
export function getVideoSourceUrl(url: string): string {
  if (!url) return "";

  // If it's already a full URL (Bunny Stream or otherwise), return it
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  // If it looks like a Bunny Stream video ID (GUID format), construct the URL
  const guidPattern =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (guidPattern.test(url)) {
    return getBunnyStreamUrl(url);
  }

  // Otherwise, return as-is (might be a relative path or S3 URL)
  return url;
}

/**
 * Gets Bunny Stream iframe embed URL
 * @param videoId - The video ID or GUID
 * @param libraryId - The library ID (required for iframe embeds)
 */
export function getBunnyStreamIframeUrl(
  videoId: string,
  libraryId?: string
): string | null {
  const libId = libraryId || process.env.NEXT_PUBLIC_BUNNY_STREAM_LIBRARY_ID;

  if (!libId) {
    console.warn("Library ID is required for Bunny Stream iframe embeds");
    return null;
  }

  // Bunny Stream iframe format
  return `https://iframe.mediadelivery.net/embed/${libId}/${videoId}`;
}

/**
 * Checks if HLS is supported in the current browser
 */
export function isHlsSupported(): boolean {
  const video = document.createElement("video");
  return video.canPlayType("application/vnd.apple.mpegurl") !== "";
}

