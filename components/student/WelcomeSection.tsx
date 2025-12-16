"use client";

import { getUser, User } from "@/server-actions/auth";
import { useEffect, useState } from "react";
import { BookOpen, Award, Clock, TrendingUp, Sparkles, MoreVertical } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getStudentStats, StudentStats } from "@/server-actions/student";

export default function WelcomeSection() {
  const [user, setUser] = useState<User | null>(null);
  const [statsData, setStatsData] = useState<StudentStats>();
  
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
  }, []);

  const stats = [
    {
      icon: BookOpen,
      title: "الدورات المسجلة",
      value: statsData?.enrolledCoursesCount ?? 0,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
    },
    {
      icon: Award,
      title: "الدورات المكتملة",
      value: statsData?.completedCourses ?? 0,
      iconBg: "bg-pink-100",
      iconColor: "text-pink-600",
    },
    {
      icon: TrendingUp,
      title: "الدورات الغير مكتملة",
      value: statsData?.coursesInProgress ?? 0,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      icon: Clock,
      title: "ساعات التعلم",
      value: statsData?.totalHoursCompleted ?? 0,
      iconBg: "bg-teal-100",
      iconColor: "text-teal-600",
    },
  ];
  
  return (
    <div className="mb-10">
      {/* Welcome Card */}
      <Card className="border-0 shadow-xl mb-8 overflow-hidden rounded-2xl" style={{ 
        background: 'linear-gradient(135deg, #5C2D80 0%, #7C3AED 50%, #8B5CF6 100%)',
      }}>
        <CardContent className="p-6 relative">
          {/* Star/Sparkle Graphic - Top Right */}
          <div className="absolute top-4 left-4">
            <Sparkles className="w-16 h-16 text-white opacity-80" />
          </div>

          {/* Content Container */}
          <div className="relative z-10">
            {/* Hi Name Label - Top Left */}
            <p className="text-base font-medium text-white/90 mb-4">
              هلا {user?.name || ''}
            </p>
            
            {/* Main Headline */}
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              طور مهاراتك مع الدورات التدريبية الاحترافية
            </h2>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card
            key={stat.title}
            className="border border-gray-100 shadow-sm bg-white rounded-2xl"
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                {/* Circular Icon on Left */}
                <div className={`w-12 h-12 rounded-full ${stat.iconBg} flex items-center justify-center flex-shrink-0`}>
                  <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
                
                {/* Text Content in Center */}
                <div className="flex-1 min-w-0">
                  <p className="text-gray-400 text-xs mb-1 font-normal">
                    {stat.value}
                  </p>
                  <p className="text-gray-900 text-sm font-bold truncate">
                    {stat.title}
                  </p>
                </div>
                
                {/* Vertical Ellipsis on Right */}
                <div className="flex-shrink-0">
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
