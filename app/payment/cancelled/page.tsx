"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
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

/** Tabby-approved cancellation message */
const CANCELLED_MESSAGE =
  "لقد ألغيت الدفعة. فضلاً حاول مجددًا أو اختر طريقة دفع أخرى.";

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

function PaymentCancelledContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-background dark:text-foreground" dir="rtl">
      <Navbar />
      <div className="pt-[var(--header-offset-28)] pb-8 min-h-[60vh] flex items-center justify-center px-4">
        <Card className="w-full max-w-md border-amber-200 bg-amber-50/30">
          <CardHeader>
            <div className="flex flex-col items-center text-center">
              <RotateCcw className="h-16 w-16 text-amber-600 mb-4" />
              <CardTitle className="text-2xl text-amber-800">
                تم إلغاء الدفع
              </CardTitle>
              <CardDescription
                className="mt-2 text-amber-700 font-medium"
                style={textStyle}
              >
                {CANCELLED_MESSAGE}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {orderId && (
              <p
                className="text-sm text-gray-600 text-center font-medium"
                style={textStyle}
              >
                رقم الطلب:{" "}
                <span className="font-mono font-semibold">{orderId}</span>
              </p>
            )}
            <p
              className="text-sm text-gray-600 text-center font-medium"
              style={textStyle}
            >
              لم يتم خصم أي مبلغ. يمكنك العودة إلى السلة أو صفحة الدورة والمحاولة
              مرة أخرى.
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

export default function PaymentCancelledPage() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen bg-gray-50 dark:bg-background dark:text-foreground flex items-center justify-center"
          dir="rtl"
        >
          <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <PaymentCancelledContent />
    </Suspense>
  );
}
