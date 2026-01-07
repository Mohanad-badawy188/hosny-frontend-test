/**
 * Formats money for Saudi Arabia (SAR)
 * @param amount - The amount to format
 * @param options - Formatting options
 * @returns Formatted currency string
 */
export function formatMoney(
  amount: number,
  options: {
    showCurrency?: boolean;
    showDecimals?: boolean;
    locale?: string;
  } = {}
): string {
  const {
    showCurrency = true,
    showDecimals = true,
    locale = "en-US",
  } = options;

  // Handle null/undefined amounts
  if (amount == null) {
    return "0";
  }

  // Format the number with English locale
  const formatter = new Intl.NumberFormat(locale, {
    style: "decimal",
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  });

  const formatted = formatter.format(amount);
  return formatted;
}

/**
 * Formats money with custom currency symbol
 * @param amount - The amount to format
 * @param currencySymbol - Custom currency symbol (default: ريال)
 * @param showDecimals - Whether to show decimal places
 * @returns Formatted currency string
 */
export function formatMoneyCustom(
  amount: number,
  currencySymbol: string = "ر.س",
  showDecimals: boolean = true
): string {
  if (amount == null) {
    return `0 ${currencySymbol}`;
  }

  const formatter = new Intl.NumberFormat("en-US", {
    style: "decimal",
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  });

  return `${formatter.format(amount)} ${currencySymbol}`;
}

/**
 * Formats price with provided discount percentage
 * @param originalPrice - Original price
 * @param discountPercentage - Discount percentage from backend
 * @param showOriginal - Whether to show original price
 * @returns Object with formatted prices and discount percentage
 */
export function formatPriceWithDiscountPercentage(
  originalPrice: number,
  discountPercentage: number,
  showOriginal: boolean = true
) {
  console.log(originalPrice, discountPercentage);
  // Round up the discount percentage to the nearest larger number (e.g., 9.5 -> 10)
  const roundedDiscountPercentage = Math.ceil(discountPercentage);
  const currentPrice =
    originalPrice - (originalPrice * discountPercentage) / 100;
  console.log("currentPrice", currentPrice);
  return {
    originalPrice: formatMoney(originalPrice),
    currentPrice: formatMoney(currentPrice),
    discountPercentage: roundedDiscountPercentage,
    discountText: `وفر ${roundedDiscountPercentage}%`,
    showOriginal,
  };
}
