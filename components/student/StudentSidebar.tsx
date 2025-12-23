"use client";

import { getUser, User } from "@/server-actions/auth";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, User as UserIcon, UserCircle, BookOpen, FileText, ClipboardList } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getStudentStats, StudentStats } from "@/server-actions/student";
import { getEnrolledCourses } from "@/server-actions/student";

export default function StudentSidebar() {
  const [user, setUser] = useState<User | null>(null);
  const [statsData, setStatsData] = useState<StudentStats>();
  const [overallProgress, setOverallProgress] = useState(52);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  
  // Selection flow state
  const [showSelection, setShowSelection] = useState(false);
  const [selectionStep, setSelectionStep] = useState(1); // 1: gender, 2: university/department
  const [selectedGender, setSelectedGender] = useState<'male' | 'female' | null>(null);
  const [universityName, setUniversityName] = useState('');
  const [departmentName, setDepartmentName] = useState('');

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
      
      // Check if user has completed selection
      const hasCompletedSelection = localStorage.getItem('student_selection_completed');
      if (!hasCompletedSelection) {
        setShowSelection(true);
      }
    };
    fetchData();
  }, []);
  
  const handleGenderSelect = (gender: 'male' | 'female') => {
    setSelectedGender(gender);
    setSelectionStep(2);
  };
  
  const handleCompleteSelection = () => {
    if (universityName.trim() && departmentName.trim()) {
      // Save to localStorage
      localStorage.setItem('student_selection_completed', 'true');
      localStorage.setItem('student_gender', selectedGender || '');
      localStorage.setItem('student_university', universityName);
      localStorage.setItem('student_department', departmentName);
      
      setShowSelection(false);
    }
  };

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

  // Helper function to get icon for notification type
  const getNotificationIcon = (title: string) => {
    if (title.includes("درس جديد")) {
      return BookOpen;
    } else if (title.includes("اختبار")) {
      return ClipboardList;
    } else if (title.includes("واجب")) {
      return FileText;
    }
    return BookOpen; // Default icon
  };

  // Helper function to get icon color for notification type
  const getNotificationIconColor = (title: string) => {
    return "text-yellow-600";
  };

  // Helper function to get icon background color for notification type
  const getNotificationIconBg = (title: string) => {
    if (title.includes("درس جديد")) {
      return "bg-blue-100";
    } else if (title.includes("اختبار")) {
      return "bg-yellow-100";
    } else if (title.includes("واجب")) {
      return "bg-green-100";
    }
    return "bg-gray-100"; // Default background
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
        {/* Selection Flow */}
        {showSelection ? (
          <Card className="border-0 shadow-lg mb-6 overflow-hidden rounded-2xl" style={{ 
            background: 'linear-gradient(90deg, #4b154c 0%, #7a2056 45%, #a82f5e 100%)'
          }}>
            <CardContent className="p-6">
              {/* Progress Bar */}
              <div className="mb-6">
                {/* Progress Track */}
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden mb-3">
                  <div 
                    className="h-full bg-white rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${(selectionStep / 2) * 100}%` }}
                  />
                </div>
                {/* Step Indicators */}
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      selectionStep >= 1 ? 'bg-white text-[#4b154c]' : 'bg-white/20 text-white/60'
                    }`}>
                      {selectionStep > 1 ? '✓' : '1'}
                    </div>
                    <span className={`text-xs font-medium transition-all ${
                      selectionStep >= 1 ? 'text-white' : 'text-white/60'
                    }`}>
                      الجنس
                    </span>
                  </div>
                  <div className="flex-1 h-0.5 mx-2 bg-white/20" />
                  <div className="flex items-center gap-2">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      selectionStep >= 2 ? 'bg-white text-[#4b154c]' : 'bg-white/20 text-white/60'
                    }`}>
                      2
                    </div>
                    <span className={`text-xs font-medium transition-all ${
                      selectionStep >= 2 ? 'text-white' : 'text-white/60'
                    }`}>
                      الجامعة
                    </span>
                  </div>
                </div>
              </div>

              {selectionStep === 1 ? (
                <div className="text-center">
                  <h3 className="text-xl font-bold text-white mb-6">
                    اختر الجنس
                  </h3>
                  <div className="flex gap-4 justify-center">
                    <button
                      onClick={() => handleGenderSelect('male')}
                      className="flex flex-col items-center gap-3 p-6 bg-white/10 hover:bg-white/20 rounded-xl transition-all border-2 border-transparent hover:border-white/30"
                    >
                      <UserIcon className="w-12 h-12 text-white" />
                      <span className="text-white font-medium">ذكر</span>
                    </button>
                    <button
                      onClick={() => handleGenderSelect('female')}
                      className="flex flex-col items-center gap-3 p-6 bg-white/10 hover:bg-white/20 rounded-xl transition-all border-2 border-transparent hover:border-white/30"
                    >
                      <UserCircle className="w-12 h-12 text-white" />
                      <span className="text-white font-medium">أنثى</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white mb-4 text-center">
                    معلومات الجامعة
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-white/90 text-sm mb-2">
                        اسم الجامعة
                      </label>
                      <Input
                        type="text"
                        value={universityName}
                        onChange={(e) => setUniversityName(e.target.value)}
                        placeholder="أدخل اسم الجامعة"
                        className="bg-white/90 border-white/20 text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-white/90 text-sm mb-2">
                        اسم القسم
                      </label>
                      <Input
                        type="text"
                        value={departmentName}
                        onChange={(e) => setDepartmentName(e.target.value)}
                        placeholder="أدخل اسم القسم"
                        className="bg-white/90 border-white/20 text-gray-900"
                      />
                    </div>
                    <Button
                      onClick={handleCompleteSelection}
                      disabled={!universityName.trim() || !departmentName.trim()}
                      className="w-full bg-white text-[#4b154c] hover:bg-white/90 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      إتمام
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          /* Welcome Card with Progress */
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
        )}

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
                    className={`aspect-square flex items-center justify-center text-[9px] rounded-md transition-all font-bold ${
                      day === null
                        ? "bg-transparent"
                        : isSelected || day === today
                        ? "text-white"
                        : "bg-gray-50 hover:bg-gray-100 text-gray-700 cursor-pointer"
                    }`}
                    style={
                      isSelected || day === today
                        ? {
                            backgroundColor: '#fda04a'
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
                  notifications.map((notification) => {
                    const IconComponent = getNotificationIcon(notification.title);
                    const iconColor = getNotificationIconColor(notification.title);
                    return (
                      <Card key={notification.id} className="border border-gray-200 shadow-sm rounded-xl">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 flex-1">
                              <IconComponent className={`w-5 h-5 ${iconColor} flex-shrink-0`} />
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
                    );
                  })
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
