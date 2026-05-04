"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { CheckCircle, XCircle, RotateCcw } from "lucide-react";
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

function TabbyReturnContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const paymentId = searchParams.get("payment_id");
  const status = searchParams.get("status");

  // Cancel: user aborted payment
  if (status === "cancel") {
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
                <CardDescription className="mt-2 text-amber-700">
                  لقد ألغيت الدفعة. فضلاً حاول مجدداً أو اختر طريقة دفع أخرى.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col gap-2 pt-2">
                <Button
                  asChild
                  className="w-full bg-[#873b6f] hover:bg-[#6d2f5a]"
                >
                  <Link href="/cart">العودة للسلة وجرب مجدداً</Link>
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

  // Failure: Tabby rejected the payment
  if (status === "failure") {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-background dark:text-foreground" dir="rtl">
        <Navbar />
        <div className="pt-[var(--header-offset-28)] pb-8 min-h-[60vh] flex items-center justify-center px-4">
          <Card className="w-full max-w-md border-red-200 bg-red-50/30">
            <CardHeader>
              <div className="flex flex-col items-center text-center">
                <XCircle className="h-16 w-16 text-red-600 mb-4" />
                <CardTitle className="text-2xl text-red-800">
                  فشل الدفع
                </CardTitle>
                <CardDescription className="mt-2 text-red-700">
                  نأسف، تابي غير قادرة على الموافقة على هذه العملية. الرجاء
                  استخدام طريقة دفع أخرى.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col gap-2 pt-2">
                <Button
                  asChild
                  className="w-full bg-[#873b6f] hover:bg-[#6d2f5a]"
                >
                  <Link href="/cart">العودة للسلة وجرب مجدداً</Link>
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

  // Success or pending: show confirming state
  // Final status is confirmed by backend via webhook; never trust redirect alone
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-background dark:text-foreground" dir="rtl">
      <Navbar />
      <div className="pt-[var(--header-offset-28)] pb-8 min-h-[60vh] flex items-center justify-center px-4">
        <Card className="w-full max-w-md border-green-200 bg-green-50/30">
          <CardHeader>
            <div className="flex flex-col items-center text-center">
              <CheckCircle className="h-16 w-16 text-green-600 mb-4" />
              <CardTitle className="text-2xl text-green-800">
                جاري تأكيد الدفع
              </CardTitle>
              <CardDescription className="mt-2 text-green-700">
                شكراً لك. سيتم تأكيد طلبك خلال لحظات. يمكنك متابعة الدورات من
                لوحة التحكم.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {(orderId || paymentId) && (
              <p className="text-sm text-gray-600 text-center">
                {orderId && (
                  <span>
                    رقم الطلب:{" "}
                    <span className="font-mono font-semibold">{orderId}</span>
                  </span>
                )}
                {orderId && paymentId && " • "}
                {paymentId && (
                  <span>
                    معرّف الدفع:{" "}
                    <span className="font-mono font-semibold">{paymentId}</span>
                  </span>
                )}
              </p>
            )}
            <div className="flex flex-col gap-2 pt-2">
              <Button
                asChild
                className="w-full bg-[#873b6f] hover:bg-[#6d2f5a]"
              >
                <Link href="/student/dashboard">لوحة التحكم</Link>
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

export default function TabbyReturnPage() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen bg-gray-50 dark:bg-background dark:text-foreground flex items-center justify-center"
          dir="rtl"
        >
          <div className="w-12 h-12 border-4 border-[#873b6f] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <TabbyReturnContent />
    </Suspense>
  );
}
