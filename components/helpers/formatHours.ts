/**
 * Formats minutes into a human-readable hours and minutes string in Arabic
 * @param minutes - The number of minutes to format
 * @returns Formatted string in Arabic (e.g., "2 ساعة و 30 دقيقة")
 */
export function formatHours(minutes: number): string {
  if (minutes < 0) {
    return "0 دقيقة";
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) {
    return `${remainingMinutes} دقيقة`;
  }

  if (remainingMinutes === 0) {
    return `${hours} ساعة`;
  }

  return `${hours} ساعة و ${remainingMinutes} دقيقة`;
}

/**
 * Formats minutes into a compact hours and minutes string
 * @param minutes - The number of minutes to format
 * @returns Compact formatted string (e.g., "2:30")
 */
export function formatHoursCompact(minutes: number): string {
  if (minutes < 0) {
    return "0:00";
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return `${hours}:${remainingMinutes.toString().padStart(2, "0")}`;
}

/**
 * Formats minutes into a simple hours string with decimal
 * @param minutes - The number of minutes to format
 * @param decimals - Number of decimal places (default: 1)
 * @returns Decimal hours string (e.g., "2.5 ساعة")
 */
export function formatHoursDecimal(
  minutes: number,
  decimals: number = 1
): string {
  if (minutes < 0) {
    return "0 ساعة";
  }

  const hours = minutes / 60;
  return `${hours.toFixed(decimals)} ساعة`;
}

/**
 * Formats decimal minutes where decimal represents percentage of a minute
 * @param decimalMinutes - The decimal minutes (e.g., 4.9 means 4 minutes and 90% of a minute)
 * @returns Formatted string in Arabic (e.g., "4 دقيقة و 54 ثانية")
 */
export function formatLessonDuration(decimalMinutes: number): string {
  if (decimalMinutes < 0) {
    return "0 دقيقة";
  }

  const wholeMinutes = Math.floor(decimalMinutes);
  const decimalPart = decimalMinutes - wholeMinutes;
  const seconds = Math.round(decimalPart * 60);

  if (wholeMinutes === 0) {
    return `${seconds} ثانية`;
  }

  if (seconds === 0) {
    return `${wholeMinutes} دقيقة`;
  }

  return `${wholeMinutes} دقيقة و ${seconds} ثانية`;
}
