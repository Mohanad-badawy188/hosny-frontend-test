"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Cart, CartContextType } from "@/types/cart";
import { toast } from "@/hooks/use-toast";
import {
  getCart,
  addToCart as addToCartAPI,
  removeFromCart as removeFromCartAPI,
  clearCart as clearCartAPI,
  applyVoucher as applyVoucherAPI,
} from "@/server-actions/cart";
import { getUser } from "@/server-actions/auth";

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch cart on mount g
  useEffect(() => {
    refreshCart();
  }, []);

  const refreshCart = async () => {
    try {
      const user = await getUser();
      const isTeacher = user?.role === "TEACHER";
      if (isTeacher || !user) return;
      setLoading(true);
      setError(null);
      const cartData = await getCart();
      setCart(cartData);
    } catch (err: any) {
      console.error("Error fetching cart:", err);
      setError(err.message || "Failed to load cart");
      // Initialize with empty cart structure on error
      setCart({
        id: "",
        items: [],
        summary: {
          totalItems: 0,
          subtotal: 0,
          discount: 0,
          total: 0,
        },
        createdAt: "",
        updatedAt: "",
      });
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (courseId: string) => {
    try {
      // Check if user is authenticated
      const user = await getUser();
      if (!user) {
        // Redirect to login page if not authenticated
        router.push("/login");
        toast({
          title: "يجب تسجيل الدخول",
          description: "يرجى تسجيل الدخول لإضافة الدورات إلى السلة",
          variant: "destructive",
          duration: 3000,
        });
        return;
      }

      setLoading(true);
      setError(null);
      const updatedCart = await addToCartAPI(courseId);
      setCart(updatedCart);
      toast({
        title: "تم إضافة الدورة إلى السلة",
        description: "تم إضافة الدورة بنجاح",
        duration: 3000,
      });
    } catch (err: any) {
      console.error("Error adding to cart:", err);
      setError(err.message || "Failed to add to cart");

      // Check if error is due to authentication (401)
      if (err?.status === 401 || err?.response?.status === 401) {
        router.push("/login");
        toast({
          title: "يجب تسجيل الدخول",
          description: "يرجى تسجيل الدخول لإضافة الدورات إلى السلة",
          variant: "destructive",
          duration: 3000,
        });
      } else {
        toast({
          title: "خطأ",
          description: err.message || "فشل في إضافة الدورة إلى السلة",
          variant: "destructive",
          duration: 3000,
        });
      }
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (courseId: string) => {
    try {
      setLoading(true);
      setError(null);
      const updatedCart = await removeFromCartAPI(courseId);
      setCart(updatedCart);
      toast({
        title: "تم إزالة الدورة من السلة",
        description: "تم إزالة الدورة بنجاح",
        duration: 3000,
      });
    } catch (err: any) {
      console.error("Error removing from cart:", err);
      setError(err.message || "Failed to remove from cart");
      toast({
        title: "خطأ",
        description: err.message || "فشل في إزالة الدورة من السلة",
        variant: "destructive",
        duration: 3000,
      });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      setLoading(true);
      setError(null);
      const updatedCart = await clearCartAPI();
      setCart(updatedCart);
      toast({
        title: "تم مسح السلة",
        description: "تم مسح جميع الدورات من السلة",
        duration: 3000,
      });
    } catch (err: any) {
      console.error("Error clearing cart:", err);
      setError(err.message || "Failed to clear cart");
      toast({
        title: "خطأ",
        description: err.message || "فشل في مسح السلة",
        variant: "destructive",
        duration: 3000,
      });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const isInCart = (courseId: string) => {
    if (!cart) return false;
    return cart.items.some((item) => item.courseId === courseId);
  };

  const applyVoucher = async (voucherCode: string) => {
    try {
      setLoading(true);
      setError(null);
      const updatedCart = await applyVoucherAPI(voucherCode);
      setCart(updatedCart);
      return updatedCart;
    } catch (err: any) {
      console.error("Error applying voucher:", err);
      setError(err.message || "Failed to apply voucher");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeVoucher = () => {
    // Remove voucher client-side only (no API call)
    if (cart) {
      const updatedCart: Cart = {
        ...cart,
        voucher: undefined,
        summary: {
          ...cart.summary,
          discount: 0,
          total: cart.summary.subtotal,
        },
      };
      setCart(updatedCart);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,
        addToCart,
        removeFromCart,
        clearCart,
        isInCart,
        refreshCart,
        applyVoucher,
        removeVoucher,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
