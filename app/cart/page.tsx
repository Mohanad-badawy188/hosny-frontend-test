"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ShoppingCart,
  CreditCard,
  Shield,
  Trash2,
  Lock,
  Ticket,
  X,
  Check,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCart } from "@/contexts/CartContext";
import { formatMoney } from "@/components/helpers/formatMoney";
import { checkoutCart } from "@/server-actions/cart";
import {
  tabbyPreScore,
  tabbyPreScoreCart,
  tabbyCheckout,
  tabbyCheckoutCart,
} from "@/server-actions/tabby";
import { tamaraCheckout, tamaraCheckoutCart } from "@/server-actions/tamara";
import { toast } from "react-toastify";
import Image from "next/image";
import Navbar from "@/components/navbar";
import { TabbyPromo, TabbyCard, TamaraWidget } from "@/components/payment";
import Footer from "@/components/footer";
import { brand } from "@/lib/brand";

/** Response from POST /checkout/cart when using Moyasar (no url/transactionUrl) */
interface MoyasarCheckoutConfig {
  publishableKey: string;
  callbackUrl: string;
  amount: number; // in halalas
  currency: string;
  description: string;
  orderId?: string;
  metadata?: Record<string, string>;
}

declare global {
  interface Window {
    Moyasar?: { init: (opts: Record<string, unknown>) => void };
  }
}

/** Apple silhouette — viewBox matches path (814×1000) for correct proportions */
function AppleGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 814 1000"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.1 0 101.8-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c32.1-38.2 53.9-91.1 53.9-143.9 0-7.5-.6-15-1.8-21.1-51.4 2.1-111.4 34.3-147.5 77.4-29.5 35.5-56.8 91.6-56.8 146.9 0 8.4 1.4 16.8 2.1 19.4 3.4.6 9 1.1 14.7 1.1 46.4 0 103.2-31.2 135.6-79.7z" />
    </svg>
  );
}

