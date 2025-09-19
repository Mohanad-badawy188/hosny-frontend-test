"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Trash2, Plus, Minus, CreditCard } from "lucide-react";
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
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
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
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
            dir="rtl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-6 h-6 text-[#c44c6b]" />
                <h2 className="text-xl font-bold text-gray-900">سلة التسوق</h2>
                {cart.totalItems > 0 && (
                  <Badge className="bg-[#c44c6b] text-white">
                    {cart.totalItems}
                  </Badge>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {cart.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-6">
                  <ShoppingCart className="w-16 h-16 text-gray-300 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">
                    سلة التسوق فارغة
                  </h3>
                  <p className="text-gray-500">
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
                      className="bg-gray-50 rounded-lg p-4"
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
                          <h4 className="font-semibold text-gray-900 text-sm line-clamp-2 mb-1">
                            {item.course.title}
                          </h4>
                          <p className="text-xs text-gray-600 mb-2">
                            {item.course.teacher?.firstName} {item.course.teacher?.lastName}
                          </p>
                          
                          {/* Price */}
                          <div className="flex items-center gap-2 mb-3">
                            <div className="flex items-center gap-1">
                              <span className="font-bold text-[#c44c6b] text-sm">
                                {formatMoney(item.course.price)}
                              </span>
                              <Image
                                src="/SAR.svg"
                                alt="SAR"
                                width={12}
                                height={12}
                                className="object-contain"
                              />
                            </div>
                            {item.course.originalPrice && item.course.originalPrice > item.course.price && (
                              <div className="flex items-center gap-1">
                                <span className="text-xs text-gray-500 line-through">
                                  {formatMoney(item.course.originalPrice)}
                                </span>
                                <Image
                                  src="/SAR.svg"
                                  alt="SAR"
                                  width={10}
                                  height={10}
                                  className="object-contain opacity-50"
                                />
                              </div>
                            )}
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="w-8 h-8"
                                onClick={() => updateQuantity(item.course.id, item.quantity - 1)}
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="text-sm font-medium w-8 text-center">
                                {item.quantity}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="w-8 h-8"
                                onClick={() => updateQuantity(item.course.id, item.quantity + 1)}
                              >
                                <Plus className="w-3 h-3" />
                              </Button>
                            </div>

                            <Button
                              variant="ghost"
                              size="icon"
                              className="w-8 h-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                              onClick={() => removeFromCart(item.course.id)}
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
            {cart.items.length > 0 && (
              <div className="border-t bg-white p-6 space-y-4">
                {/* Summary */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">المجموع الفرعي:</span>
                    <div className="flex items-center gap-1">
                      <span className="font-semibold">{formatMoney(cart.totalPrice)}</span>
                      <Image
                        src="/SAR.svg"
                        alt="SAR"
                        width={12}
                        height={12}
                        className="object-contain"
                      />
                    </div>
                  </div>
                  {cart.totalDiscount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>الخصم:</span>
                      <div className="flex items-center gap-1">
                        <span>-{formatMoney(cart.totalDiscount)}</span>
                        <Image
                          src="/SAR.svg"
                          alt="SAR"
                          width={10}
                          height={10}
                          className="object-contain"
                        />
                      </div>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>المجموع الكلي:</span>
                    <div className="flex items-center gap-1">
                      <span className="text-[#c44c6b]">{formatMoney(cart.finalPrice)}</span>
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
                    className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:opacity-90 text-white font-semibold"
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    اتمام الطلب
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={clearCart}
                    className="w-full"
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
