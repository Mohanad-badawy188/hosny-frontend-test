"use client";

import { useEffect, useState } from "react";
import { Star, Clock, ShoppingCart, Gift, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Category } from "@/types/course";
import Image from "next/image";
import { formatMoney } from "../helpers/formatMoney";
import { useRouter } from "next/navigation";
import { handleDualCourseBundle } from "@/server-actions/payment";
import { toast } from "react-toastify";
import { getUser, User } from "@/server-actions/auth";

interface BundleCardProps {
  categories: Category[];
  viewMode: "grid" | "list";
}

export default function BundleCard({ categories, viewMode }: BundleCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUser();
      if (user) setUser(user);
    };
    fetchUser();
  }, []);
  const handlePurchase = async () => {
    try {
      if (!user) {
        toast.error("يجب تسجيل الدخول أولاً لشراء هذه الحزمة", {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
        router.push("/login");
        return;
      }
      setIsLoading(true);

      const response = await handleDualCourseBundle(
        "72bd8b81-b342-4704-9172-48192a3c1d2a",
        "686aac1b-6fb4-4966-a2e3-c0adf928e40a"
      );
      console.log(response);

      // Show success toast
      toast.success("تم إنشاء طلب الشراء بنجاح! جاري التوجه لصفحة الدفع...", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });

      // Navigate to the payment URL
      if (response.transactionUrl) {
        setTimeout(() => {
          window.location.href = response.transactionUrl;
        }, 1500);
      } else {
        throw new Error("No transaction URL received");
      }
    } catch (error: any) {
      console.error("Error purchasing bundle:", error);

      // Check if it's an authentication error
      if (error.message && error.message.includes("يجب تسجيل الدخول")) {
        toast.error("يجب تسجيل الدخول أولاً لشراء هذه الحزمة", {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
        // Redirect to login page - use both methods for better compatibility
        setTimeout(() => {
          try {
            router.push("/login");
          } catch (routerError) {
            // Fallback to window.location for production
            window.location.href = "/login";
          }
        }, 1000);
      } else {
        toast.error("حدث خطأ في عملية الشراء. يرجى المحاولة مرة أخرى.", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Bundle data
  const bundleData = {
    id: "bundle-math-physics",
    title: "مبادئ الرياضيات",
    subtitle: "فيزياء عامة-PHY101",
    teacher: "م.حسني حسام",
    price: 398,
    originalPrice: 660,
    rating: 4.8,
    ratingCount: 1247,
    duration: 45, // hours
    level: "مبتدئ",
    thumbnail: "/placeholder.svg",
    categories: ["الرياضيات", "الفيزياء"],
    discountPercentage: 40,
    courses: ["مبادئ الرياضيات", "فيزياء عامة-PHY101"],
  };

  // Find matching categories or create fallback ones
  const bundleCategories =
    categories.filter((cat) => bundleData.categories.includes(cat.name))
      .length > 0
      ? categories.filter((cat) => bundleData.categories.includes(cat.name))
      : bundleData.categories.map((catName, index) => ({
          id: `bundle-cat-${index}`,
          name: catName,
          description: "",
          image: "",
          createdAt: "",
          updatedAt: "",
        }));

  return (
    <Card
      className={`group cursor-pointer border-2 border-[#c44c6b]/30 bg-gradient-to-br from-[#c44c6b]/5 via-[#ad445f]/5 to-[#c44c6b]/10 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#c44c6b]/25 opacity-100 translate-y-0 relative ${
        viewMode === "list" ? "flex" : ""
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handlePurchase}
    >
      {/* Special Bundle Badge */}
      <div className="absolute top-4 right-4 z-10">
        <Badge className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white font-bold px-3 py-1 shadow-lg animate-pulse">
          <Gift className="w-3 h-3 mr-1" />
          حزمة خاصة
        </Badge>
      </div>

      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#c44c6b]/20 via-[#ad445f]/20 to-[#c44c6b]/20 animate-pulse"></div>
        <div className="absolute top-4 left-4 w-20 h-20 bg-gradient-to-r from-[#c44c6b]/30 to-[#ad445f]/30 rounded-full blur-xl animate-bounce"></div>
        <div className="absolute bottom-4 right-4 w-16 h-16 bg-gradient-to-r from-[#ad445f]/30 to-[#c44c6b]/30 rounded-full blur-lg animate-pulse"></div>
      </div>

      <div
        className={`relative overflow-hidden ${
          viewMode === "list" ? "w-80 flex-shrink-0" : ""
        }`}
      >
        {/* Bundle Image with Special Effects */}
        <div
          className={`bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden ${
            viewMode === "list" ? "h-full" : "h-40 sm:h-48 lg:h-56"
          }`}
        >
          <Image
            height={300}
            width={300}
            src={bundleData.thumbnail}
            alt={bundleData.title}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
          />

          {/* Special Overlay with Math/Physics Icons */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Math/Physics Icons Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="flex space-x-4 space-x-reverse">
              <div
                onClick={() =>
                  router.push("/course/72bd8b81-b342-4704-9172-48192a3c1d2a")
                }
                className="w-12 h-12 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full flex items-center justify-center backdrop-blur-sm hover:scale-110 transition-transform duration-300 shadow-2xl"
              >
                <span className="text-white font-bold text-lg">∑</span>
              </div>
              <div
                onClick={() =>
                  router.push("/course/686aac1b-6fb4-4966-a2e3-c0adf928e40a")
                }
                className="w-12 h-12 bg-gradient-to-r from-[#ad445f] to-[#c44c6b] rounded-full flex items-center justify-center backdrop-blur-sm hover:scale-110 transition-transform duration-300 shadow-2xl"
              >
                <span className="text-white font-bold text-lg">⚡</span>
              </div>
            </div>
          </div>

          {/* Level Badge with Special Styling */}
          <div className="absolute top-4 left-4">
            <Badge className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white backdrop-blur-sm border border-[#c44c6b]/30 shadow-lg">
              <Zap className="w-3 h-3 mr-1" />
              {bundleData.level}
            </Badge>
          </div>

          {/* Discount Badge */}
          <div className="absolute bottom-4 left-4">
            <Badge className="bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold shadow-lg animate-pulse">
              خصم {bundleData.discountPercentage}%
            </Badge>
          </div>
        </div>
      </div>

      <CardContent
        className={`p-4 sm:p-6 lg:p-8 relative z-10 ${
          viewMode === "list" ? "flex-1" : ""
        }`}
      >
        {/* Categories with Special Styling */}
        <div className="flex flex-wrap gap-2 mb-4">
          {bundleCategories.slice(0, 2).map((category) => (
            <Badge
              key={category.id}
              variant="secondary"
              className="bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 text-[#c44c6b] border border-[#c44c6b]/20 hover:from-[#c44c6b]/20 hover:to-[#ad445f]/20 transition-all duration-200 text-xs font-bold px-3 py-1 shadow-sm"
            >
              {category.name}
            </Badge>
          ))}
        </div>

        {/* Course Names */}
        <div className="mb-3">
          <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-1 group-hover:text-[#c44c6b] transition-colors duration-300">
            {bundleData.courses[0]}
          </h3>
          <h4 className="text-sm sm:text-base font-semibold text-[#c44c6b] mb-2">
            + {bundleData.courses[1]}
          </h4>
        </div>

        {/* Instructor with Special Styling */}
        <div className="flex items-center space-x-2 space-x-reverse mb-4">
          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xs sm:text-sm">ح</span>
          </div>
          <span className="text-xs sm:text-sm text-gray-700 font-bold">
            {bundleData.teacher}
          </span>
        </div>

        {/* Stats with Enhanced Styling */}

        {/* Price with Special Styling */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center space-x-2 sm:space-x-3 space-x-reverse">
            <div className="flex items-center gap-1">
              <span className="text-2xl sm:text-3xl font-black text-gray-800 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent">
                {formatMoney(bundleData.price)}
              </span>
              <img src="/SAR.svg" alt="SAR" className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div className="flex items-center gap-1">
              <span className="text-sm sm:text-lg text-gray-500 line-through font-medium">
                {formatMoney(bundleData.originalPrice)}
              </span>
              <img src="/SAR.svg" alt="SAR" className="w-4 h-4 sm:w-5 sm:h-5 opacity-50" />
            </div>
          </div>
          <Badge className="bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold text-xs sm:text-sm px-2 sm:px-3 py-1 shadow-lg whitespace-nowrap">
            وفر {bundleData.discountPercentage}%
          </Badge>
        </div>

        {/* Special Bundle Features */}
        <div className="mb-4 sm:mb-6 p-2 sm:p-3 bg-gradient-to-r from-[#c44c6b]/5 to-[#ad445f]/5 rounded-lg border border-[#c44c6b]/20">
          <div className="flex items-center space-x-2 space-x-reverse text-xs sm:text-sm text-[#c44c6b] font-medium">
            <Gift className="w-3 h-3 sm:w-4 sm:h-4" />
            <span>
              حزمة شاملة - {bundleData.courses[0]} + {bundleData.courses[1]}
            </span>
          </div>
        </div>

        {/* Buy Button - No View Details */}
        <div
          className={`transform transition-all duration-300 ${
            isHovered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handlePurchase();
            }}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white font-bold py-2 sm:py-3 shadow-lg hover:shadow-[#c44c6b]/25 transition-all duration-300 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                جاري المعالجة...
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4 mr-2" />
                اشتر الآن
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
