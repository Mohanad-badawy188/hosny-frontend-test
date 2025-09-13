"use client";

import { motion } from "framer-motion";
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          whileHover={{ scale: 1.05 }}
          className="group cursor-pointer"
        >
          <Card
            className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 ${
              !hasCourses && index > 0 ? "hidden md:block" : ""
            }`}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center`}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}
