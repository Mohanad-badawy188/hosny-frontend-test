"use server";
import { api } from "@/lib/api";
import { Cart } from "@/types/cart";

/**
 * Get the current user's cart with all items
 */
export async function getCart(): Promise<Cart> {
  try {
    const response = await api.get(`/cart`);
    return response;
  } catch (error: any) {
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
    console.error("Error clearing cart:", error);
    throw new Error(error.message || "Failed to clear cart");
  }
}

/**
 * Checkout the cart and create payment
 */
export async function checkoutCart() {
  try {
    const response = await api.post(`/checkout/cart`, {});
    return response;
  } catch (error: any) {
    console.error("Error checking out cart:", error);
    throw new Error(error.message || "Failed to checkout cart");
  }
}
