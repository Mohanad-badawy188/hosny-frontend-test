"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Trash2, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/contexts/CartContext";
import Image from "next/image";
import { formatMoney } from "@/components/helpers/formatMoney";
import { useRouter } from "next/navigation";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { cart, loading, removeFromCart, clearCart } = useCart();
  const router = useRouter();

  const handleCheckout = () => {
    onClose(); // Close the drawer first
    router.push("/cart"); // Navigate to cart page
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-1 z-50 flex h-[calc(100vh-4px)] w-full flex-col bg-white shadow-2xl dark:border-l dark:border-border dark:bg-zinc-950 sm:w-96 md:w-[28rem]"
            dir="rtl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border p-6 dark:border-zinc-700">
              <div className="flex items-center gap-3">
                <ShoppingCart className="h-6 w-6 text-[#873b6f] dark:text-[#d4a5cf]" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-zinc-100">سلة التسوق</h2>
                {cart && cart.summary.totalItems > 0 && (
                  <Badge className="bg-[#873b6f] text-white">
                    {cart.summary.totalItems}
                  </Badge>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 dark:text-zinc-400 dark:hover:text-zinc-200"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {loading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="w-8 h-8 border-4 border-[#873b6f] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : !cart || cart.items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                  <ShoppingCart className="mb-4 h-16 w-16 text-gray-300 dark:text-zinc-600" />
                  <h3 className="mb-2 text-lg font-semibold text-gray-600 dark:text-zinc-300">
                    سلة التسوق فارغة
                  </h3>
                  <p className="text-gray-500 dark:text-zinc-400">
                    أضف بعض الدورات لتبدأ رحلة التعلم
                  </p>
                </div>
              ) : (
                <div className="p-6 space-y-4">
                  {cart.items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="rounded-lg bg-gray-50 p-4 dark:bg-zinc-900"
                    >
                      <div className="flex gap-4">
                        {/* Course Image */}
                        <div className="relative w-20 h-20 flex-shrink-0">
                          <Image
                            src={item.course.thumbnail || "/placeholder.svg"}
                            alt={item.course.title}
                            fill
                            className="object-cover rounded-lg"
                          />
                        </div>

                        {/* Course Details */}
                        <div className="flex-1 min-w-0">
                          <h4 className="mb-1 line-clamp-2 text-sm font-semibold text-gray-900 dark:text-zinc-100">
                            {item.course.title}
                          </h4>
                          <p className="mb-2 text-xs text-gray-600 dark:text-zinc-400">
                            {item.course.teacher?.firstName}{" "}
                            {item.course.teacher?.lastName}
                          </p>

                          {/* Price */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1">
                                <span className="font-bold text-[#873b6f] text-sm">
                                  {formatMoney(item.price)}
                                </span>
                                <Image
                                  src="/SAR.svg"
                                  alt="SAR"
                                  width={12}
                                  height={12}
                                  className="object-contain"
                                />
                              </div>
                              {item.course.discountPercentage &&
                                item.course.discountPercentage > 0 && (
                                  <Badge className="bg-green-500 text-white text-xs">
                                    -{item.course.discountPercentage}%
                                  </Badge>
                                )}
                            </div>

                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-red-500 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950/50 dark:hover:text-red-400"
                              onClick={() => removeFromCart(item.courseId)}
                              disabled={loading}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart && cart.items.length > 0 && (
              <div className="space-y-4 border-t border-border bg-white p-6 dark:border-zinc-700 dark:bg-zinc-950">
                {/* Summary */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-zinc-400">المجموع الفرعي:</span>
                    <div className="flex items-center gap-1">
                      <span className="font-semibold text-gray-900 dark:text-zinc-100">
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
                      <span className="text-gray-600 dark:text-zinc-400">الخصم:</span>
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
                  <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-zinc-100">
                    <span>المجموع الكلي:</span>
                    <div className="flex items-center gap-1">
                      <span className="text-[#873b6f]">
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

                {/* Actions */}
                <div className="space-y-2">
                  <Button
                    onClick={handleCheckout}
                    disabled={loading}
                    className="w-full bg-[#873b6f] hover:bg-[#6d2f5a] text-white font-semibold"
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    اتمام الطلب
                  </Button>

                  <Button
                    variant="outline"
                    onClick={clearCart}
                    disabled={loading}
                    className="w-full dark:border-zinc-600 dark:bg-transparent dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    مسح السلة
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
