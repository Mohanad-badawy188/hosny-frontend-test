"use client";

import { getUser, User } from "@/server-actions/auth";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { getStudentStats, StudentStats } from "@/server-actions/student";
import { getEnrolledCourses } from "@/server-actions/student";

export default function StudentSidebar() {
  const [user, setUser] = useState<User | null>(null);
  const [statsData, setStatsData] = useState<StudentStats>();
  const [overallProgress, setOverallProgress] = useState(52);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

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


  // Format date for display
  const formatSelectedDate = (date: Date) => {
    const day = date.getDate();
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  // Mock notifications data (replace with actual data when available)
  // This would typically come from an API based on selectedDate
  const getNotificationsForDate = (date: Date | null) => {
    if (!date) return [];
    
    // Mock data - in real app, this would be fetched based on the date
    return [
      { id: "1", title: "درس جديد متاح", teacher: "Padhang Satrio", avatar: "/placeholder-user.jpg", time: "10:00 ص" },
      { id: "2", title: "اختبار قادم", teacher: "Zakir Horizontal", avatar: "/placeholder-user.jpg", time: "2:00 م" },
      { id: "3", title: "واجب منزلي", teacher: "Leonardo Samsul", avatar: "/placeholder-user.jpg", time: "4:00 م" },
    ];
  };

  const handleDateClick = (day: number) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(newDate);
  };

  const notifications = getNotificationsForDate(selectedDate);

  return (
    <div
      className="hidden lg:block fixed right-1 top-24 bottom-1 w-80 bg-white border border-gray-200 shadow-xl z-30 overflow-y-auto rounded-3xl [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      dir="rtl"
    >
      <div className="pt-6 px-6 pb-6">
        {/* Welcome Card with Progress */}
        <Card className="border-0 shadow-lg mb-6 overflow-hidden rounded-2xl" style={{ 
          background: 'linear-gradient(90deg, #4b154c 0%, #7a2056 45%, #a82f5e 100%)'
        }}>
          <CardContent className="p-6 relative">
            {/* Circular Avatar with Progress Ring */}
            <div className="flex justify-center mb-4">
              <div className="relative w-32 h-32">
                {/* Progress Ring */}
                <svg className="absolute inset-0 w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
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
                  <Avatar className="w-[7.75rem] h-[7.75rem]">
                    <AvatarImage src="/car.png" alt={user?.name || "User"} className="object-contain scale-[1.75]" />
                    <AvatarFallback className="bg-white text-[#5C2D80] text-lg font-bold">
                      {getUserInitials(user?.name)}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </div>

            {/* Greeting Text */}
            <div className="text-center">
              <h3 className="text-lg font-bold text-white mb-2">
                {getGreeting()} {user?.name || "المستخدم"}
              </h3>
              <p className="text-white/90 text-sm">
                واصل تعلمك لتحقيق هدفك!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Calendar and Notifications Section */}
        <Card className="border border-gray-200 shadow-sm mb-6 rounded-xl">
          <CardContent className="p-3">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-3">
              <button
                onClick={() => navigateMonth('prev')}
                className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
              </button>
              <h4 className="text-xs font-semibold text-gray-900">
                {currentMonth} {currentYear}
              </h4>
              <button
                onClick={() => navigateMonth('next')}
                className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5 text-gray-600" />
              </button>
            </div>

            {/* Week Days Header */}
            <div className="grid grid-cols-7 gap-0.5 mb-1.5">
              {weekDays.map((day, index) => (
                <div
                  key={index}
                  className="text-center text-[9px] font-semibold text-gray-500 py-0.5"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-0.5 mb-3">
              {calendarDays.map((day, index) => {
                const isSelected =
                  selectedDate &&
                  day !== null &&
                  selectedDate.getDate() === day &&
                  selectedDate.getMonth() === currentDate.getMonth() &&
                  selectedDate.getFullYear() === currentDate.getFullYear();

                return (
                  <div
                    key={index}
                    onClick={() => day !== null && handleDateClick(day)}
                    className={`aspect-square flex items-center justify-center text-[9px] rounded-md transition-all ${
                      day === null
                        ? "bg-transparent"
                        : isSelected
                        ? "font-bold text-gray-900"
                        : day === today
                        ? "bg-[#5C2D80] text-white font-bold"
                        : "bg-gray-50 hover:bg-gray-100 text-gray-700 cursor-pointer"
                    }`}
                    style={
                      isSelected || day === today
                        ? {
                            backgroundImage:
                              "linear-gradient(135deg, rgba(248, 250, 252, 0.9) 0%, rgba(233, 213, 255, 0.8) 45%, rgba(251, 207, 232, 0.8) 100%)",
                          }
                        : undefined
                    }
                  >
                    {day}
                  </div>
                );
              })}
            </div>

            {/* Selected Date Title */}
            {selectedDate && (
              <div className="mb-3 pb-3 border-b border-gray-200">
                <h4 className="text-xs font-semibold text-gray-900 text-center">
                  {formatSelectedDate(selectedDate)}
                </h4>
              </div>
            )}

            {/* Notifications List */}
            {selectedDate && (
              <div className="space-y-3">
                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <Card key={notification.id} className="border border-gray-200 shadow-sm rounded-xl">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 flex-1">
                            <Avatar className="w-12 h-12">
                              <AvatarImage src={notification.avatar} alt={notification.teacher} />
                              <AvatarFallback className="bg-gray-200 text-gray-600">
                                {notification.teacher.split(" ").map(n => n[0]).join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-semibold text-gray-900 truncate">
                                {notification.title}
                              </h4>
                              <p className="text-xs text-gray-500">{notification.teacher} • {notification.time}</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-4">
                    <p className="text-xs text-gray-500">لا توجد إشعارات لهذا اليوم</p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
