"use client";

import React, { createContext, useContext, useReducer, useEffect } from "react";
import { Course } from "@/types/course";
import { toast } from "@/hooks/use-toast";

interface CartItem {
  course: Course;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}

type CartAction =
  | { type: "ADD_TO_CART"; course: Course }
  | { type: "REMOVE_FROM_CART"; courseId: string }
  | { type: "UPDATE_QUANTITY"; courseId: string; quantity: number }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; items: CartItem[] };

interface CartContextType {
  state: CartState;
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  updateQuantity: (courseId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (courseId: string) => boolean;
}

const CartContext = createContext<CartContextType | null>(null);

const initialState: CartState = {
  items: [],
  total: 0,
  itemCount: 0,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItem = state.items.find(
        (item) => item.course.id === action.course.id
      );

      if (existingItem) {
        // If item already exists, increase quantity
        const updatedItems = state.items.map((item) =>
          item.course.id === action.course.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        return {
          ...state,
          items: updatedItems,
          total: updatedItems.reduce(
            (sum, item) => sum + item.course.price * item.quantity,
            0
          ),
          itemCount: updatedItems.reduce((sum, item) => sum + item.quantity, 0),
        };
      } else {
        // Add new item
        const newItems = [...state.items, { course: action.course, quantity: 1 }];
        return {
          ...state,
          items: newItems,
          total: newItems.reduce(
            (sum, item) => sum + item.course.price * item.quantity,
            0
          ),
          itemCount: newItems.reduce((sum, item) => sum + item.quantity, 0),
        };
      }
    }

    case "REMOVE_FROM_CART": {
      const updatedItems = state.items.filter(
        (item) => item.course.id !== action.courseId
      );
      return {
        ...state,
        items: updatedItems,
        total: updatedItems.reduce(
          (sum, item) => sum + item.course.price * item.quantity,
          0
        ),
        itemCount: updatedItems.reduce((sum, item) => sum + item.quantity, 0),
      };
    }

    case "UPDATE_QUANTITY": {
      if (action.quantity <= 0) {
        return cartReducer(state, { type: "REMOVE_FROM_CART", courseId: action.courseId });
      }

      const updatedItems = state.items.map((item) =>
        item.course.id === action.courseId
          ? { ...item, quantity: action.quantity }
          : item
      );
      return {
        ...state,
        items: updatedItems,
        total: updatedItems.reduce(
          (sum, item) => sum + item.course.price * item.quantity,
          0
        ),
        itemCount: updatedItems.reduce((sum, item) => sum + item.quantity, 0),
      };
    }

    case "CLEAR_CART":
      return initialState;

    case "LOAD_CART":
      return {
        ...state,
        items: action.items,
        total: action.items.reduce(
          (sum, item) => sum + item.course.price * item.quantity,
          0
        ),
        itemCount: action.items.reduce((sum, item) => sum + item.quantity, 0),
      };

    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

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
    toast({
      title: "تم إضافة الدورة إلى السلة",
      description: `${course.title} تم إضافتها بنجاح`,
      duration: 3000,
    });
  };

  const removeFromCart = (courseId: string) => {
    dispatch({ type: "REMOVE_FROM_CART", courseId });
    toast({
      title: "تم إزالة الدورة من السلة",
      description: "تم إزالة الدورة بنجاح",
      duration: 3000,
    });
  };

  const updateQuantity = (courseId: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", courseId, quantity });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
    toast({
      title: "تم مسح السلة",
      description: "تم مسح جميع الدورات من السلة",
      duration: 3000,
    });
  };

  const isInCart = (courseId: string) => {
    return state.items.some((item) => item.course.id === courseId);
  };

  return (
    <CartContext.Provider
      value={{
        state,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isInCart,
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