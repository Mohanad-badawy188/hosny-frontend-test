"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  CourseOverview,
  CourseTabs,
  CoursePreviewCard,
  RelatedCourses,
} from "@/components/course";
import { getCourse, getCourses } from "@/server-actions/course";
import { Course } from "@/types/course";
import { toast } from "sonner";
import {
  handlePayment,
  handleTabbyPayment,
  checkTabbyEligibility,
} from "@/server-actions/payment";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function CourseOverviewPage() {
  const router = useRouter();
  const params = useParams();
  const courseId = params.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [relatedCourses, setRelatedCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSticky, setIsSticky] = useState(true);
  const [isTabbyEligible, setIsTabbyEligible] = useState(false);
  const [tabbyEligibilityLoading, setTabbyEligibilityLoading] = useState(false);
  
  const cardRef = useRef<HTMLDivElement>(null);
  const relatedCoursesRef = useRef<HTMLDivElement>(null);

  // Mock data for modules and reviews (in real app, these would come from API)

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setIsLoading(true);
        const courseData = await getCourse(courseId);
        setCourse(courseData);
        console.log(courseData);

        // Fetch related courses based on categories
        if (courseData.categories && courseData.categories.length > 0) {
          const categoryIds = courseData.categories.map((cat) => cat.id);
          const relatedCoursesData = await getCourses({
            categories: categoryIds,
            limit: 3,
            sortBy: "rating",
            sortOrder: "desc",
          });

          // Filter out the current course and take only 3 courses
          const filteredRelatedCourses = relatedCoursesData.courses
            .filter((c) => c.id !== courseId)
            .slice(0, 3);

          setRelatedCourses(filteredRelatedCourses);
        }

        if (courseData.price && courseData.price > 0) {
          checkTabbyEligibilityForCourse(courseId);
        }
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

  const checkTabbyEligibilityForCourse = async (courseId: string) => {
    try {
      setTabbyEligibilityLoading(true);
      const eligibility = await checkTabbyEligibility(courseId);
      setIsTabbyEligible(eligibility.eligible);
    } catch (err) {
      console.error("Error checking Tabby eligibility:", err);
      setIsTabbyEligible(false);
    } finally {
      setTabbyEligibilityLoading(false);
    }
  };

  const handleEnrollWithTabby = async () => {
    if (course?.isEnrolled || course?.isOwner) return;
    if (!isTabbyEligible) {
      toast.error("عذراً، خدمة تابي غير متاحة حالياً");
      return;
    }
    try {
      const { checkout_url } = await handleTabbyPayment(courseId, "ar");
      if (checkout_url) window.location.href = checkout_url;
    } catch (err) {
      console.error("Error enrolling with Tabby:", err);
      toast.error("حدث خطأ في التسجيل في الدورة");
    }
  };

  useEffect(() => {
    // Enable sticky by default on large screens
    const checkSticky = () => {
      if (window.innerWidth >= 1024) { // lg breakpoint
        if (relatedCourses.length === 0) {
          setIsSticky(true);
          return;
        }

        if (!cardRef.current || !relatedCoursesRef.current) {
          setIsSticky(true);
          return;
        }

        const cardRect = cardRef.current.getBoundingClientRect();
        const relatedCoursesRect = relatedCoursesRef.current.getBoundingClientRect();
        const scrollY = window.scrollY || window.pageYOffset;
        
        // Calculate absolute positions
        const cardAbsoluteBottom = scrollY + cardRect.bottom;
        const relatedCoursesAbsoluteTop = scrollY + relatedCoursesRect.top;
        
        // Stop sticky when card bottom would reach related courses top (with padding)
        if (cardAbsoluteBottom >= relatedCoursesAbsoluteTop - 100) {
          setIsSticky(false);
        } else {
          setIsSticky(true);
        }
      } else {
        setIsSticky(false);
      }
    };

    // Use requestAnimationFrame for smoother performance
    let ticking = false;
    const optimizedScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          checkSticky();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Initial check after DOM is ready
    const initTimeout = setTimeout(() => {
      checkSticky();
    }, 200);

    window.addEventListener("scroll", optimizedScroll, { passive: true });
    window.addEventListener("resize", checkSticky);

    return () => {
      clearTimeout(initTimeout);
      window.removeEventListener("scroll", optimizedScroll);
      window.removeEventListener("resize", checkSticky);
    };
  }, [relatedCourses.length, course]);

  const handleEnrollNow = async () => {
    // Don't allow enrollment if user is already enrolled or is the owner
    if (course?.isEnrolled || course?.isOwner) {
      return;
    }

    try {
      const { transactionUrl } = await handlePayment(courseId);
      console.log(transactionUrl);
      if (transactionUrl) {
        window.location.href = transactionUrl;
      } else {
        router.push(`/student/course/${courseId}`);
      }
    } catch (err) {
      console.error("Error enrolling in course:", err);
      toast.error("حدث خطأ في التسجيل في الدورة");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white" dir="rtl">
        <Navbar />
        <div className="pt-20 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#c44c6b] mx-auto"></div>
            <p className="mt-4 text-gray-600 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري تحميل الدورة...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen bg-white" dir="rtl">
        <Navbar />
        <div className="pt-20 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>حدث خطأ</h2>
            <p className="text-gray-600 mb-4 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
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
        <Footer />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-white"
      dir="rtl"
    >
      {/* Navbar */}
      <Navbar />
      
      {/* Spacing to prevent overlap */}
      <div className="pt-20"></div>


      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 relative z-10">
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-8 items-start">
          {/* Sticky Course Card Column */}
          <div className="lg:col-span-1 order-1 lg:order-1 mt-8">
            <div 
              ref={cardRef}
              className={isSticky ? "lg:sticky lg:top-8" : "lg:relative"}
            >
              <CoursePreviewCard
                course={course}
                onEnroll={handleEnrollNow}
                onEnrollWithTabby={handleEnrollWithTabby}
                isEnrolled={course.isEnrolled}
                isOwner={course.isOwner}
                isTabbyEligible={isTabbyEligible}
                tabbyEligibilityLoading={tabbyEligibilityLoading}
              />
            </div>
          </div>
          
          {/* Main Content Column */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            {/* Course Overview */}
            <CourseOverview course={course} />

            {/* Course Tabs - Directly under overview */}
            <div className="-mt-4">
              <CourseTabs course={course} />
            </div>
          </div>
        </div>

        {/* Related Courses */}
        {relatedCourses.length > 0 && (
          <div ref={relatedCoursesRef} className="mt-12">
            <RelatedCourses courses={relatedCourses} />
          </div>
        )}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
