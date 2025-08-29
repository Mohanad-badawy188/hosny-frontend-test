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
