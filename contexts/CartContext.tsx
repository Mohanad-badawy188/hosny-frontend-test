"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Cart, CartContextType } from "@/types/cart";
import { toast } from "@/hooks/use-toast";
import { toast as toastify } from "react-toastify";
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
  // Track loading state per course ID
  const [loadingCourses, setLoadingCourses] = useState<Set<string>>(new Set());
  // Track pending requests to prevent duplicate API calls (debouncing)
  const pendingRequests = useRef<Map<string, Promise<Cart>>>(new Map());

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
      // Don't catch NEXT_REDIRECT - let it propagate
      if (err?.message === 'NEXT_REDIRECT' || err?.digest?.includes('NEXT_REDIRECT')) {
        throw err;
      }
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
    // Check if already loading this course (debouncing)
    if (loadingCourses.has(courseId)) {
      // If there's a pending request, return it
      const pendingRequest = pendingRequests.current.get(courseId);
      if (pendingRequest) {
        return pendingRequest;
      }
      return;
    }

    // Check if already in cart (optimistic check)
    if (cart && cart.items.some((item) => item.courseId === courseId)) {
      return;
    }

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

      // Mark course as loading
      setLoadingCourses((prev) => new Set(prev).add(courseId));
      setLoading(true);
      setError(null);

      // Create the API call promise
      const apiCall = addToCartAPI(courseId);
      // Store it to prevent duplicate calls
      pendingRequests.current.set(courseId, apiCall);

      // Optimistic update: immediately update cart state
      if (cart) {
        // Find the course details from somewhere (we'll need to fetch it or pass it)
        // For now, we'll update optimistically and let the API response correct it
        setCart((prevCart) => {
          if (!prevCart) return prevCart;
          // Check if already in cart
          if (prevCart.items.some((item) => item.courseId === courseId)) {
            return prevCart;
          }
          // We can't fully update without course details, so we'll wait for API response
          return prevCart;
        });
      }

      const updatedCart = await apiCall;
      
      // Update cart with server response
      setCart(updatedCart);
      
      // Clear pending request
      pendingRequests.current.delete(courseId);
      
      toastify.success("تمت الإضافة إلى السلة", {
        position: "top-right",
        autoClose: 2800,
        hideProgressBar: true,
        style: {
          background: "#16a34a",
          color: "#fff",
          borderRadius: "8px",
          fontSize: "14px",
          padding: "10px 16px",
          minHeight: "auto",
          boxShadow: "0 4px 14px rgba(22, 163, 74, 0.35)",
        },
      });
    } catch (err: any) {
      // Don't catch NEXT_REDIRECT - let it propagate
      if (err?.message === 'NEXT_REDIRECT' || err?.digest?.includes('NEXT_REDIRECT')) {
        // Clear pending request and loading state before re-throwing
        pendingRequests.current.delete(courseId);
        setLoadingCourses((prev) => {
          const newSet = new Set(prev);
          newSet.delete(courseId);
          return newSet;
        });
        setLoading(false);
        throw err;
      }

      console.error("Error adding to cart:", err);
      setError(err.message || "Failed to add to cart");

      // Clear pending request on error
      pendingRequests.current.delete(courseId);

      // Revert optimistic update if cart was updated
      // Refresh cart to get accurate state
      try {
        const refreshedCart = await getCart();
        setCart(refreshedCart);
      } catch (refreshErr: any) {
        // Don't catch NEXT_REDIRECT on refresh either
        if (refreshErr?.message === 'NEXT_REDIRECT' || refreshErr?.digest?.includes('NEXT_REDIRECT')) {
          throw refreshErr;
        }
        console.error("Error refreshing cart after add failure:", refreshErr);
      }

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
      // Remove course from loading set
      setLoadingCourses((prev) => {
        const newSet = new Set(prev);
        newSet.delete(courseId);
        return newSet;
      });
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

  const isCourseLoading = (courseId: string) => {
    return loadingCourses.has(courseId);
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
        isCourseLoading,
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
