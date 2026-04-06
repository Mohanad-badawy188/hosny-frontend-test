"use client";

import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Award, Clock, TrendingUp } from "lucide-react";
import { getStudentStats, StudentStats } from "@/server-actions/student";
import { useEffect, useState } from "react";

export default function StatsCards() {
  // Stats data
  const [statsData, setStatsData] = useState<StudentStats>();
  useEffect(() => {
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
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      icon: Award,
      title: "الدورات المكتملة",
      value: statsData?.completedCourses ?? 0,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      icon: TrendingUp,
      title: "الدورات الغير مكتملة",
      value: statsData?.coursesInProgress ?? 0,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      icon: Clock,
      title: "ساعات التعلم",
      value: statsData?.totalHoursCompleted ?? 0,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
  ];
  const hasCourses = (statsData?.enrolledCoursesCount ?? 0) > 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div
          key={stat.title}
          className="group cursor-pointer"
        >
          <Card
            className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 dark:bg-card dark:border dark:border-border ${
              !hasCourses && index > 0 ? "hidden md:block" : ""
            }`}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-base dark:text-zinc-400">{stat.title}</p>
                  <p className="text-4xl font-bold text-gray-800 dark:text-zinc-100">
                    {stat.value}
                  </p>
                </div>
                <stat.icon className="w-10 h-10" style={{ color: '#fda04a' }} />
              </div>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  );
}
