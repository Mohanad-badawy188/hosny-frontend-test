"use server";
import { api } from "@/lib/api";

export async function handlePayment(courseId: string) {
  try {
    const response = await api.post(`/checkout`, {
      courseId,
    });
    return response;
  } catch (error: any) {
    console.error("Error handling payment:", error);
    throw new Error(error.message || "Failed to handle payment");
  }
}

export async function paymentStatus(tapId: string) {
  try {
    const response = await api.get(`/payment/callback?tap_id=${tapId}`);
    return response;
  } catch (error: any) {
    console.error("Error handling payment:", error);
    throw new Error(error.message || "Failed to handle payment");
  }
}
export async function orderStatus(tapId: string) {
  try {
    const response = await api.get(`/payment/callback?tap_id=${tapId}`);
    return response;
  } catch (error: any) {
    console.error("Error handling payment:", error);
    throw new Error(error.message || "Failed to handle payment");
  }
}

export async function handleDualCourseBundle(
  courseId: string,
  secondCourseId: string
) {
  try {
    console.log("got here !");
    const response = await api.post(`/dual-course/bundle`, {
      courseId,
      secondCourseId,
    });
    return response;
  } catch (error: any) {
    console.error("Error handling dual course bundle:", error);
    console.log(error);

    // Check if it's a redirect error (401 unauthorized)
    if (error.digest && error.digest.includes("NEXT_REDIRECT")) {
      throw new Error("يجب تسجيل الدخول أولاً لشراء هذه الحزمة");
    }

    throw new Error(error.message || "Failed to create bundle purchase");
  }
}

export async function handleTabbyPayment(courseId: string) {
  try {
    const response = await api.post(`/tabby/checkout`, {
      courseId,
    });
    return response;
  } catch (error: any) {
    console.error("Error handling Tabby payment:", error);
    throw new Error(error.message || "Failed to handle Tabby payment");
  }
}

export async function getTabbyOrderStatus(orderId: string) {
  try {
    const response = await api.get(`/payment/order/${orderId}`);
    return response;
  } catch (error: any) {
    console.error("Error getting Tabby order status:", error);
    throw new Error(error.message || "Failed to get order status");
  }
}
