import { Course } from "./course";

export type DiscountType = "PERCENTAGE" | "FIXED_AMOUNT";
export type VoucherType = "SPECIFIC_COURSES" | "ALL_COURSES";
export type VoucherStatus = "ACTIVE" | "INACTIVE" | "EXPIRED";

export interface Voucher {
  id: string;
  code: string;
  name: string;
  description?: string;
  discountType: DiscountType;
  discountValue: number;
  maxDiscount?: number; // Max discount cap for percentage vouchers
  minOrderAmount?: number; // Minimum cart total required
  maxUsage?: number; // Maximum number of uses
  usedCount: number;
  validFrom: string; // ISO date string
  validUntil: string; // ISO date string
  status: VoucherStatus;
  voucherType: VoucherType;
  createdAt: string;
  updatedAt: string;
  voucherCourses?: VoucherCourse[];
}

export interface VoucherCourse {
  id: string;
  voucherId: string;
  courseId: string;
  course?: Course;
  createdAt: string;
}

export interface CreateVoucherData {
  code: string;
  name: string;
  description?: string;
  discountType: DiscountType;
  discountValue: number;
  maxDiscount?: number;
  minOrderAmount?: number;
  maxUsage?: number;
  validFrom: string; // ISO date string
  validUntil: string; // ISO date string
  voucherType: VoucherType;
  courseIds?: string[]; // Required for SPECIFIC_COURSES, not allowed for ALL_COURSES
}

export interface UpdateVoucherData {
  code?: string;
  name?: string;
  description?: string;
  discountType?: DiscountType;
  discountValue?: number;
  maxDiscount?: number;
  minOrderAmount?: number;
  maxUsage?: number;
  validFrom?: string;
  validUntil?: string;
  status?: VoucherStatus;
  courseIds?: string[];
}
