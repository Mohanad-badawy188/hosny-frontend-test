"use client";

import { useEffect, useState } from "react";
import { BookOpen, Award, Clock, TrendingUp, Loader2 } from "lucide-react";
import {
  StudentHeader,
  WelcomeSection,
  StatsCards,
  EnrolledCourses,
  RecommendedCourses,
  ProfileSettingsModal,
} from "@/components/student";
import { EnrolledCourse, getEnrolledCourses } from "@/server-actions/student";
import { Course } from "@/types/course";
import { toast } from "react-toastify";

export default function StudentDashboard() {
  const [showSettings, setShowSettings] = useState(false);
  const [isGettingEnrolledCourses, setIsGettingEnrolledCourses] =
    useState(false);
  const [enrolledCourses, setEnrolledCourses] = useState<EnrolledCourse[]>([]);

  const handleCancelSettings = () => {
    setShowSettings(false);
  };
  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      try {
        setIsGettingEnrolledCourses(true);
        const enrolledCourses = await getEnrolledCourses();
        console.log(enrolledCourses);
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
        ) : (
          <EnrolledCourses courses={enrolledCourses} />
        )}

        {/* Available Courses */}
        <RecommendedCourses />
      </div>

      {/* Settings Modal */}
      {/* <ProfileSettingsModal
        isOpen={showSettings}
        onCancel={handleCancelSettings}
      /> */}
    </div>
  );
}
