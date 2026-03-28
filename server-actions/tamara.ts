"use server";

import { api } from "@/lib/api";

/** Tamara checkout session response */
export interface TamaraCheckoutResponse {
  tamara_order_id: string;
  checkout_id: string;
  checkout_url: string;
  status: string;
  amount: number;
  currency: string;
  orderId: string;
  order_reference_id?: string;
}

/**
 * Create a Tamara checkout session for a single course.
 * Pass voucherCode so Tamara charges the price after voucher discount.
 */
export async function tamaraCheckout(
  courseId: string,
  voucherCode?: string
): Promise<TamaraCheckoutResponse> {
  const body: { courseId: string; voucherCode?: string } = { courseId };
  if (voucherCode) body.voucherCode = voucherCode;
  const response = await api.post<TamaraCheckoutResponse>(
    "/tamara/checkout",
    body
  );
  return response;
}

/**
 * Create a Tamara checkout session for the full cart.
 * POST /tamara/checkout/cart with optional voucherCode.
 */
export async function tamaraCheckoutCart(
  voucherCode?: string
): Promise<TamaraCheckoutResponse> {
  const body = voucherCode ? { voucherCode } : {};
  const response = await api.post<TamaraCheckoutResponse>(
    "/tamara/checkout/cart",
    body
  );
  return response;
}