function ApplePayMark({
  className,
  compactIcon,
}: {
  className?: string;
  /** Smaller glyph vs text (e.g. main checkout bar) */
  compactIcon?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-current ${className ?? ""}`}
    >
      <AppleGlyph
        className={`shrink-0 ${compactIcon ? "h-[0.78em] w-[0.635em]" : "h-[0.92em] w-[0.749em]"}`}
      />
      <span className="font-semibold tracking-tight font-sans">Apple Pay</span>
    </span>
  );
}

export default function CartPage() {
  const router = useRouter();
  const {
    cart,
    loading,
    removeFromCart,
    refreshCart,
    applyVoucher: applyVoucherContext,
    removeVoucher: removeVoucherContext,
  } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [voucherCode, setVoucherCode] = useState("");
  const [isApplyingVoucher, setIsApplyingVoucher] = useState(false);
  const [appliedVoucher, setAppliedVoucher] = useState<{
    code: string;
    discountAmount: number;
    discountPercentage?: number;
  } | null>(null);
  const [showMoyasarForm, setShowMoyasarForm] = useState(false);
  const [moyasarConfig, setMoyasarConfig] =
    useState<MoyasarCheckoutConfig | null>(null);
  const moyasarInitRef = useRef(false);
  const [tabbyEligible, setTabbyEligible] = useState<boolean | null>(null);
  const [tabbyEligibilityLoading, setTabbyEligibilityLoading] = useState(false);
  const [tabbyRejectionMessage, setTabbyRejectionMessage] = useState<
    string | null
  >(null);
  const [isTabbyProcessing, setIsTabbyProcessing] = useState(false);
  const [isTamaraProcessing, setIsTamaraProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<
    "moyasar" | "tabby" | "tamara"
  >("moyasar");
  const [moyasarOption, setMoyasarOption] = useState<"apple" | "card">("apple");

  // Sync applied voucher from cart when cart has voucher; don't clear when cart was refetched without voucher but still has discount (e.g. after Tabby eligibility refetch)
  useEffect(() => {
    if (cart?.voucher) {
      setAppliedVoucher({
        code: cart.voucher.code,
        discountAmount: cart.voucher.discountAmount,
        discountPercentage: cart.voucher.discountPercentage,
      });
    } else if (!cart?.summary?.discount || cart.summary.discount <= 0) {
      setAppliedVoucher(null);
    }
  }, [cart]);

  // Tabby eligibility check (single course or cart); pass voucher so pre-score uses discounted amount
  useEffect(() => {
    if (!cart || cart.items.length === 0) {
      setTabbyEligible(null);
      setTabbyRejectionMessage(null);
      return;
    }
    let cancelled = false;
    setTabbyEligibilityLoading(true);
    setTabbyRejectionMessage(null);
    const voucherForEligibility =
      cart?.voucher?.code || appliedVoucher?.code || undefined;
    const check =
      cart.items.length === 1
        ? tabbyPreScore(cart.items[0].courseId, voucherForEligibility)
        : tabbyPreScoreCart(voucherForEligibility);
    check
      .then((res) => {
        if (cancelled) return;
        setTabbyEligible(res.eligible);
        if (!res.eligible && res.message) setTabbyRejectionMessage(res.message);
      })
      .catch(() => {
        if (cancelled) return;
        setTabbyEligible(true);
      })
      .finally(() => {
        if (!cancelled) setTabbyEligibilityLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [
    cart?.items?.length,
    cart?.items?.[0]?.courseId,
    cart?.summary?.subtotal,
    cart?.summary?.discount,
    cart?.voucher?.code,
    appliedVoucher?.code,
  ]);

  const handleApplyVoucher = async () => {
    if (!voucherCode.trim()) {
      toast.error("يرجى إدخال كود الخصم", {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }

    try {
      setIsApplyingVoucher(true);
      // Use context method which updates the cart state directly
      const updatedCart = await applyVoucherContext(voucherCode.trim());

      console.log("Updated cart after applying voucher:", updatedCart);
      console.log("Cart summary:", updatedCart.summary);

      // Extract voucher info from cart response
      if (updatedCart.voucher) {
        setAppliedVoucher({
          code: updatedCart.voucher.code,
          discountAmount: updatedCart.voucher.discountAmount || 0,
          discountPercentage: updatedCart.voucher.discountPercentage,
        });
        setVoucherCode("");
        toast.success("تم تطبيق كود الخصم بنجاح!", {
          position: "top-right",
          autoClose: 2000,
        });
        // Re-check Tabby eligibility with updated price (pass voucher so backend uses discounted amount)
        setTabbyEligibilityLoading(true);
        setTabbyRejectionMessage(null);
        const voucherForEligibilityAfterApply =
          updatedCart?.voucher?.code || undefined;
        const check =
          updatedCart.items.length === 1
            ? tabbyPreScore(
                updatedCart.items[0].courseId,
                voucherForEligibilityAfterApply,
              )
            : tabbyPreScoreCart(voucherForEligibilityAfterApply);
        check
          .then((res) => {
            setTabbyEligible(res.eligible);
            if (!res.eligible && res.message)
              setTabbyRejectionMessage(res.message);
          })
          .catch(() => setTabbyEligible(true))
          .finally(() => setTabbyEligibilityLoading(false));
      }
    } catch (error: any) {
      console.error("Error applying voucher:", error);
      toast.error(error.message || "فشل في تطبيق كود الخصم", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setIsApplyingVoucher(false);
    }
  };

  const handleRemoveVoucher = () => {
    // Remove voucher client-side only
    removeVoucherContext();
    setAppliedVoucher(null);
    toast.success("تم إزالة كود الخصم", {
      position: "top-right",
      autoClose: 2000,
    });
  };

  // Initialize Moyasar form when config is ready and form container is shown.
  // Inject CSS + JS from jsDelivr (moyasar-payment-form) when needed.
  const MOYASAR_CSS_URL =
    "https://cdn.jsdelivr.net/npm/moyasar-payment-form@2.2.5/dist/moyasar.css";
  const MOYASAR_SCRIPT_URL =
    "https://cdn.jsdelivr.net/npm/moyasar-payment-form@2.2.5/dist/moyasar.umd.min.js";

  useEffect(() => {
    if (
      !showMoyasarForm ||
      !moyasarConfig ||
      typeof window === "undefined" ||
      moyasarInitRef.current
    )
      return;

    const metadata =
      moyasarConfig.metadata ||
      (moyasarConfig.orderId ? { order_id: moyasarConfig.orderId } : {});

    const runInit = (): boolean => {
      if (moyasarInitRef.current) return true;
      const M = window.Moyasar;
      const el = document.querySelector(".mysr-form");
      if (!M || !el) return false;
      try {
        M.init({
          element: ".mysr-form",
          amount: moyasarConfig.amount,
          currency: moyasarConfig.currency,
          description: moyasarConfig.description,
          publishable_api_key: moyasarConfig.publishableKey,
          callback_url: moyasarConfig.callbackUrl,
          metadata,
          supported_networks: ["visa", "mastercard", "mada", "amex"],
          methods: ["creditcard", "applepay"],
          language: "ar",
          apple_pay: {
            country: "SA",
            label: brand.nameEn,
            validate_merchant_url:
              "https://api.moyasar.com/v1/applepay/initiate",
          },
          on_completed: async function (_payment: unknown) {
            // Moyasar redirects to callback_url; backend verifies and redirects to /payment/success or /payment/failed
          },
        });
        moyasarInitRef.current = true;
        return true;
      } catch (err) {
        console.error("Moyasar init error:", err);
        toast.error("Payment form failed to load. Refresh and try again.", {
          position: "top-right",
          autoClose: 3000,
        });
        return true;
      }
    };

    if (runInit()) return;

    // Inject Moyasar CSS if not already in the page
    if (!document.querySelector('link[href*="moyasar-payment-form"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = MOYASAR_CSS_URL;
      document.head.appendChild(link);
    }

    // Inject Moyasar script if not already in the page
    if (!document.querySelector('script[src*="moyasar"]')) {
      const script = document.createElement("script");
      script.src = MOYASAR_SCRIPT_URL;
      script.async = true;
      script.onload = () => runInit();
      script.onerror = () => {
        toast.error(
          "Could not load payment script. Check your connection and try again.",
          {
            position: "top-right",
            autoClose: 3000,
          },
        );
      };
      document.head.appendChild(script);
    }

    // Poll for window.Moyasar (script may still be loading)
    let attempts = 0;
    const maxAttempts = 20;
    const id = setInterval(() => {
      attempts++;
      if (runInit()) {
        clearInterval(id);
        return;
      }
      if (attempts >= maxAttempts) {
        clearInterval(id);
        toast.error("Payment form did not load. Refresh and try again.", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    }, 250);

    return () => clearInterval(id);
  }, [showMoyasarForm, moyasarConfig]);

  // Inject CSS for Moyasar form inputs to be LTR
  useEffect(() => {
    if (!showMoyasarForm) return;

    const styleId = "moyasar-ltr-styles";
    if (document.getElementById(styleId)) return;

    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = `
      /* Make Moyasar form inputs LTR for card number, CVC, and date */
      .mysr-form input[type="text"],
      .mysr-form input[type="tel"],
      .mysr-form input[type="number"] {
        direction: ltr !important;
        text-align: left !important;
      }
      
      /* Ensure card number input has proper padding to avoid logo overlap */
      .mysr-form .mysr-card-number input,
      .mysr-form input[name="number"],
      .mysr-form input[placeholder*="Card"],
      .mysr-form input[placeholder*="card"],
      .mysr-form input[placeholder*="رقم البطاقة"] {
        direction: ltr !important;
        text-align: left !important;
        padding-left: 12px !important;
        padding-right: 50px !important;
      }
      
      /* CVC input LTR */
      .mysr-form .mysr-cvc input,
      .mysr-form input[name="cvc"],
      .mysr-form input[placeholder*="CVC"],
      .mysr-form input[placeholder*="CVV"],
      .mysr-form input[placeholder*="cvc"] {
        direction: ltr !important;
        text-align: left !important;
        padding-left: 12px !important;
      }
      
      /* Date input LTR */
      .mysr-form .mysr-expiry input,
      .mysr-form input[name="month"],
      .mysr-form input[name="year"],
      .mysr-form input[placeholder*="MM"],
      .mysr-form input[placeholder*="YY"],
      .mysr-form input[placeholder*="mm"],
      .mysr-form input[placeholder*="yy"] {
        direction: ltr !important;
        text-align: left !important;
        padding-left: 12px !important;
      }
      
      /* Name input can stay RTL */
      .mysr-form .mysr-name input,
      .mysr-form input[name="name"] {
        direction: rtl !important;
        text-align: right !important;
      }

      /* Dark mode: Moyasar fields are typically light — force readable typed text */
      .dark .mysr-form input[type="text"],
      .dark .mysr-form input[type="tel"],
      .dark .mysr-form input[type="number"] {
        color: #000000 !important;
        caret-color: #000000;
      }
      .dark .mysr-form input::placeholder {
        color: #6b7280;
        opacity: 1;
      }
    `;
    document.head.appendChild(style);

    return () => {
      const existingStyle = document.getElementById(styleId);
      if (existingStyle) {
        existingStyle.remove();
      }
    };
  }, [showMoyasarForm]);

  const handleCheckout = async () => {
    try {
      setIsProcessing(true);
      const response = (await checkoutCart(
        appliedVoucher?.code || voucherCode.trim() || undefined,
      )) as unknown as MoyasarCheckoutConfig & { url?: string };

      // Moyasar flow: no url/transactionUrl; backend returns form config
      if (
        !response.publishableKey ||
        !response.callbackUrl ||
        response.amount == null ||
        !response.currency ||
        !response.description
      ) {
        throw new Error(
          "استجابة الدفع غير مكتملة. تأكد من أن الخادم يدعم Moyasar.",
        );
      }

      toast.success("تم إنشاء الطلب. أكمل الدفع أدناه.", {
        position: "top-right",
        autoClose: 2000,
      });

      setMoyasarConfig({
        publishableKey: response.publishableKey,
        callbackUrl: response.callbackUrl,
        amount: response.amount,
        currency: response.currency,
        description: response.description,
        orderId: response.orderId,
        metadata: response.metadata,
      });
      setShowMoyasarForm(true);
    } catch (error: unknown) {
      const msg =
        error instanceof Error ? error.message : "حدث خطأ أثناء معالجة الطلب";
      console.error("Checkout error:", error);
      toast.error(msg, {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCancelMoyasarForm = () => {
    setShowMoyasarForm(false);
    setMoyasarConfig(null);
    moyasarInitRef.current = false;
  };

  const handleTabbyCheckout = async () => {
    if (!cart || cart.items.length === 0) return;
    try {
      setIsTabbyProcessing(true);
      // Use cart.voucher.code so Tabby gets the discounted price (cart.voucher is set by backend when voucher was applied)
      const voucherToSend =
        cart?.voucher?.code ||
        appliedVoucher?.code ||
        voucherCode.trim() ||
        undefined;
      const response =
        cart.items.length === 1
          ? await tabbyCheckout(cart.items[0].courseId, voucherToSend)
          : await tabbyCheckoutCart(voucherToSend);
      if (response.checkout_url && response.status === "created") {
        window.location.href = response.checkout_url;
        return;
      }
      if (response.status === "rejected") {
        const reason = (response as { message?: string }).message;
        console.log(reason);
        toast.error(reason || "", { position: "top-right", autoClose: 5000 });
      } else {
        toast.error(
          (response as { message?: string }).message ||
            "تعذر إنشاء جلسة الدفع. حاول مرة أخرى.",
          { position: "top-right", autoClose: 5000 },
        );
      }
    } catch (error: unknown) {
      const err = error as {
        message?: string;
        data?: { message?: string; detail?: string | string[] };
      };
      const msg =
        err?.data?.message ||
        (Array.isArray(err?.data?.detail)
          ? err.data.detail.join(", ")
          : err?.data?.detail) ||
        err?.message ||
        "حدث خطأ أثناء إنشاء جلسة تابي";
      console.error("Tabby checkout error:", error);
      toast.error(msg, { position: "top-right", autoClose: 5000 });
    } finally {
      setIsTabbyProcessing(false);
    }
  };

  const handleTamaraCheckout = async () => {
    if (!cart || cart.items.length === 0) return;
    try {
      setIsTamaraProcessing(true);
      const voucherToSend =
        cart?.voucher?.code ||
        appliedVoucher?.code ||
        voucherCode.trim() ||
        undefined;
      const response =
        cart.items.length === 1
          ? await tamaraCheckout(cart.items[0].courseId, voucherToSend)
          : await tamaraCheckoutCart(voucherToSend);
      if (response.checkout_url) {
        window.location.href = response.checkout_url;
        return;
      }
      toast.error("تعذر إنشاء جلسة الدفع عبر تمارا. حاول مرة أخرى.", {
        position: "top-right",
        autoClose: 5000,
      });
    } catch (error: unknown) {
      const err = error as {
        message?: string;
        data?: { message?: string; detail?: string | string[] };
      };
      const msg =
        err?.data?.message ||
        (Array.isArray(err?.data?.detail)
          ? err.data.detail.join(", ")
          : err?.data?.detail) ||
        err?.message ||
        "حدث خطأ أثناء إنشاء جلسة تمارا";
      console.error("Tamara checkout error:", error);
      toast.error(msg, { position: "top-right", autoClose: 5000 });
    } finally {
      setIsTamaraProcessing(false);
    }
  };

  if (loading && !cart) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-background dark:text-foreground" dir="rtl">
        <Navbar />
        <div className="pt-[var(--header-offset-20)] flex items-center justify-center min-h-[60vh]">
          <div className="w-12 h-12 border-4 border-[#873b6f] border-t-transparent rounded-full animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-background dark:text-foreground" dir="rtl">
        <Navbar />
        <div className="pt-[var(--header-offset-20)] flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-600 mb-2">
              سلة التسوق فارغة
            </h2>
            <p
              className="text-gray-500 mb-6 font-medium"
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
              أضف بعض الدورات لتبدأ رحلة التعلم
            </p>
            <Button
              onClick={() => router.push("/all-courses")}
              className="bg-[#873b6f] hover:bg-[#6d2f5a] text-white"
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
    <div className="min-h-screen bg-gray-50 dark:bg-background dark:text-foreground" dir="rtl">
      <Navbar />
      <div className="pt-[var(--header-offset-28)] pb-8">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 dark:text-white">
              سلة التسوق
            </h1>
            <p
              className="text-gray-600 font-medium dark:text-white"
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
              راجع دوراتك المختارة واكمل عملية الشراء
            </p>
          </div>

          <div className="min-w-60 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Cart Items - Left Side */}
            <div className="lg:col-span-7">
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5 text-[#873b6f]" />
                    دوراتك المختارة ({cart.summary.totalItems})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cart.items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-4 p-4 bg-gray-50 rounded-lg dark:bg-zinc-900"
                    >
                      {/* Course Image */}
                      <div className="relative w-24 h-24 flex-shrink-0">
                        <Image
                          src={item.course.thumbnail || "/placeholder.svg"}
                          alt={item.course.title}
                          fill
                          className="object-contain rounded-lg bg-gray-100 dark:bg-zinc-800"
                        />
                      </div>

                      {/* Course Details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-lg mb-1 line-clamp-2 dark:text-zinc-100">
                          {item.course.title}
                        </h3>
                        <p
                          className="text-sm text-gray-600 mb-2 font-medium dark:text-zinc-400"
                          style={{
                            fontFamily:
                              "Makdessi, Arial, Helvetica, sans-serif",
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
                          {item.course.teacher?.firstName}{" "}
                          {item.course.teacher?.lastName}
                        </p>

                        {/* Price */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              <span className="font-bold text-[#873b6f] text-lg">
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
                            {Number(item.course.discountPercentage) > 0 && (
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
                        className="w-8 h-8 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/50"
                        onClick={() => removeFromCart(item.courseId)}
                        disabled={loading}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="flex flex-col gap-8 lg:col-span-5">
            {/* Order Summary */}
            <Card className="dark:border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#873b6f]" />
                  ملخص الطلب
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span
                      className="text-gray-600 font-medium dark:text-white"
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
                      المجموع الفرعي:
                    </span>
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
                      <span
                        className="text-gray-600 flex items-center gap-1 font-medium"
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
                        الخصم
                        {appliedVoucher && (
                          <Badge className="bg-green-100 text-green-700 text-xs px-2 py-0">
                            {appliedVoucher.code}
                          </Badge>
                        )}
                        :
                      </span>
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
                      <span className="text-[#873b6f]">
                        {formatMoney(
                          cart.summary.subtotal - cart.summary.discount,
                        )}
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
                <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg dark:bg-green-950/40">
                  <Shield className="w-5 h-5 text-green-600" />
                  <span
                    className="text-sm text-green-700 font-medium dark:text-green-300"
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
                    معاملة آمنة ومحمية
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Checkout Summary */}
            <Card className="sticky top-8 dark:border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 dark:text-zinc-50">
                  <Lock className="w-5 h-5 text-[#873b6f]" />
                  اتمام الطلب
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Order Summary */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-zinc-300">
                      عدد الدورات:
                    </span>
                    <span className="font-semibold dark:text-zinc-50">
                      {cart.summary.totalItems}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span
                      className="text-gray-600 font-medium dark:text-white"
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
                      المجموع الفرعي:
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="font-semibold dark:text-zinc-50">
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
                      <span
                        className="text-gray-600 flex items-center gap-1 font-medium dark:text-zinc-300"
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
                        الخصم
                        {appliedVoucher && (
                          <Badge className="bg-green-100 text-green-700 text-xs px-2 py-0 dark:bg-green-900/50 dark:text-green-200">
                            {appliedVoucher.code}
                          </Badge>
                        )}
                        :
                      </span>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold text-green-600 dark:text-green-400">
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
                    <span className="dark:text-zinc-50">المجموع الكلي:</span>
                    <div className="flex items-center gap-1">
                      <span className="text-[#873b6f] dark:text-[#e891a8]">
                        {formatMoney(
                          cart.summary.subtotal - cart.summary.discount,
                        )}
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

                  {/* BNPL widgets (under total) */}
                  {cart.summary.subtotal - cart.summary.discount > 0 && (
                    <div className="pt-2 space-y-2">
                      {/* TabbyPromo - Cart snippet */}
                      {process.env.NEXT_PUBLIC_TABBY_PUBLIC_KEY &&
                        process.env.NEXT_PUBLIC_TABBY_MERCHANT_CODE && (
                          <TabbyPromo
                            price={
                              cart.summary.subtotal - cart.summary.discount
                            }
                            currency="SAR"
                            lang="ar"
                            source="cart"
                            className="w-full"
                            publicKey={process.env.NEXT_PUBLIC_TABBY_PUBLIC_KEY}
                            merchantCode={
                              process.env.NEXT_PUBLIC_TABBY_MERCHANT_CODE
                            }
                          />
                        )}

                      {/* TamaraWidget - Cart widget */}
                      {process.env.NEXT_PUBLIC_TAMARA_PUBLIC_KEY && (
                        <TamaraWidget
                          price={cart.summary.subtotal - cart.summary.discount}
                          currency="SAR"
                          lang="ar"
                          className="w-full"
                          publicKey={process.env.NEXT_PUBLIC_TAMARA_PUBLIC_KEY}
                        />
                      )}
                    </div>
                  )}
                </div>

                {/* Discount Voucher Code */}
                <div className="space-y-2">
                  <label
                    className="text-sm font-medium text-gray-700 flex items-center gap-2 dark:text-zinc-200"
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
                    <Ticket className="w-4 h-4 text-[#873b6f]" />
                    كود الخصم
                  </label>
                  {appliedVoucher ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg dark:bg-green-950/40 dark:border-green-800">
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                          <div>
                            <div className="text-sm font-semibold text-green-900 dark:text-green-100">
                              {appliedVoucher.code}
                            </div>
                            <div className="text-xs text-green-700 dark:text-green-300">
                              خصم: {formatMoney(appliedVoucher.discountAmount)}{" "}
                              ر.س
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={handleRemoveVoucher}
                          disabled={isApplyingVoucher}
                          className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/50"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Input
                        type="text"
                        value={voucherCode}
                        onChange={(e) =>
                          setVoucherCode(e.target.value.toUpperCase())
                        }
                        onKeyPress={(e) => {
                          if (e.key === "Enter") {
                            handleApplyVoucher();
                          }
                        }}
                        placeholder="أدخل كود الخصم"
                        className="h-12 border-gray-200 focus:border-[#873b6f] focus:ring-[#873b6f]/20 text-right font-mono dark:border-zinc-600"
                        disabled={isApplyingVoucher}
                      />
                      <Button
                        onClick={handleApplyVoucher}
                        disabled={isApplyingVoucher || !voucherCode.trim()}
                        className="bg-[#873b6f] hover:bg-[#6d2f5a] text-white px-4"
                      >
                        {isApplyingVoucher ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          "تطبيق"
                        )}
                      </Button>
                    </div>
                  )}
                </div>

                {/* Checkout: Moyasar form or payment options */}
                {showMoyasarForm ? (
                  <div className="space-y-3">
                    <div className="mysr-form" />
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={handleCancelMoyasarForm}
                      className="w-full text-gray-600 hover:text-gray-800 dark:text-zinc-300 dark:hover:text-zinc-100"
                    >
                      رجوع وتعديل الطلب
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Payment method selector */}
                    <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-4">
                      <button
                        type="button"
                        onClick={() => {
                          setPaymentMethod("moyasar");
                          setMoyasarOption("apple");
                        }}
                        className={`min-w-0 w-full overflow-hidden rounded-xl border px-2.5 py-2.5 text-right transition sm:px-3 sm:py-3 ${
                          paymentMethod === "moyasar" && moyasarOption === "apple"
                            ? "border-black bg-black shadow-md ring-2 ring-black/20 dark:ring-white/25"
                            : "border-gray-200 bg-white hover:bg-gray-50 dark:border-zinc-600 dark:bg-zinc-900 dark:hover:bg-zinc-800"
                        }`}
                      >
                        <div className="flex min-w-0 items-center justify-center rounded-md bg-black px-1.5 py-2 text-white">
                          <ApplePayMark className="max-w-full scale-[0.88] text-xs sm:scale-100 sm:text-sm" />
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod("tabby")}
                        className={`min-w-0 w-full overflow-hidden rounded-xl border px-2.5 py-2.5 text-right transition sm:px-3 sm:py-3 ${
                          paymentMethod === "tabby"
                            ? "border-[#00D9B7] bg-[#00D9B7]/5 shadow-sm dark:border-[#00f5d4] dark:bg-[#00D9B7]/20 dark:ring-2 dark:ring-[#00D9B7]/35"
                            : "border-gray-200 bg-white hover:bg-gray-50 dark:border-zinc-600 dark:bg-zinc-900 dark:hover:bg-zinc-800"
                        }`}
                      >
                        <div className="flex min-w-0 items-center justify-center">
                          <img
                            src="/tabby.png"
                            alt="Tabby"
                            className="h-10 w-full object-contain"
                          />
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod("tamara")}
                        className={`min-w-0 w-full overflow-hidden rounded-xl border px-2.5 py-2.5 text-right transition sm:px-3 sm:py-3 ${
                          paymentMethod === "tamara"
                            ? "border-[#FF7B7B] bg-[#FF7B7B]/5 shadow-sm dark:border-[#ff9a9a] dark:bg-[#FF7B7B]/20 dark:ring-2 dark:ring-[#FF7B7B]/35"
                            : "border-gray-200 bg-white hover:bg-gray-50 dark:border-zinc-600 dark:bg-zinc-900 dark:hover:bg-zinc-800"
                        }`}
                      >
                        <div className="flex min-w-0 items-center justify-center">
                          <img
                            src="/tamara english.jpeg"
                            alt="Tamara"
                            className="h-10 w-full object-contain"
                          />
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setPaymentMethod("moyasar");
                          setMoyasarOption("card");
                        }}
                        className={`min-w-0 w-full overflow-hidden rounded-xl border px-2.5 py-2.5 text-right transition sm:px-3 sm:py-3 ${
                          paymentMethod === "moyasar" && moyasarOption === "card"
                            ? "border-black bg-black/5 shadow-md ring-2 ring-black/20 dark:ring-white/25 dark:border-zinc-400 dark:bg-zinc-800/50"
                            : "border-gray-200 bg-white hover:bg-gray-50 dark:border-zinc-600 dark:bg-zinc-900 dark:hover:bg-zinc-800"
                        }`}
                      >
                        <div className="flex min-w-0 items-center justify-center gap-1">
                          <img
                            src="/f2.png"
                            alt="Visa"
                            className="h-3 w-auto object-contain sm:h-3.5"
                          />
                          <img
                            src="/f6.png"
                            alt="Mastercard"
                            className="h-3 w-auto object-contain sm:h-3.5"
                          />
                          <img
                            src="/mada.png"
                            alt="Mada"
                            className="h-3 w-auto object-contain sm:h-3.5"
                          />
                        </div>
                      </button>
                    </div>

                    {/* Selected method details */}
                    {paymentMethod === "moyasar" ? (
                      <div className="space-y-2">
                        {moyasarOption === "apple" ? (
                          <Button
                            onClick={handleCheckout}
                            disabled={isProcessing || loading}
                            className="w-full rounded-lg border-0 bg-black py-3 text-lg font-semibold text-white hover:bg-black/90 focus-visible:ring-white/40"
                          >
                            {isProcessing ? (
                              <>
                                <div className="h-5 w-5 shrink-0 rounded-full border-2 border-white border-t-transparent animate-spin" />
                                جاري المعالجة...
                              </>
                            ) : (
                              <span className="inline-flex items-center gap-2 text-white">
                                <ApplePayMark
                                  compactIcon
                                  className="text-[1.125rem] sm:text-[1.2rem]"
                                />
                              </span>
                            )}
                          </Button>
                        ) : (
                          <Button
                            onClick={handleCheckout}
                            disabled={isProcessing || loading}
                            variant="outline"
                            className="w-full rounded-lg py-3 text-sm font-semibold border-gray-300 hover:bg-gray-50 dark:border-zinc-600 dark:text-zinc-100 dark:hover:bg-zinc-800"
                          >
                            {isProcessing ? (
                              <>
                                <div className="h-5 w-5 shrink-0 rounded-full border-2 border-current border-t-transparent animate-spin" />
                                جاري المعالجة...
                              </>
                            ) : (
                              <span className="inline-flex items-center gap-2">
                                <span>الدفع بالبطاقة</span>
                                <span className="inline-flex items-center gap-0.5">
                                  <img
                                    src="/f2.png"
                                    alt="Visa"
                                    className="h-3 w-auto object-contain sm:h-3.5"
                                  />
                                  <img
                                    src="/f6.png"
                                    alt="Mastercard"
                                    className="h-3 w-auto object-contain sm:h-3.5"
                                  />
                                  <img
                                    src="/mada.png"
                                    alt="Mada"
                                    className="h-3 w-auto object-contain sm:h-3.5"
                                  />
                                </span>
                              </span>
                            )}
                          </Button>
                        )}
                      </div>
                    ) : paymentMethod === "tabby" ? (
                      <Card className="border-[#00D9B7]/40 bg-[#00D9B7]/5 dark:border-[#00D9B7]/50 dark:bg-[#00D9B7]/10">
                        <CardHeader className="pb-2 pt-4 px-4">
                          <CardTitle className="text-base flex items-center justify-between gap-2 text-gray-800 dark:text-zinc-100">
                            <span className="min-w-0 font-semibold">
                              ادفع لاحقًا
                            </span>
                            <img
                              src="/tabby.png"
                              alt="Tabby"
                              className="h-11 w-full max-w-[9rem] shrink-0 object-contain"
                            />
                          </CardTitle>
                          <p className="text-xs text-gray-600 mt-0.5 dark:text-zinc-400">
                            استخدم أي بطاقة
                          </p>
                        </CardHeader>
                        <CardContent className="px-4 pb-4 pt-0 space-y-2">
                          {tabbyEligibilityLoading ? (
                            <div className="flex items-center justify-center gap-2 py-3 text-sm text-gray-500 dark:text-zinc-400">
                              <Loader2 className="w-4 h-4 animate-spin" />
                              جاري التحقق من الأهلية...
                            </div>
                          ) : tabbyEligible === false &&
                            tabbyRejectionMessage ? (
                            <p className="text-xs text-amber-700 bg-amber-50 rounded-lg p-2.5 text-center dark:text-amber-100 dark:bg-amber-950/60 dark:border dark:border-amber-800/80">
                              {tabbyRejectionMessage}
                            </p>
                          ) : (
                            <>
                              <Button
                                type="button"
                                variant="outline"
                                onClick={handleTabbyCheckout}
                                disabled={isTabbyProcessing || isProcessing}
                                className="w-full border-[#00D9B7] text-[#00D9B7] hover:bg-[#00D9B7]/15 font-medium py-3 dark:border-[#00f5d4] dark:text-[#5eead4] dark:hover:bg-[#00D9B7]/20"
                              >
                                {isTabbyProcessing ? (
                                  <>
                                    <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                                    جاري التوجيه...
                                  </>
                                ) : (
                                  <>
                                    <img
                                      src="/tabby.png"
                                      alt="Tabby"
                                      className="ml-2 h-9 w-full max-w-[7.5rem] shrink-0 object-contain"
                                    />
                                    متابعة الدفع
                                  </>
                                )}
                              </Button>
                              {process.env.NEXT_PUBLIC_TABBY_PUBLIC_KEY &&
                                process.env.NEXT_PUBLIC_TABBY_MERCHANT_CODE && (
                                  <TabbyCard
                                    price={
                                      cart.summary.subtotal -
                                      cart.summary.discount
                                    }
                                    currency="SAR"
                                    lang="ar"
                                    className="mt-2"
                                    publicKey={
                                      process.env.NEXT_PUBLIC_TABBY_PUBLIC_KEY
                                    }
                                    merchantCode={
                                      process.env
                                        .NEXT_PUBLIC_TABBY_MERCHANT_CODE
                                    }
                                  />
                                )}
                            </>
                          )}
                        </CardContent>
                      </Card>
                    ) : (
                      <Card className="border-[#FF7B7B]/40 bg-[#FF7B7B]/5 dark:border-[#FF7B7B]/50 dark:bg-[#FF7B7B]/10">
                        <CardHeader className="pb-2 pt-4 px-4">
                          <CardTitle className="text-base flex items-center justify-between gap-2 text-gray-800 dark:text-zinc-100">
                            <span className="min-w-0 font-semibold">
                              ادفع على أقساط
                            </span>
                            <img
                              src="/tamara english.jpeg"
                              alt="Tamara"
                              className="h-10 w-full max-w-[9rem] shrink-0 object-contain"
                            />
                          </CardTitle>
                          <p className="text-xs text-gray-600 mt-0.5 dark:text-zinc-400">
                            قسّم مبلغك على 3 دفعات بدون فوائد
                          </p>
                        </CardHeader>
                        <CardContent className="px-4 pb-4 pt-0 space-y-2">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={handleTamaraCheckout}
                            disabled={
                              isTamaraProcessing ||
                              isProcessing ||
                              isTabbyProcessing
                            }
                            className="w-full border-[#FF7B7B] text-[#FF7B7B] hover:bg-[#FF7B7B]/15 font-medium py-3 dark:border-[#ff9a9a] dark:text-[#fecaca] dark:hover:bg-[#FF7B7B]/20"
                          >
                            {isTamaraProcessing ? (
                              <>
                                <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                                جاري التوجيه...
                              </>
                            ) : (
                              <>
                                <img
                                  src="/tamara english.jpeg"
                                  alt="Tamara"
                                  className="ml-2 h-8 w-full max-w-[7.5rem] shrink-0 object-contain"
                                />
                                متابعة الدفع
                              </>
                            )}
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                )}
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
