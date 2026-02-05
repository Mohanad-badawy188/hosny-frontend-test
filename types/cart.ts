import { Course } from "./course";

export interface CartItem {
  id: string;
  courseId: string;
  price: number;
  course: Course;
  addedAt: string;
}

export interface CartSummary {
  totalItems: number;
  subtotal: number;
  discount: number;
  total: number;
}

export interface CartVoucher {
  code: string;
  discountAmount: number;
  discountPercentage?: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  summary: CartSummary;
  voucher?: CartVoucher;
  createdAt: string;
  updatedAt: string;
}

export interface CartContextType {
  cart: Cart | null;
  loading: boolean;
  error: string | null;
  addToCart: (courseId: string) => Promise<void>;
  removeFromCart: (courseId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  isInCart: (courseId: string) => boolean;
  isCourseLoading: (courseId: string) => boolean;
  refreshCart: () => Promise<void>;
  applyVoucher: (voucherCode: string) => Promise<Cart>;
  removeVoucher: () => void;
}
