import { Course } from "./course";

export interface CartItem {
  id: string;
  course: Course;
  quantity: number;
  addedAt: string;
}

export interface Cart {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  totalDiscount: number;
  finalPrice: number;
}

export interface CartContextType {
  cart: Cart;
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  updateQuantity: (courseId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (courseId: string) => boolean;
  getCartItem: (courseId: string) => CartItem | undefined;
}
