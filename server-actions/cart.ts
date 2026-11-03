"use server";
import { api } from "@/lib/api";
import { Cart } from "@/types/cart";
import { cookies } from "next/headers";

/**
 * Get the current user's cart with all items.
 * Pass voucherCode to preview pricing (GET /cart?voucherCode=...) — apply-voucher does not persist on the server.
 */
export async function getCart(voucherCode?: string): Promise<Cart> {
  try {
    const path = voucherCode
      ? `/cart?voucherCode=${encodeURIComponent(voucherCode)}`
      : `/cart`;
    const response = await api.get(path);
    return response;
  } catch (error: any) {
    // Don't re-throw NEXT_REDIRECT errors - let them propagate
    if (
      error.message === "NEXT_REDIRECT" ||
      error.digest?.includes("NEXT_REDIRECT")
    ) {
      throw error;
    }
    console.error("Error fetching cart:", error);
    throw new Error(error.message || "Failed to fetch cart");
  }
}

/**
 * Get the number of items in the cart
 */
export async function getCartCount(): Promise<number> {
  try {
    const response = await api.get(`/cart/count`);
    return response.count || 0;
  } catch (error: any) {
    // Don't catch NEXT_REDIRECT errors - let them propagate
    if (
      error.message === "NEXT_REDIRECT" ||
      error.digest?.includes("NEXT_REDIRECT")
    ) {
      throw error;
    }
    console.error("Error fetching cart count:", error);
    return 0;
  }
}

/**
 * Add a course to the cart
 */
export async function addToCart(courseId: string): Promise<Cart> {
  try {
    const response = await api.post(`/cart/add`, { courseId });
    return response;
  } catch (error: any) {
    // Don't re-throw NEXT_REDIRECT errors - let them propagate
    if (
      error.message === "NEXT_REDIRECT" ||
      error.digest?.includes("NEXT_REDIRECT")
    ) {
      throw error;
    }
    console.error("Error adding to cart:", error);
    throw new Error(error.message || "Failed to add course to cart");
  }
}

/**
 * Remove a course from the cart
 */
export async function removeFromCart(courseId: string): Promise<Cart> {
  try {
    const response = await api.delete(`/cart/remove/${courseId}`);
    return response;
  } catch (error: any) {
    // Don't re-throw NEXT_REDIRECT errors - let them propagate
    if (
      error.message === "NEXT_REDIRECT" ||
      error.digest?.includes("NEXT_REDIRECT")
    ) {
      throw error;
    }
    console.error("Error removing from cart:", error);
    throw new Error(error.message || "Failed to remove course from cart");
  }
}

/**
 * Clear all items from the cart
 */
export async function clearCart(): Promise<Cart> {
  try {
    const response = await api.delete(`/cart/clear`);
    return response;
  } catch (error: any) {
    // Don't re-throw NEXT_REDIRECT errors - let them propagate
    if (
      error.message === "NEXT_REDIRECT" ||
      error.digest?.includes("NEXT_REDIRECT")
    ) {
      throw error;
    }
    console.error("Error clearing cart:", error);
    throw new Error(error.message || "Failed to clear cart");
  }
}

/**
 * Apply a voucher code to the cart
 */
export async function applyVoucher(voucherCode: string): Promise<Cart> {
  try {
    await api.post(`/cart/apply-voucher`, {
      voucherCode,
    });
    // GET with same code — voucher is not persisted; plain GET /cart would drop discount/voucher.
    // Avoid returning POST body (can break React Flight serialization on large nested graphs).
    return await getCart(voucherCode);
  } catch (error: any) {
    // Don't re-throw NEXT_REDIRECT errors - let them propagate
    if (
      error.message === "NEXT_REDIRECT" ||
      error.digest?.includes("NEXT_REDIRECT")
    ) {
      throw error;
    }
    console.error("Error applying voucher:", error);
    throw new Error(error.message || "Failed to apply voucher");
  }
}

/**
 * Remove voucher from cart
 */
export async function removeVoucher(): Promise<Cart> {
  try {
    const response = await api.post(`/cart/remove-voucher`, {});
    return response;
  } catch (error: any) {
    // Don't re-throw NEXT_REDIRECT errors - let them propagate
    if (
      error.message === "NEXT_REDIRECT" ||
      error.digest?.includes("NEXT_REDIRECT")
    ) {
      throw error;
    }
    console.error("Error removing voucher:", error);
    throw new Error(error.message || "Failed to remove voucher");
  }
}

/**
 * Checkout the cart and create payment
 */
export async function checkoutCart(voucherCode?: string) {
  try {
    const response = await api.post(`/checkout/cart`, {
      voucherCode,
    });
    return response;
  } catch (error: any) {
    // Don't re-throw NEXT_REDIRECT errors - let them propagate
    if (
      error.message === "NEXT_REDIRECT" ||
      error.digest?.includes("NEXT_REDIRECT")
    ) {
      throw error;
    }
    console.error("Error checking out cart:", error);
    throw new Error(error.message || "Failed to checkout cart");
  }
}
