"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

/** Backend/redirect error codes → descriptive Arabic messages */
const ERROR_MESSAGES: Record<string, string> = {
  missing_payment_id:
    "لم يتم استلام معرّف الدفع من بوابة تابي. لم يتم خصم أي مبلغ. يرجى المحاولة من السلة أو صفحة الدورة مرة أخرى. إن تكرر الأمر، تواصل مع الدعم.",
  order_not_found:
    "لم يتم العثور على الطلب المرتبط بهذه العملية. إذا تم خصم المبلغ من حسابك، يرجى التواصل مع الدعم مع رقم المرجع أدناه وسنتمكن من تتبع الطلب.",
  missing_id:
    "لم يتم استلام معرّف الدفع. يرجى المحاولة من السلة أو صفحة الدورة مرة أخرى.",
  session_expired:
    "انتهت صلاحية جلسة الدفع. يرجى البدء من جديد من السلة أو صفحة الدورة.",
  invalid_callback:
    "تعذر معالجة نتيجة الدفع من البوابة. لم يتم خصم أي مبلغ. يرجى المحاولة مرة أخرى أو اختيار طريقة دفع أخرى.",
};

/** Tabby rejection (failure flow) – Tabby-approved Arabic copy */
const TABBY_FAILURE_MESSAGE =
  "نأسف، تابي غير قادرة على الموافقة على هذه العملية. الرجاء استخدام طريقة دفع أخرى.";

/** Tabby rejection_reason (from redirect or pre-score) → Tabby-approved Arabic copy */
const TABBY_REJECTION_MESSAGES: Record<string, string> = {
  rejected: TABBY_FAILURE_MESSAGE,
  not_available: TABBY_FAILURE_MESSAGE,
  order_amount_too_high:
    "قيمة الطلب تفوق الحد الأقصى المسموح به حالياً مع تابي. يُرجى تخفيض قيمة السلة أو استخدام وسيلة دفع أخرى.",
  order_amount_too_low:
    "قيمة الطلب أقل من الحد الأدنى المطلوب لاستخدام خدمة تابي. يُرجى زيادة قيمة الطلب أو استخدام وسيلة دفع أخرى.",
};

const textStyle = {
  fontFamily: "Makdessi, Arial, Helvetica, sans-serif",
  fontWeight: 500,
  lineHeight: "1.6",
  wordBreak: "keep-all" as const,
  overflowWrap: "break-word" as const,
  WebkitFontSmoothing: "antialiased" as const,
  textRendering: "optimizeLegibility" as const,
  unicodeBidi: "embed" as const,
  fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1',
};

function getFailedMessage(
  errorCode: string,
  reason: string,
  rejectionReason: string,
  orderId: string | null,
  reference: string | null
): string {
  // Tabby rejection (reason=rejected or rejection_reason from query)
  if (reason === "rejected" || rejectionReason) {
    const key =
      rejectionReason && TABBY_REJECTION_MESSAGES[rejectionReason]
        ? rejectionReason
        : "rejected";
    const msg = TABBY_REJECTION_MESSAGES[key];
    return orderId ? `${msg} رقم الطلب: ${orderId}` : msg;
  }
  // Backend error codes
  if (errorCode && ERROR_MESSAGES[errorCode]) {
    const base = ERROR_MESSAGES[errorCode];
    if (errorCode === "order_not_found" && reference) {
      return `${base} المرجع: ${reference}`;
    }
    return base;
  }
  // Decoded error string (e.g. from error= query)
  if (errorCode) {
    try {
      const decoded = decodeURIComponent(errorCode);
      if (decoded && decoded.length < 500) return decoded;
    } catch {
      // ignore
    }
  }
  return (
    "حدث خطأ أثناء عملية الدفع." +
    (orderId ? ` رقم الطلب: ${orderId}.` : "") +
    " يمكنك المحاولة مرة أخرى أو التواصل مع الدعم إن استمرت المشكلة."
  );
}

function PaymentFailedContent() {
  const searchParams = useSearchParams();
  const errorCode = searchParams.get("error") || "";
  const reason = searchParams.get("reason") || "";
  const rejectionReason = searchParams.get("rejection_reason") || "";
  const orderId = searchParams.get("orderId");
  const reference = searchParams.get("reference");
  const error = getFailedMessage(
    errorCode,
    reason,
    rejectionReason,
    orderId,
    reference
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-background dark:text-foreground" dir="rtl">
      <Navbar />
      <div className="pt-[var(--header-offset-28)] pb-8 min-h-[60vh] flex items-center justify-center px-4">
        <Card className="w-full max-w-md border-red-200 bg-red-50/30">
          <CardHeader>
            <div className="flex flex-col items-center text-center">
              <XCircle className="h-16 w-16 text-red-600 mb-4" />
              <CardTitle className="text-2xl text-red-800">
                فشلت عملية الدفع
              </CardTitle>
              <CardDescription
                className="mt-2 text-red-700 font-medium"
                style={textStyle}
              >
                {error}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {(orderId || reference) && (
              <p className="text-sm text-gray-600 text-center font-medium" style={textStyle}>
                {orderId && (
                  <span>
                    رقم الطلب: <span className="font-mono font-semibold">{orderId}</span>
                  </span>
                )}
                {orderId && reference && " · "}
                {reference && (
                  <span>
                    المرجع: <span className="font-mono font-semibold">{reference}</span>
                  </span>
                )}
              </p>
            )}
            <p className="text-sm text-gray-600 text-center font-medium" style={textStyle}>
              يمكنك المحاولة مرة أخرى أو التواصل مع الدعم إن استمرت المشكلة.
            </p>
            <div className="flex flex-col gap-2 pt-2">
              <Button
                asChild
                className="w-full bg-[#c44c6b] hover:bg-[#ad445f]"
              >
                <Link href="/cart">العودة إلى السلة والمحاولة مجدداً</Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/all-courses">تصفح الدورات</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}

export default function PaymentFailedPage() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen bg-gray-50 dark:bg-background dark:text-foreground flex items-center justify-center"
          dir="rtl"
        >
          <div className="w-12 h-12 border-4 border-[#c44c6b] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <PaymentFailedContent />
    </Suspense>
  );
}
