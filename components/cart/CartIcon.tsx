"use client";

import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import CartDrawer from "./CartDrawer";

export default function CartIcon() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { cart } = useCart();

  const itemCount = cart?.summary?.totalItems || 0;

  return (
    <>
      <button
        onClick={() => setIsDrawerOpen(true)}
        className="relative p-2 text-gray-600 transition-colors hover:text-[#c44c6b] dark:text-zinc-300 dark:hover:text-[#e891a8]"
      >
        <ShoppingCart className="w-6 h-6" />
        {itemCount > 0 && (
          <Badge className="absolute -top-1 -right-1 bg-[#873b6f] text-white text-xs min-w-[16px] h-4 flex items-center justify-center">
            {itemCount}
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
