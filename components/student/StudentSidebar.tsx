"use client";

import { getCurrentUser, User } from "@/server-actions/auth";
import { useEffect, useState, type CSSProperties } from "react";
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  User as UserIcon,
  UserCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  getStudentStats,
  StudentStats,
  getUniversities,
  updateStudentProfile,
  University,
  getStudentNotifications,
  markStudentNotificationRead,
  StudentNotification,
  getEnrolledCourses,
} from "@/server-actions/student";
import {
  NOTIFICATION_CALENDAR_TINT_BG,
  NOTIFICATION_COLOR_HEX,
  getNotificationLucideIcon,
  type NotificationColorKey,
} from "@/lib/notification-appearance";

export default function StudentSidebar() {
  const [user, setUser] = useState<User | null>(null);
  const [statsData, setStatsData] = useState<StudentStats>();
  const [overallProgress, setOverallProgress] = useState(52);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Selection flow state
  const [showSelection, setShowSelection] = useState(false);
  const [selectionStep, setSelectionStep] = useState(1); // 1: gender, 2: university/department
  const [selectedGender, setSelectedGender] = useState<
    "MALE" | "FEMALE" | "OTHER" | null
  >(null);
  const [selectedUniversityId, setSelectedUniversityId] = useState<string>("");
  const [selectedFieldId, setSelectedFieldId] = useState<string>("");
  const [universities, setUniversities] = useState<University[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [allNotifications, setAllNotifications] = useState<
    StudentNotification[]
  >([]);
  /** Brief scale-up on the bell wrapper; avoids clashing transform with `animate-bell-shake` on the icon */
  const [bellEnlargeActive, setBellEnlargeActive] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Get current user with gender information
        const userData = await getCurrentUser();
        setUser(userData);

        // Show selection flow if gender is null
        if (userData && !userData.gender) {
          setShowSelection(true);
        }

        // Fetch universities for selection
        const universitiesData = await getUniversities();
        setUniversities(universitiesData.universities);

        // Fetch notifications
        try {
          const notifications = await getStudentNotifications();
          setAllNotifications(notifications);
        } catch (error) {
          console.error("Error fetching notifications:", error);
        }

        const stats = await getStudentStats();
        setStatsData(stats);

        // Calculate overall progress from enrolled courses
        try {
          const enrolled = await getEnrolledCourses();
          if (enrolled.enrollments.length > 0) {
            const totalProgress = enrolled.enrollments.reduce(
              (sum, course) => sum + course.progress,
              0
            );
            const avgProgress = Math.round(
              totalProgress / enrolled.enrollments.length
            );
            setOverallProgress(avgProgress);
          }
        } catch (error) {
          console.error("Error fetching enrolled courses:", error);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  const handleGenderSelect = (gender: "MALE" | "FEMALE" | "OTHER") => {
    setSelectedGender(gender);
    setSelectionStep(2);
  };

  const handleCompleteSelection = async () => {
    if (!selectedGender) return;

    // Field is optional, but if selected, university must be selected
    if (selectedFieldId && !selectedUniversityId) {
      return;
    }

    setIsSubmitting(true);
    try {
      await updateStudentProfile({
        gender: selectedGender,
        universityId: selectedUniversityId || null,
        fieldId: selectedFieldId || null,
      });

      // Refresh user data to get updated information
      const updatedUser = await getCurrentUser();
      setUser(updatedUser);

      setShowSelection(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      // You might want to show an error toast here
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get available fields for selected university
  const availableFields =
    universities.find((u) => u.id === selectedUniversityId)?.fields || [];

  // Reset field when university changes
  useEffect(() => {
    if (selectedUniversityId) {
      setSelectedFieldId("");
    }
  }, [selectedUniversityId]);

  // Calendar functions
  const monthNames = [
    "يناير",
    "فبراير",
    "مارس",
    "أبريل",
    "مايو",
    "يونيو",
    "يوليو",
    "أغسطس",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر",
  ];

  const currentMonth = monthNames[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear();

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

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev);
      if (direction === "prev") {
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

  const notificationCalendarDateString = (
    notification: StudentNotification
  ): string => {
    const raw = notification.scheduledDate?.trim();
    if (raw) return raw.slice(0, 10);
    return getDateString(new Date(notification.createdAt));
  };

  const hasUnreadNotifications = allNotifications.some(
    (n) => n.readAt == null || n.readAt === ""
  );

  /** Slight enlarge for 2s when unread exists; re-triggers when unread goes false→true again */
  useEffect(() => {
    if (!hasUnreadNotifications) {
      setBellEnlargeActive(false);
      return;
    }
    setBellEnlargeActive(true);
    const shrink = window.setTimeout(() => setBellEnlargeActive(false), 2000);
    return () => window.clearTimeout(shrink);
  }, [hasUnreadNotifications]);

  const handleNotificationOpen = async (notification: StudentNotification) => {
    if (notification.readAt) return;
    try {
      const updated = await markStudentNotificationRead(notification.id);
      const readAt =
        updated.readAt ?? new Date().toISOString();
      setAllNotifications((prev) =>
        prev.map((n) =>
          n.id === notification.id ? { ...n, readAt } : n
        )
      );
    } catch (err) {
      console.error(err);
      setAllNotifications((prev) =>
        prev.map((n) =>
          n.id === notification.id
            ? { ...n, readAt: new Date().toISOString() }
            : n
        )
      );
    }
  };

  // Helper function to format time from ISO date string
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? "م" : "ص";
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes.toString().padStart(2, "0");
    return `${displayHours}:${displayMinutes} ${ampm}`;
  };

  // Helper function to get date string for comparison (YYYY-MM-DD format)
  // This properly handles timezone conversion - UTC dates are converted to local dates
  const getDateString = (d: Date) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Filter notifications by selected date
  const getNotificationsForDate = (
    date: Date | null
  ): StudentNotification[] => {
    if (!date) return [];

    const selectedDateString = getDateString(date);

    // Filter notifications that match the selected date (ignoring time)
    // Note: new Date(notification.createdAt) automatically converts UTC to local timezone
    const filtered = allNotifications.filter((notification) => {
      const notificationDateString =
        notificationCalendarDateString(notification);
      return notificationDateString === selectedDateString;
    });
    return filtered;
  };

  const handleDateClick = (day: number) => {
    const newDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      day
    );
    setSelectedDate(newDate);
  };

  const notifications = getNotificationsForDate(selectedDate);

  return (
    <div
      className="hidden lg:block fixed right-1 top-24 bottom-1 w-80 bg-white border border-gray-200 shadow-xl z-30 overflow-y-auto rounded-3xl dark:border-border dark:bg-card [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      dir="rtl"
    >
      <div className="pt-6 px-6 pb-6">
        {/* Selection Flow */}
        {showSelection ? (
          <Card
            className="border-0 shadow-lg mb-6 overflow-hidden rounded-2xl"
            style={{
              background:
                "linear-gradient(90deg, #4b154c 0%, #7a2056 45%, #a82f5e 100%)",
            }}
          >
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
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        selectionStep >= 1
                          ? "bg-white text-[#4b154c]"
                          : "bg-white/20 text-white/60"
                      }`}
                    >
                      {selectionStep > 1 ? "✓" : "1"}
                    </div>
                    <span
                      className={`text-xs font-medium transition-all ${
                        selectionStep >= 1 ? "text-white" : "text-white/60"
                      }`}
                    >
                      الجنس
                    </span>
                  </div>
                  <div className="flex-1 h-0.5 mx-2 bg-white/20" />
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        selectionStep >= 2
                          ? "bg-white text-[#4b154c]"
                          : "bg-white/20 text-white/60"
                      }`}
                    >
                      2
                    </div>
                    <span
                      className={`text-xs font-medium transition-all ${
                        selectionStep >= 2 ? "text-white" : "text-white/60"
                      }`}
                    >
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
                      onClick={() => handleGenderSelect("MALE")}
                      className="flex flex-col items-center gap-3 p-6 bg-white/10 hover:bg-white/20 rounded-xl transition-all border-2 border-transparent hover:border-white/30"
                    >
                      <UserIcon className="w-12 h-12 text-white" />
                      <span className="text-white font-medium">ذكر</span>
                    </button>
                    <button
                      onClick={() => handleGenderSelect("FEMALE")}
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
                      <Select
                        value={selectedUniversityId}
                        onValueChange={setSelectedUniversityId}
                      >
                        <SelectTrigger className="bg-white/90 border-white/20 text-gray-900 dark:bg-zinc-900/90 dark:text-zinc-100 dark:border-zinc-600">
                          <SelectValue placeholder="اختر الجامعة" />
                        </SelectTrigger>
                        <SelectContent>
                          {universities.map((university) => (
                            <SelectItem
                              key={university.id}
                              value={university.id}
                            >
                              {university.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {selectedUniversityId && (
                      <div>
                        <label className="block text-white/90 text-sm mb-2">
                          اسم القسم (اختياري)
                        </label>
                        <Select
                          value={selectedFieldId}
                          onValueChange={setSelectedFieldId}
                        >
                          <SelectTrigger className="bg-white/90 border-white/20 text-gray-900 dark:bg-zinc-900/90 dark:text-zinc-100 dark:border-zinc-600">
                            <SelectValue placeholder="اختر القسم" />
                          </SelectTrigger>
                          <SelectContent>
                            {availableFields.map((field) => (
                              <SelectItem key={field.id} value={field.id}>
                                {field.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                    <Button
                      onClick={handleCompleteSelection}
                      disabled={!selectedGender || isSubmitting}
                      className="w-full bg-white text-[#4b154c] hover:bg-white/90 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "جاري الحفظ..." : "إتمام"}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          /* Welcome Card with Progress */
          <Card
            className="border-0 shadow-lg mb-6 overflow-hidden rounded-2xl"
            style={{
              background:
                "linear-gradient(90deg, #4b154c 0%, #7a2056 45%, #a82f5e 100%)",
            }}
          >
            <CardContent className="p-5 relative">
              {/* Circular Avatar with Progress Ring */}
              <div className="flex justify-center mb-3">
                <div className="relative w-28 h-28">
                  {/* Progress Ring */}
                  <svg
                    className="absolute inset-0 w-28 h-28 transform -rotate-90"
                    viewBox="0 0 100 100"
                  >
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
                      strokeDashoffset={`${
                        2 * Math.PI * 45 * (1 - overallProgress / 100)
                      }`}
                    />
                  </svg>
                  {/* Avatar */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Avatar className="w-[6.75rem] h-[6.75rem]">
                      <AvatarImage
                        src={user?.gender === "MALE" ? "/car.png" : "/car.png"}
                        alt={user?.name || "User"}
                        className="object-contain scale-[1.75]"
                      />
                      <AvatarFallback className="bg-white text-[#5C2D80] text-lg font-bold">
                        {user?.gender === "MALE" ? (
                          <UserIcon className="w-8 h-8 text-[#5C2D80]" />
                        ) : user?.gender === "FEMALE" ? (
                          <UserCircle className="w-8 h-8 text-[#5C2D80]" />
                        ) : (
                          getUserInitials(user?.name)
                        )}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                </div>
              </div>

              {/* Greeting Text */}
              <div className="text-center">
                <h3 className="text-base font-bold text-white">
                  {getGreeting()} {user?.name || "المستخدم"}
                </h3>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Calendar and Notifications Section */}
        <Card className="border border-gray-200 shadow-sm mb-6 rounded-xl dark:border-border dark:bg-card/80">
          <CardContent className="p-3">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-3 gap-2">
              <button
                type="button"
                onClick={() => navigateMonth("prev")}
                className="p-1 rounded-lg hover:bg-gray-100 transition-colors dark:hover:bg-zinc-800 shrink-0"
              >
                <ChevronRight className="w-3.5 h-3.5 text-gray-600 dark:text-zinc-400" />
              </button>
              <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5">
                <span
                  className={`inline-flex origin-center shrink-0 transition-transform duration-300 ease-out will-change-transform ${
                    bellEnlargeActive ? "scale-[1.14]" : "scale-100"
                  }`}
                >
                  <Bell
                    className={`h-3.5 w-3.5 shrink-0 ${
                      hasUnreadNotifications
                        ? "animate-bell-shake text-[#873b6f]"
                        : "text-gray-400 dark:text-zinc-500"
                    }`}
                    aria-hidden
                  />
                </span>
                <h4 className="text-xs font-semibold text-gray-900 dark:text-zinc-100 truncate text-center">
                  {currentMonth} {currentYear}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => navigateMonth("next")}
                className="p-1 rounded-lg hover:bg-gray-100 transition-colors dark:hover:bg-zinc-800 shrink-0"
              >
                <ChevronLeft className="w-3.5 h-3.5 text-gray-600 dark:text-zinc-400" />
              </button>
            </div>

            {/* Week Days Header */}
            <div className="grid grid-cols-7 gap-0.5 mb-1.5">
              {weekDays.map((day, index) => (
                <div
                  key={index}
                  className="text-center text-[9px] font-semibold text-gray-500 py-0.5 dark:text-zinc-400"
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

                const dayDate =
                  day !== null
                    ? new Date(
                        currentDate.getFullYear(),
                        currentDate.getMonth(),
                        day
                      )
                    : null;
                const dayDateString = dayDate ? getDateString(dayDate) : "";

                const realNow = new Date();
                const isTodayCell =
                  day !== null &&
                  realNow.getDate() === day &&
                  realNow.getMonth() === currentDate.getMonth() &&
                  realNow.getFullYear() === currentDate.getFullYear();

                const dayNotifications =
                  dayDate && dayDateString
                    ? allNotifications.filter(
                        (n) =>
                          notificationCalendarDateString(n) === dayDateString
                      )
                    : [];

                const hasDayNotifications = dayNotifications.length > 0;
                const primaryColor =
                  (dayNotifications[0]?.colorKey ??
                    "purple") as NotificationColorKey;

                let cellBackground: CSSProperties | undefined;
                if (isSelected || isTodayCell) {
                  cellBackground = { backgroundColor: "#fda04a" };
                } else if (dayNotifications.length === 1) {
                  cellBackground = {
                    backgroundColor:
                      NOTIFICATION_CALENDAR_TINT_BG[primaryColor],
                  };
                } else if (dayNotifications.length > 1) {
                  cellBackground = {
                    backgroundColor: "rgba(243, 244, 246, 0.95)",
                  };
                }

                const showMultiDots =
                  hasDayNotifications &&
                  day !== null &&
                  !isSelected &&
                  !isTodayCell &&
                  dayNotifications.length > 1;

                return (
                  <div
                    key={index}
                    onClick={() => day !== null && handleDateClick(day)}
                    className={`aspect-square flex flex-col items-center justify-center text-[9px] rounded-md transition-all font-bold relative ${
                      day === null
                        ? "bg-transparent"
                        : isSelected || isTodayCell
                          ? "text-white"
                          : hasDayNotifications
                            ? "cursor-pointer text-gray-800 dark:text-zinc-100"
                            : "cursor-pointer bg-gray-50 text-gray-700 hover:bg-gray-100 dark:bg-zinc-800/50 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    }`}
                    style={cellBackground}
                  >
                    {day}
                    {showMultiDots && (
                      <div className="absolute bottom-0.5 flex max-w-[95%] flex-wrap justify-center gap-0.5 px-0.5">
                        {dayNotifications.map((n) => (
                          <span
                            key={n.id}
                            className="h-1 w-1 shrink-0 rounded-full"
                            style={{
                              backgroundColor:
                                NOTIFICATION_COLOR_HEX[
                                  (n.colorKey ??
                                    "purple") as NotificationColorKey
                                ],
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Selected Date Title */}
            {selectedDate && (
              <div className="mb-3 pb-3 border-b border-gray-200 dark:border-border">
                <h4 className="text-xs font-semibold text-gray-900 text-center dark:text-zinc-100">
                  {formatSelectedDate(selectedDate)}
                </h4>
              </div>
            )}

            {/* Notifications List */}
            {selectedDate && (
              <div className="space-y-3">
                {notifications.length > 0 ? (
                  notifications.map((notification) => {
                    const IconComponent = getNotificationLucideIcon(
                      notification.iconKey
                    );
                    const hex =
                      NOTIFICATION_COLOR_HEX[
                        (notification.colorKey ??
                          "purple") as NotificationColorKey
                      ];
                    return (
                      <Card
                        key={notification.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => handleNotificationOpen(notification)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleNotificationOpen(notification);
                          }
                        }}
                        className="border border-gray-200 shadow-sm rounded-xl cursor-pointer transition-colors hover:bg-gray-50 dark:border-border dark:bg-muted/30 dark:hover:bg-zinc-800/60"
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 flex-1">
                              <IconComponent
                                className="w-5 h-5 flex-shrink-0"
                                style={{ color: hex }}
                              />
                              <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-semibold text-gray-900 truncate dark:text-zinc-100">
                                  {notification.header}
                                </h4>
                                <p className="text-xs text-gray-500 truncate dark:text-zinc-400">
                                  {notification.description}
                                </p>
                                {notification.course && (
                                  <p className="text-xs text-gray-400 mt-1 dark:text-zinc-500">
                                    {notification.course.title}
                                  </p>
                                )}
                                <p className="text-xs text-gray-400 mt-1 dark:text-zinc-500">
                                  {formatTime(notification.createdAt)}
                                </p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })
                ) : (
                  <div className="text-center py-4">
                    <p className="text-xs text-gray-500 dark:text-zinc-400">
                      لا توجد إشعارات لهذا اليوم
                    </p>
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
