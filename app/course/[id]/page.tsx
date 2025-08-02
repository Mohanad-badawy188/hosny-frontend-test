"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  CourseOverview,
  CourseTabs,
  CoursePreviewCard,
  CourseHeader,
  RelatedCourses,
} from "@/components/course";
import { getCourse, enrollInCourse } from "@/server-actions/course";
import { Course } from "@/types/course";
import { toast } from "sonner";

interface CourseModule {
  id: number;
  title: string;
  lessons: number;
  duration: string;
  description: string;
  isPreview: boolean;
}

interface Review {
  id: number;
  user: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
}

interface RelatedCourse {
  id: number;
  title: string;
  instructor: string;
  rating: number;
  price: number;
  image: string;
}

export default function CourseOverviewPage() {
  const router = useRouter();
  const params = useParams();
  const courseId = params.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock data for modules and reviews (in real app, these would come from API)
  const modules: CourseModule[] = [
    {
      id: 1,
      title: "مقدمة في البرمجة المتقدمة",
      lessons: 8,
      duration: "2.5 ساعة",
      description: "نظرة شاملة على مفاهيم البرمجة المتقدمة والأدوات الحديثة",
      isPreview: true,
    },
    {
      id: 2,
      title: "هندسة البرمجيات وأنماط التصميم",
      lessons: 12,
      duration: "3.2 ساعة",
      description:
        "تعلم أنماط التصميم الأساسية وكيفية تطبيقها في المشاريع الحقيقية",
      isPreview: false,
    },
    {
      id: 3,
      title: "قواعد البيانات المتقدمة",
      lessons: 10,
      duration: "2.8 ساعة",
      description: "العمل مع قواعد البيانات المعقدة والاستعلامات المتقدمة",
      isPreview: false,
    },
    {
      id: 4,
      title: "تطوير واجهات برمجة التطبيقات",
      lessons: 9,
      duration: "2.1 ساعة",
      description: "بناء وتصميم APIs قوية وقابلة للتوسع",
      isPreview: true,
    },
    {
      id: 5,
      title: "الأمان السيبراني في التطبيقات",
      lessons: 6,
      duration: "1.4 ساعة",
      description: "تطبيق مبادئ الأمان وحماية التطبيقات من التهديدات",
      isPreview: false,
    },
  ];

  const reviews: Review[] = [
    {
      id: 1,
      user: "محمد أحمد",
      avatar: "/placeholder.svg?height=50&width=50&text=م.أ",
      rating: 5,
      date: "منذ أسبوعين",
      comment:
        "دورة ممتازة جداً! المحتوى غني ومفصل، والمدرب يشرح بطريقة واضحة ومفهومة. استفدت كثيراً من المشاريع العملية.",
      helpful: 24,
    },
    {
      id: 2,
      user: "فاطمة علي",
      avatar: "/placeholder.svg?height=50&width=50&text=ف.ع",
      rating: 5,
      date: "منذ شهر",
      comment:
        "أفضل دورة تطوير حضرتها على الإطلاق. المحتوى محدث ويواكب أحدث التقنيات في السوق. أنصح بها بشدة!",
      helpful: 18,
    },
    {
      id: 3,
      user: "عبدالله محمد",
      avatar: "/placeholder.svg?height=50&width=50&text=ع.م",
      rating: 4,
      date: "منذ شهرين",
      comment:
        "دورة جيدة جداً، لكن أتمنى لو كان هناك المزيد من التمارين العملية. بشكل عام راضي عن المحتوى والجودة.",
      helpful: 12,
    },
  ];

  const relatedCourses: RelatedCourse[] = [
    {
      id: 2,
      title: "أساسيات الذكاء الاصطناعي",
      instructor: "د. فاطمة علي",
      rating: 4.8,
      price: 249,
      image: "/placeholder.svg?height=200&width=300&text=الذكاء+الاصطناعي",
    },
    {
      id: 3,
      title: "تصميم واجهات المستخدم",
      instructor: "أ. سارة أحمد",
      rating: 4.7,
      price: 199,
      image: "/placeholder.svg?height=200&width=300&text=تصميم+واجهات",
    },
    {
      id: 4,
      title: "أمن المعلومات والحماية",
      instructor: "د. محمد حسن",
      rating: 4.9,
      price: 349,
      image: "/placeholder.svg?height=200&width=300&text=أمن+المعلومات",
    },
  ];

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setIsLoading(true);
        const courseData = await getCourse(courseId);
        setCourse(courseData);
      } catch (err) {
        console.error("Error fetching course:", err);
        setError("حدث خطأ في تحميل بيانات الدورة");
        toast.error("حدث خطأ في تحميل بيانات الدورة");
      } finally {
        setIsLoading(false);
      }
    };

    if (courseId) {
      fetchCourse();
    }
  }, [courseId]);

  const handleEnrollNow = async () => {
    try {
      await enrollInCourse(courseId);
      toast.success("تم التسجيل في الدورة بنجاح!");
      router.push(`/student/course/${courseId}`);
    } catch (err) {
      console.error("Error enrolling in course:", err);
      toast.error("حدث خطأ في التسجيل في الدورة");
    }
  };

  const handleAddToWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(
      isWishlisted ? "تم إزالة الدورة من المفضلة" : "تم إضافة الدورة للمفضلة"
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#c44c6b]/5 via-white to-[#ad445f]/5 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#c44c6b] mx-auto"></div>
          <p className="mt-4 text-gray-600">جاري تحميل الدورة...</p>
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#c44c6b]/5 via-white to-[#ad445f]/5 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">حدث خطأ</h2>
          <p className="text-gray-600 mb-4">
            {error || "لم يتم العثور على الدورة"}
          </p>
          <button
            onClick={() => router.back()}
            className="bg-[#c44c6b] text-white px-6 py-2 rounded-lg hover:bg-[#ad445f] transition-colors"
          >
            العودة للدورات
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-[#c44c6b]/5 via-white to-[#ad445f]/5"
      dir="rtl"
    >
      {/* Subtle Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-[#c44c6b]/20 to-[#ad445f]/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-[#ad445f]/20 to-[#c44c6b]/20 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <CourseHeader
        course={course}
        isWishlisted={isWishlisted}
        onAddToWishlist={handleAddToWishlist}
      />

      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Course Info */}
            <CourseOverview course={course} />

            {/* Course Preview Card */}
            <CoursePreviewCard
              course={course}
              onEnroll={handleEnrollNow}
              onAddToWishlist={handleAddToWishlist}
              isWishlisted={isWishlisted}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-12 relative z-10">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <CourseTabs course={course} modules={modules} reviews={reviews} />
          </div>

          {/* Sidebar - Empty since cards moved above */}
          <div className="space-y-8">
            {/* Sidebar content moved to above the pricing card */}
          </div>
        </div>

        {/* Related Courses */}
        <RelatedCourses courses={relatedCourses} />
      </div>
    </div>
  );
}
