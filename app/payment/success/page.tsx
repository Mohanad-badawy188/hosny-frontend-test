"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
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

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Navbar />
      <div className="pt-28 pb-8 min-h-[60vh] flex items-center justify-center px-4">
        <Card className="w-full max-w-md border-green-200 bg-green-50/30">
          <CardHeader>
            <div className="flex flex-col items-center text-center">
              <CheckCircle className="h-16 w-16 text-green-600 mb-4" />
              <CardTitle className="text-2xl text-green-800">
                تمت عملية الدفع بنجاح
              </CardTitle>
              <CardDescription className="mt-2 text-green-700 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                شكراً لك. تم تأكيد طلبك.
              </CardDescription>
              <p className="mt-2 text-sm text-green-600/90 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6'}}>
                تم التحقق من الدفع من طرفنا؛ يمكنك متابعة الدورات من لوحة التحكم.
              </p>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {orderId && (
              <p className="text-sm text-gray-600 text-center font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                رقم الطلب: <span className="font-mono font-semibold">{orderId}</span>
              </p>
            )}
            <div className="flex flex-col gap-2 pt-2">
              <Button asChild className="w-full bg-[#c44c6b] hover:bg-[#ad445f]">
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

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
          <div className="w-12 h-12 border-4 border-[#c44c6b] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
