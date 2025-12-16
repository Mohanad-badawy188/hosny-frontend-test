"use client";

import { getUser, User } from "@/server-actions/auth";
import { useEffect, useState } from "react";
import { Plus, UserPlus, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { getStudentStats, StudentStats } from "@/server-actions/student";
import { getEnrolledCourses } from "@/server-actions/student";

export default function StudentSidebar() {
  const [user, setUser] = useState<User | null>(null);
  const [statsData, setStatsData] = useState<StudentStats>();
  const [overallProgress, setOverallProgress] = useState(52);
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const fetchData = async () => {
      const userData = await getUser();
      setUser(userData);
      
      const stats = await getStudentStats();
      setStatsData(stats);
      
      // Calculate overall progress from enrolled courses
      try {
        const enrolled = await getEnrolledCourses();
        if (enrolled.enrollments.length > 0) {
          const totalProgress = enrolled.enrollments.reduce((sum, course) => sum + course.progress, 0);
          const avgProgress = Math.round(totalProgress / enrolled.enrollments.length);
          setOverallProgress(avgProgress);
        }
      } catch (error) {
        console.error("Error fetching enrolled courses:", error);
      }
    };
    fetchData();
  }, []);

  // Calendar functions
  const monthNames = [
    "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
    "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
  ];
  
  const currentMonth = monthNames[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear();
  const today = currentDate.getDate();

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const adjustedFirstDay = (firstDayOfMonth + 1) % 7;

  const calendarDays = [];
  for (let i = 0; i < adjustedFirstDay; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const weekDays = ["ح", "ن", "ث", "ر", "خ", "ج", "س"];

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  // Get user initials for avatar fallback
  const getUserInitials = (name: string | undefined) => {
    if (!name) return "ط";
    const parts = name.split(" ");
    if (parts.length >= 2) {
      return parts[0][0] + parts[1][0];
    }
    return name[0] || "ط";
  };

  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "صباح الخير";
    if (hour < 18) return "مساء الخير";
    return "مساء الخير";
  };


  // Mock mentors data (replace with actual data when available)
  const mentors = [
    { id: "1", name: "Padhang Satrio", avatar: "/placeholder-user.jpg" },
    { id: "2", name: "Zakir Horizontal", avatar: "/placeholder-user.jpg" },
    { id: "3", name: "Leonardo Samsul", avatar: "/placeholder-user.jpg" },
  ];

  return (
    <div className="hidden lg:block fixed right-0 top-0 h-screen w-80 bg-white border-l border-gray-200 shadow-xl z-30 overflow-y-auto" dir="rtl">
      <div className="pt-20 px-6 pb-6">
        {/* Welcome Card with Progress */}
        <Card className="border-0 shadow-lg mb-6 overflow-hidden rounded-2xl" style={{ backgroundColor: '#5C2D80' }}>
          <CardContent className="p-6 relative">
            {/* Circular Avatar with Progress Ring */}
            <div className="flex justify-center mb-4">
              <div className="relative w-24 h-24">
                {/* Progress Ring */}
                <svg className="absolute inset-0 w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.2)"
                    strokeWidth="6"
                  />
                  {/* Progress circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#A78BFA"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 45}`}
                    strokeDashoffset={`${2 * Math.PI * 45 * (1 - overallProgress / 100)}`}
                  />
                </svg>
                {/* Avatar */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Avatar className="w-20 h-20 border-2" style={{ borderColor: '#A78BFA' }}>
                    <AvatarImage src={(user as any)?.profileImage || "/placeholder-user.jpg"} alt={user?.name || "User"} />
                    <AvatarFallback className="bg-white text-[#5C2D80] text-lg font-bold">
                      {getUserInitials(user?.name)}
                    </AvatarFallback>
                  </Avatar>
                </div>
                {/* Progress Percentage */}
                <div className="absolute -top-1 -left-1 bg-[#A78BFA] text-white text-xs font-bold rounded-full w-8 h-8 flex items-center justify-center">
                  {overallProgress}%
                </div>
              </div>
            </div>

            {/* Greeting Text */}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2">
                {getGreeting()} {user?.name || "المستخدم"}
              </h3>
              <p className="text-white/90 text-sm">
                واصل تعلمك لتحقيق هدفك!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Compact Calendar Section */}
        <Card className="border border-gray-200 shadow-sm mb-6 rounded-xl">
          <CardContent className="p-4">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => navigateMonth('prev')}
                className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </button>
              <h4 className="text-sm font-semibold text-gray-900">
                {currentMonth} {currentYear}
              </h4>
              <button
                onClick={() => navigateMonth('next')}
                className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            {/* Week Days Header */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekDays.map((day, index) => (
                <div
                  key={index}
                  className="text-center text-[10px] font-semibold text-gray-500 py-1"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, index) => (
                <div
                  key={index}
                  className={`aspect-square flex items-center justify-center text-[11px] rounded-md transition-all ${
                    day === null
                      ? "bg-transparent"
                      : day === today
                      ? "bg-[#5C2D80] text-white font-bold"
                      : "bg-gray-50 hover:bg-gray-100 text-gray-700 cursor-pointer"
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Your Mentor Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">معلمك</h3>
            <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
              <Plus className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Mentors List */}
          <div className="space-y-3">
            {mentors.map((mentor) => (
              <Card key={mentor.id} className="border border-gray-200 shadow-sm rounded-xl">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={mentor.avatar} alt={mentor.name} />
                        <AvatarFallback className="bg-gray-200 text-gray-600">
                          {mentor.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-gray-900 truncate">
                          {mentor.name}
                        </h4>
                        <p className="text-xs text-gray-500">معلم</p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      className="bg-[#A78BFA] hover:bg-[#8B5CF6] text-white text-xs px-3 py-1.5 h-auto rounded-lg"
                    >
                      <UserPlus className="w-3 h-3 ml-1" />
                      متابعة
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* See All Button */}
          <Button
            variant="outline"
            className="w-full mt-4 border-[#A78BFA] text-[#5C2D80] hover:bg-[#A78BFA] hover:text-white rounded-xl"
          >
            عرض الكل
          </Button>
        </div>
      </div>
    </div>
  );
}
