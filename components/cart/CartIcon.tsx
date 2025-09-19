"use client";

import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import CartDrawer from "./CartDrawer";

export default function CartIcon() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { cart } = useCart();

  return (
    <>
      <button
        onClick={() => setIsDrawerOpen(true)}
        className="relative p-2 text-gray-600 hover:text-[#c44c6b] transition-colors"
      >
        <ShoppingCart className="w-6 h-6" />
        {cart.totalItems > 0 && (
          <Badge className="absolute -top-1 -right-1 bg-[#c44c6b] text-white text-xs min-w-[20px] h-5 flex items-center justify-center">
            {cart.totalItems}
          </Badge>
        )}
      </button>

      <CartDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </>
  );
}
