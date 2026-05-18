"use server";
import { api } from "@/lib/api";
import { tabbyPreScore, tabbyCheckout } from "@/server-actions/tabby";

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

export async function handleCartCheckout(courseIds: string[]) {
  try {
    const response = await api.post(`/checkout/cart`, {
      courseIds,
    });
    return response;
  } catch (error: any) {
    console.error("Error handling cart checkout:", error);
    throw new Error(error.message || "Failed to process cart checkout");
  }
}

/** Tabby eligibility for a single course. Pass voucherCode when the price includes a voucher discount. */
export async function checkTabbyEligibility(
  courseId: string,
  voucherCode?: string
): Promise<{
  eligible: boolean;
  reason?: string;
}> {
  try {
    const res = await tabbyPreScore(courseId, voucherCode);
    return { eligible: res.eligible, reason: res.message };
  } catch (error) {
    return { eligible: false, reason: "تعذر التحقق من الأهلية" };
  }
}

/** Tabby payment for a single course - returns checkout_url for redirect. Pass voucherCode to charge price after voucher. */
export async function handleTabbyPayment(
  courseId: string,
  _lang?: string,
  voucherCode?: string
): Promise<{ checkout_url: string }> {
  const response = await tabbyCheckout(courseId, voucherCode);
  if (response.checkout_url && response.status === "created") {
    return { checkout_url: response.checkout_url };
  }
  throw new Error(
    response.status === "rejected"
      ? "نأسف، تابي غير قادرة على الموافقة على هذه العملية."
      : "تعذر إنشاء جلسة الدفع."
  );
}
