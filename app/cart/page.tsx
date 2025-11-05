"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingCart, CreditCard, Shield, Trash2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCart } from "@/contexts/CartContext";
import { formatMoney } from "@/components/helpers/formatMoney";
import { checkoutCart } from "@/server-actions/cart";
import { toast } from "react-toastify";
import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function CartPage() {
  const router = useRouter();
  const { cart, loading, removeFromCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [couponCode, setCouponCode] = useState("");

  const handleCheckout = async () => {
    try {
      setIsProcessing(true);

      const response = await checkoutCart();

      toast.success("تم إنشاء طلب الشراء بنجاح! جاري التوجه لصفحة الدفع...", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });

      // Navigate to the payment URL
      if (response.url) {
        setTimeout(() => {
          window.location.href = response.url;
        }, 1500);
      } else {
        throw new Error("No payment URL received");
      }
    } catch (error: any) {
      console.error("Checkout error:", error);
      toast.error("حدث خطأ أثناء معالجة الطلب", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (loading && !cart) {
    return (
      <div className="min-h-screen bg-gray-50" dir="rtl">
        <Navbar />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="w-12 h-12 border-4 border-[#c44c6b] border-t-transparent rounded-full animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50" dir="rtl">
        <Navbar />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-600 mb-2">
              سلة التسوق فارغة
            </h2>
            <p className="text-gray-500 mb-6">
              أضف بعض الدورات لتبدأ رحلة التعلم
            </p>
            <Button
              onClick={() => router.push("/all-courses")}
              className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:opacity-90 text-white"
            >
              تصفح الدورات
            </Button>
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 " dir="rtl">
      <Navbar />
      <div className="pt-28 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              سلة التسوق
            </h1>
            <p className="text-gray-600">
              راجع دوراتك المختارة واكمل عملية الشراء
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items - Left Side */}
            <div className="lg:col-span-2">
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5 text-[#c44c6b]" />
                    دوراتك المختارة ({cart.summary.totalItems})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cart.items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-4 p-4 bg-gray-50 rounded-lg"
                    >
                      {/* Course Image */}
                      <div className="relative w-24 h-24 flex-shrink-0">
                        <Image
                          src={item.course.thumbnail || "/placeholder.svg"}
                          alt={item.course.title}
                          fill
                          className="object-cover rounded-lg"
                        />
                      </div>

                      {/* Course Details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-lg mb-1 line-clamp-2">
                          {item.course.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {item.course.teacher?.firstName}{" "}
                          {item.course.teacher?.lastName}
                        </p>

                        {/* Course Level */}
                        <div className="flex items-center gap-2 mb-3">
                          <Badge className="bg-gradient-to-r from-[#c44c6b]/15 to-[#ad445f]/15 text-[#c44c6b] border border-[#c44c6b]/30 text-xs">
                            {item.course.level}
                          </Badge>
                          <span className="text-xs text-gray-500">
                            {item.course.lessonsCount ||
                              item.course._count?.lessons ||
                              0}{" "}
                            درس
                          </span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              <span className="font-bold text-[#c44c6b] text-lg">
                                {formatMoney(item.price)}
                              </span>
                              <Image
                                src="/SAR.svg"
                                alt="SAR"
                                width={16}
                                height={16}
                                className="object-contain"
                              />
                            </div>
                            {item.course.discountPercentage &&
                              item.course.discountPercentage > 0 && (
                                <Badge className="bg-green-500 text-white text-xs">
                                  -{item.course.discountPercentage}% خصم
                                </Badge>
                              )}
                          </div>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="w-8 h-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                        onClick={() => removeFromCart(item.courseId)}
                        disabled={loading}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>

              {/* Order Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-[#c44c6b]" />
                    ملخص الطلب
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">المجموع الفرعي:</span>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">
                          {formatMoney(cart.summary.subtotal)}
                        </span>
                        <Image
                          src="/SAR.svg"
                          alt="SAR"
                          width={14}
                          height={14}
                          className="object-contain"
                        />
                      </div>
                    </div>
                    {cart.summary.discount > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">الخصم:</span>
                        <div className="flex items-center gap-1">
                          <span className="font-semibold text-green-600">
                            -{formatMoney(cart.summary.discount)}
                          </span>
                          <Image
                            src="/SAR.svg"
                            alt="SAR"
                            width={14}
                            height={14}
                            className="object-contain"
                          />
                        </div>
                      </div>
                    )}
                    <Separator />
                    <div className="flex justify-between text-xl font-bold">
                      <span>المجموع الكلي:</span>
                      <div className="flex items-center gap-1">
                        <span className="text-[#c44c6b]">
                          {formatMoney(cart.summary.total)}
                        </span>
                        <Image
                          src="/SAR.svg"
                          alt="SAR"
                          width={18}
                          height={18}
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Security Badge */}
                  <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                    <Shield className="w-5 h-5 text-green-600" />
                    <span className="text-sm text-green-700 font-medium">
                      معاملة آمنة ومحمية
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Checkout Summary - Right Side */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="w-5 h-5 text-[#c44c6b]" />
                    اتمام الطلب
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Order Summary */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">عدد الدورات:</span>
                      <span className="font-semibold">
                        {cart.summary.totalItems}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">المجموع الفرعي:</span>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold">
                          {formatMoney(cart.summary.subtotal)}
                        </span>
                        <Image
                          src="/SAR.svg"
                          alt="SAR"
                          width={12}
                          height={12}
                          className="object-contain"
                        />
                      </div>
                    </div>
                    {cart.summary.discount > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">الخصم:</span>
                        <div className="flex items-center gap-1">
                          <span className="font-semibold text-green-600">
                            -{formatMoney(cart.summary.discount)}
                          </span>
                          <Image
                            src="/SAR.svg"
                            alt="SAR"
                            width={12}
                            height={12}
                            className="object-contain"
                          />
                        </div>
                      </div>
                    )}
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>المجموع الكلي:</span>
                      <div className="flex items-center gap-1">
                        <span className="text-[#c44c6b]">
                          {formatMoney(cart.summary.total)}
                        </span>
                        <Image
                          src="/SAR.svg"
                          alt="SAR"
                          width={16}
                          height={16}
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Discount Coupon Code */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      كود الخصم
                    </label>
                    <Input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="أدخل كود الخصم"
                      className="h-12 border-gray-200 focus:border-[#c44c6b] focus:ring-[#c44c6b]/20 text-right"
                    />
                  </div>

                  {/* Checkout Button */}
                  <Button
                    onClick={handleCheckout}
                    disabled={isProcessing || loading}
                    className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:opacity-90 text-white font-semibold py-3 text-lg"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        جاري المعالجة...
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-5 h-5 mr-2" />
                        اتمام الطلب
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
