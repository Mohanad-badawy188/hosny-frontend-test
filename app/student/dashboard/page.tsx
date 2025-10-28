"use client";

import { useEffect, useState } from "react";
import { BookOpen, Award, Clock, TrendingUp, Loader2 } from "lucide-react";
import {
  StudentHeader,
  WelcomeSection,
  StatsCards,
  EnrolledCourses,
  EmptyEnrolledCourses,
  RecommendedCourses,
  ProfileSettingsModal,
} from "@/components/student";
import { EnrolledCourse, getEnrolledCourses } from "@/server-actions/student";
import { Course } from "@/types/course";
import { toast } from "react-toastify";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function StudentDashboard() {
  const [showSettings, setShowSettings] = useState(false);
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

  console.log(enrolledCourses);

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50"
      dir="rtl"
    >
      {/* Main Navbar */}
      <Navbar />
      
      {/* Spacing to prevent overlap */}
      <div className="pt-20"></div>
      
      {/* Header */}
      <StudentHeader onSettingsClick={() => setShowSettings(true)} />

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <WelcomeSection />

        {/* Stats Cards */}
        <StatsCards />

        {/* My Courses */}
        {isGettingEnrolledCourses ? (
          <div className="flex justify-center items-center h-full min-h-[500px]">
            <Loader2 className="animate-spin h-20 w-32 text-pink-800" />
          </div>
        ) : enrolledCourses.length === 0 ? (
          <EmptyEnrolledCourses />
        ) : (
          <EnrolledCourses courses={enrolledCourses} />
        )}

        {/* Available Courses */}
        <RecommendedCourses />
      </div>

      {/* Footer */}
      <Footer />

      {/* Settings Modal */}
      {/* <ProfileSettingsModal
        isOpen={showSettings}
        onCancel={handleCancelSettings}
      /> */}
    </div>
  );
}
