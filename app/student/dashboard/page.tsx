"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import {
  WelcomeSection,
  EnrolledCourses,
  EmptyEnrolledCourses,
  RecommendedCourses,
  StudentSidebar,
} from "@/components/student";
import { EnrolledCourse, getEnrolledCourses } from "@/server-actions/student";
import { toast } from "react-toastify";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { useHomePageTheme } from "@/contexts/HomePageThemeContext";
import { cn } from "@/lib/utils";

export default function StudentDashboard() {
  const theme = useHomePageTheme();
  const isDark = theme?.isDark ?? false;
  const [isGettingEnrolledCourses, setIsGettingEnrolledCourses] =
    useState(false);
  const [enrolledCourses, setEnrolledCourses] = useState<EnrolledCourse[]>([]);

  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      try {
        setIsGettingEnrolledCourses(true);
        const enrolledCourses = await getEnrolledCourses();
        setEnrolledCourses(enrolledCourses.enrollments);
      } catch (error) {
        console.error(error);
        toast.error("حدث خطأ أثناء جلب الدورات");
      } finally {
        setIsGettingEnrolledCourses(false);
      }
    };
    fetchEnrolledCourses();
  }, []);

  return (
    <div
      className={cn(
        "husni-home-root min-h-screen bg-background text-foreground",
        isDark && "dark"
      )}
      dir="rtl"
    >
      {/* Main Navbar */}
      <Navbar />
      
      {/* Sidebar */}
      <StudentSidebar />

      {/* Main Content - Adjusted for sidebar */}
      <div className="mr-80 max-lg:mr-0 transition-all duration-300">
        {/* Spacing to prevent overlap */}
        <div className="pt-20"></div>

        <div className="max-w-7xl mx-auto px-6 py-8 max-lg:px-4">
          {/* Welcome Section with integrated stats cards */}
          <WelcomeSection />

          {/* My Courses */}
          {isGettingEnrolledCourses ? (
            <div className="flex justify-center items-center h-full min-h-[500px]">
              <Loader2 className="animate-spin h-12 w-12 text-[#873b6f]" />
            </div>
          ) : enrolledCourses.length === 0 ? (
            <EmptyEnrolledCourses />
          ) : (
            <EnrolledCourses courses={enrolledCourses} />
          )}

          {/* Available Courses */}
          <RecommendedCourses />
        </div>

        {/* Footer - Aligned with content and luxury gradient */}
        <div className="max-w-7xl mx-auto">
          <div className="[&_footer_.container]:px-6 [&_footer_.container]:max-lg:px-4 [&_footer_.container]:max-w-full">
            <Footer variant="luxury" />
          </div>
        </div>
      </div>
    </div>
  );
}
