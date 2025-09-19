"use client";

import React, { createContext, useContext, useReducer, useEffect } from "react";
import { Cart, CartItem, CartContextType } from "@/types/cart";
import { Course } from "@/types/course";

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: "ADD_TO_CART"; course: Course }
  | { type: "REMOVE_FROM_CART"; courseId: string }
  | { type: "UPDATE_QUANTITY"; courseId: string; quantity: number }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; items: CartItem[] };

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItem = state.items.find(
        (item) => item.course.id === action.course.id
      );

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.course.id === action.course.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }

      const newItem: CartItem = {
        id: `${action.course.id}-${Date.now()}`,
        course: action.course,
        quantity: 1,
        addedAt: new Date().toISOString(),
      };

      return {
        ...state,
        items: [...state.items, newItem],
      };
    }

    case "REMOVE_FROM_CART": {
      return {
        ...state,
        items: state.items.filter((item) => item.course.id !== action.courseId),
      };
    }

    case "UPDATE_QUANTITY": {
      if (action.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((item) => item.course.id !== action.courseId),
        };
      }

      return {
        ...state,
        items: state.items.map((item) =>
          item.course.id === action.courseId
            ? { ...item, quantity: action.quantity }
            : item
        ),
      };
    }

    case "CLEAR_CART": {
      return {
        ...state,
        items: [],
      };
    }

    case "LOAD_CART": {
      return {
        ...state,
        items: action.items,
      };
    }

    default:
      return state;
  }
};

const calculateCartTotals = (items: CartItem[]): Omit<Cart, "items"> => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  
  const totalPrice = items.reduce((sum, item) => {
    const coursePrice = item.course.price || 0;
    return sum + (coursePrice * item.quantity);
  }, 0);

  const totalDiscount = items.reduce((sum, item) => {
    const course = item.course;
    const originalPrice = course.originalPrice || course.price || 0;
    const currentPrice = course.price || 0;
    const discount = Math.max(0, originalPrice - currentPrice);
    return sum + (discount * item.quantity);
  }, 0);

  const finalPrice = totalPrice;

  return {
    totalItems,
    totalPrice,
    totalDiscount,
    finalPrice,
  };
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        dispatch({ type: "LOAD_CART", items: parsedCart });
      } catch (error) {
        console.error("Error loading cart from localStorage:", error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.items));
  }, [state.items]);

  const addToCart = (course: Course) => {
    dispatch({ type: "ADD_TO_CART", course });
  };

  const removeFromCart = (courseId: string) => {
    dispatch({ type: "REMOVE_FROM_CART", courseId });
  };

  const updateQuantity = (courseId: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", courseId, quantity });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const isInCart = (courseId: string): boolean => {
    return state.items.some((item) => item.course.id === courseId);
  };

  const getCartItem = (courseId: string): CartItem | undefined => {
    return state.items.find((item) => item.course.id === courseId);
  };

  const cartTotals = calculateCartTotals(state.items);

  const cart: Cart = {
    items: state.items,
    ...cartTotals,
  };

  const value: CartContextType = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getCartItem,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
