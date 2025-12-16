"use client";

import { getUser, User } from "@/server-actions/auth";
import { useEffect, useState, useRef } from "react";
import { Bell, BookOpen, Award, Clock, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getStudentStats, StudentStats } from "@/server-actions/student";

export default function WelcomeSection() {
  const [user, setUser] = useState<User | null>(null);
  const [statsData, setStatsData] = useState<StudentStats>();
  const [notificationCount, setNotificationCount] = useState(1);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUser();
      setUser(user);
    };
    fetchUser();
    
    const fetchStats = async () => {
      const stats = await getStudentStats();
      setStatsData(stats);
    };
    fetchStats();
    
    // TODO: Fetch notifications from teacher
    // For now, setting a placeholder count
    setNotificationCount(1);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);
  
  const handleNotificationClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const stats = [
    {
      icon: BookOpen,
      title: "الدورات المسجلة",
      value: statsData?.enrolledCoursesCount ?? 0,
    },
    {
      icon: Award,
      title: "الدورات المكتملة",
      value: statsData?.completedCourses ?? 0,
    },
    {
      icon: TrendingUp,
      title: "الدورات الغير مكتملة",
      value: statsData?.coursesInProgress ?? 0,
    },
    {
      icon: Clock,
      title: "ساعات التعلم",
      value: statsData?.totalHoursCompleted ?? 0,
    },
  ];
  
  return (
    <div className="mb-10">
      {/* Welcome Card */}
      <Card className="border-0 shadow-xl mb-8 overflow-hidden" style={{ 
        background: 'linear-gradient(135deg, #c44c6b 0%, #ad445f 50%, #873b6f 100%)',
      }}>
        <CardContent className="p-8 relative">
          {/* Decorative overlay */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.2) 0%, transparent 50%)'
          }}></div>
          <div className="flex items-center justify-between flex-wrap gap-4 relative z-10">
            <div className="flex-1 min-w-[300px]">
              <h2 className="text-4xl font-bold mb-3 text-white drop-shadow-sm">
                مرحباً بك {user?.name || ''}!
              </h2>
              <p className="text-lg text-white/95 leading-relaxed drop-shadow-sm">
                كل درس تتقنه اليوم هو استثمار في مستقبلك. واصل التعلم، فالتقدم يبدأ من هنا!
              </p>
            </div>
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={handleNotificationClick}
                className="relative p-4 rounded-full hover:bg-white/15 transition-all duration-300 group"
                aria-label="الإشعارات"
              >
                <Bell 
                  className={`w-7 h-7 text-white transition-transform group-hover:scale-110 ${notificationCount > 0 ? 'animate-shake' : ''}`}
                  style={{
                    animation: notificationCount > 0 ? 'shake 3s ease-in-out infinite' : 'none'
                  }}
                />
                {notificationCount > 0 && (
                  <span 
                    className="absolute -top-1 -right-1 w-6 h-6 text-xs font-bold rounded-full flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: '#fda04a', color: '#000000' }}
                  >
                    {notificationCount > 9 ? '9+' : notificationCount}
                  </span>
                )}
              </button>
              
              {/* Dropdown */}
              {isDropdownOpen && (
                <div className="absolute left-0 top-full mt-3 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 max-h-96 overflow-y-auto">
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">الإشعارات</h3>
                    <div className="space-y-3">
                      {notificationCount > 0 ? (
                        <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                          <p className="text-sm font-medium text-gray-800">
                            لديك إشعار جديد من المدرس
                          </p>
                          <p className="text-xs text-gray-500 mt-2">منذ ساعة</p>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500 text-center py-8">
                          لا توجد إشعارات جديدة
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card
            key={stat.title}
            className="border-0 shadow-md hover:shadow-xl transition-all duration-300 bg-white group hover:-translate-y-1"
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-gray-500 text-sm mb-3 font-medium">{stat.title}</p>
                  <p className="text-4xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
                <div className="w-14 h-14 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow" style={{ backgroundColor: '#fda04a15' }}>
                  <stat.icon className="w-7 h-7" style={{ color: '#fda04a' }} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          25% { transform: translateX(-2px) rotate(-3deg); }
          50% { transform: translateX(0) rotate(0deg); }
          75% { transform: translateX(2px) rotate(3deg); }
        }
      `}</style>
    </div>
  );
}
