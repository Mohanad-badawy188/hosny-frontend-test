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

const ERROR_MESSAGES: Record<string, string> = {
  missing_payment_id:
    "لم يتم استلام رقم الدفع. يرجى المحاولة من السلة مرة أخرى.",
  order_not_found:
    "لم يتم العثور على الطلب. إذا تم خصم المبلغ، يرجى التواصل مع الدعم مع رقم المرجع.",
  missing_id: "لم يتم استلام رقم الدفع. يرجى المحاولة من السلة مرة أخرى.",
};

function PaymentFailedContent() {
  const searchParams = useSearchParams();
  const errorCode = searchParams.get("error") || "";
  const reason = searchParams.get("reason") || "";
  const orderId = searchParams.get("orderId");
  const error =
    ERROR_MESSAGES[errorCode] ||
    (errorCode ? decodeURIComponent(errorCode) : "") ||
    (reason
      ? `تم إلغاء الدفع أو رفضه.${orderId ? ` رقم الطلب: ${orderId}` : ""}`
      : "") ||
    "حدث خطأ أثناء عملية الدفع.";

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Navbar />
      <div className="pt-28 pb-8 min-h-[60vh] flex items-center justify-center px-4">
        <Card className="w-full max-w-md border-red-200 bg-red-50/30">
          <CardHeader>
            <div className="flex flex-col items-center text-center">
              <XCircle className="h-16 w-16 text-red-600 mb-4" />
              <CardTitle className="text-2xl text-red-800">
                فشلت عملية الدفع
              </CardTitle>
              <CardDescription
                className="mt-2 text-red-700 font-medium"
                style={{
                  fontFamily: "Makdessi, Arial, Helvetica, sans-serif",
                  fontWeight: 500,
                  lineHeight: "1.6",
                  wordBreak: "keep-all",
                  overflowWrap: "break-word",
                  WebkitFontSmoothing: "antialiased",
                  textRendering: "optimizeLegibility",
                  unicodeBidi: "embed",
                  fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1',
                }}
              >
                {error}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p
              className="text-sm text-gray-600 text-center font-medium"
              style={{
                fontFamily: "Makdessi, Arial, Helvetica, sans-serif",
                fontWeight: 500,
                lineHeight: "1.6",
                wordBreak: "keep-all",
                overflowWrap: "break-word",
                WebkitFontSmoothing: "antialiased",
                textRendering: "optimizeLegibility",
                unicodeBidi: "embed",
                fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1',
              }}
            >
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
          className="min-h-screen bg-gray-50 flex items-center justify-center"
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
