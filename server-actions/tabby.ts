"use server";

import { api } from "@/lib/api";

/** Tabby pre-score (eligibility) response */
export interface TabbyPreScoreResponse {
  eligible: boolean;
  message?: string;
}

/** Tabby checkout session response */
export interface TabbyCheckoutResponse {
  id: string;
  status: string;
  checkout_url?: string;
  amount: number;
  currency: string;
  orderId: string;
  order_reference_id: string;
  created_at: string;
  expires_at: string;
}

/**
 * Check if the user is eligible for Tabby (Buy Now, Pay Later).
 * Call before showing Tabby as a payment option.
 */
export async function tabbyPreScore(
  courseId: string,
  voucherCode?: string,
): Promise<TabbyPreScoreResponse> {
  try {
    const body: { courseId: string; voucherCode?: string } = { courseId };
    if (voucherCode) body.voucherCode = voucherCode;
    const response = await api.post<TabbyPreScoreResponse>(
      "/tabby/pre-score",
      body,
    );
    return response;
  } catch (error: unknown) {
    const err = error as { message?: string; data?: { message?: string } };
    console.error("Tabby pre-score error:", error);
    // Fail-safe: on API error, return eligible: false with message
    return {
      eligible: false,
      message: err?.data?.message || err?.message || "تعذر التحقق من الأهلية",
    };
  }
}

/**
 * Create a Tabby checkout session for a single course.
 * Pass voucherCode so Tabby charges the price after voucher discount.
 */
export async function tabbyCheckout(
  courseId: string,
  voucherCode?: string,
): Promise<TabbyCheckoutResponse> {
  const body: { courseId: string; voucherCode?: string } = { courseId };
  if (voucherCode) body.voucherCode = voucherCode;
  const response = await api.post<TabbyCheckoutResponse>(
    "/tabby/checkout",
    body,
  );
  return response;
}

/**
 * Check if the user is eligible for Tabby (cart with multiple courses).
 * POST /tabby/pre-score/cart with optional voucherCode so backend uses discounted amount.
 */
export async function tabbyPreScoreCart(
  voucherCode?: string,
): Promise<TabbyPreScoreResponse> {
  try {
    const body = voucherCode ? { voucherCode } : {};

    const response = await api.post<TabbyPreScoreResponse>(
      "/tabby/pre-score/cart",
      body,
    );
    return response;
  } catch (error: unknown) {
    const err = error as { message?: string; data?: { message?: string } };
    console.error("Tabby cart pre-score error:", error);
    return {
      eligible: false,
      message: err?.data?.message || err?.message || "تعذر التحقق من الأهلية",
    };
  }
}

/**
 * Create a Tabby checkout session for the full cart.
 * POST /tabby/checkout/cart with optional voucherCode.
 */
export async function tabbyCheckoutCart(
  voucherCode?: string,
): Promise<TabbyCheckoutResponse> {
  const body = voucherCode ? { voucherCode } : {};
  const response = await api.post<TabbyCheckoutResponse>(
    "/tabby/checkout/cart",
    body,
  );
  return response;
}
