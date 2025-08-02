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
    locale = "ar-SA",
  } = options;

  // Handle null/undefined amounts
  if (amount == null) {
    return "0 ريال";
  }

  // Format the number with Saudi locale
  const formatter = new Intl.NumberFormat(locale, {
    style: showCurrency ? "currency" : "decimal",
    currency: "SAR",
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  });

  let formatted = formatter.format(amount);

  // If currency is hidden, we need to manually add the currency symbol
  if (!showCurrency) {
    formatted = `${formatted} ريال`;
  }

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
  currencySymbol: string = "ريال",
  showDecimals: boolean = true
): string {
  if (amount == null) {
    return `0 ${currencySymbol}`;
  }

  const formatter = new Intl.NumberFormat("ar-SA", {
    style: "decimal",
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  });

  return `${formatter.format(amount)} ${currencySymbol}`;
}

/**
 * Formats price with discount calculation
 * @param originalPrice - Original price
 * @param currentPrice - Current price
 * @param showOriginal - Whether to show original price
 * @returns Object with formatted prices and discount percentage
 */
export function formatPriceWithDiscount(
  originalPrice: number,
  currentPrice: number,
  showOriginal: boolean = true
) {
  const discountPercentage = Math.round(
    ((originalPrice - currentPrice) / originalPrice) * 100
  );

  return {
    originalPrice: formatMoney(originalPrice),
    currentPrice: formatMoney(currentPrice),
    discountPercentage,
    discountText: `وفر ${discountPercentage}%`,
    showOriginal,
  };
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
  const currentPrice =
    originalPrice - (originalPrice * discountPercentage) / 100;

  return {
    originalPrice: formatMoney(originalPrice),
    currentPrice: formatMoney(currentPrice),
    discountPercentage,
    discountText: `وفر ${discountPercentage}%`,
    showOriginal,
  };
}
