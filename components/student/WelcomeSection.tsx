"use client";

import { getUser, User } from "@/server-actions/auth";
import { useEffect, useState } from "react";
import { BookOpen, Award, Clock, TrendingUp, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getStudentStats, StudentStats } from "@/server-actions/student";

const motivationalSentences = [
  "كل درس تكمله يقربك من هدفك",
  "خطوة واحدة اليوم تصنع فرقا كبيرًا غدًا ابدأ اليوم...",
  "مستقبلك ينتظرك",
  "الاستمرار البسيط يصنع النجاح الكبير",
  "لا تنتظر الدافع ابدأ وسيأتي معك",
  "أنت أقرب مما تتخيل...",
  "أكمل، هذا يوم ممتاز لتتقدّم خطوة",
  "مستواك يتحسّن... لا تتوقف الآن",
  "هدفك أقرب مما تتصور"
];

export default function WelcomeSection() {
  const [user, setUser] = useState<User | null>(null);
  const [statsData, setStatsData] = useState<StudentStats>();
  const [randomSentence, setRandomSentence] = useState<string>("");
  
  useEffect(() => {
    // Select a random sentence on component mount
    const randomIndex = Math.floor(Math.random() * motivationalSentences.length);
    setRandomSentence(motivationalSentences[randomIndex]);
    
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
    <div className="mb-6">
      {/* Welcome Card */}
      <Card className="border-0 shadow-xl mb-8 overflow-hidden rounded-2xl" style={{ 
        background: 'linear-gradient(90deg, rgba(75, 21, 76, 0.85) 0%, rgba(122, 32, 86, 0.85) 45%, rgba(168, 47, 94, 0.85) 100%)',
      }}>
        <CardContent className="p-6 relative">
          {/* Star/Sparkle Graphic - Top Right */}
          <div className="absolute top-4 left-4">
            <Sparkles className="w-16 h-16 text-white opacity-80" />
          </div>

          {/* Content Container */}
          <div className="relative z-10">
            {/* Main Headline */}
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              {randomSentence || "طور مهاراتك مع الدورات التدريبية الاحترافية"}
            </h2>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card
            key={stat.title}
            className="border border-gray-100 shadow-sm bg-white rounded-2xl dark:border-border dark:bg-card"
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                {/* Icon on Left */}
                <div className="flex-shrink-0">
                  <stat.icon className="w-6 h-6" style={{ color: '#fda04a' }} />
                </div>
                
                {/* Text Content in Center */}
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 text-base font-bold truncate dark:text-zinc-100">
                    {stat.title}
                  </p>
                </div>
                
                {/* Number on Right */}
                <div className="flex-shrink-0">
                  <p className="text-black text-base font-normal dark:text-zinc-100">
                    {stat.value}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
