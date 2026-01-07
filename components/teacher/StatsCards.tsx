"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, DollarSign, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { DashboardStats, getDashboardStats } from "@/server-actions/teacher";

export default function StatsCards() {
  const [statsData, setStatsData] = useState<DashboardStats>();
  useEffect(() => {
    const fetchStats = async () => {
      const stats = await getDashboardStats();
      console.log("stats", stats);
      setStatsData(stats);
    };
    fetchStats();
  }, []);
  console.log(statsData);
  const stats = [
    {
      icon: BookOpen,
      title: "إجمالي الدورات",
      value: statsData?.totalCourses,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      icon: Users,
      title: "إجمالي الطلاب",
      value: statsData?.totalEnrollments,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      icon: DollarSign,
      title: "إجمالي الأرباح",
      value: `${statsData?.totalRevenue ?? 0} ريال`,
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      icon: TrendingUp,
      title: "معدل التقييم",
      value: statsData?.averageRating?.toFixed(2) ?? (0).toFixed(2),
      color: "from-[#c44c6b] to-[#ad445f]",
    },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
    >
      {stats &&
        stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            whileHover={{ scale: 1.05 }}
            className="group cursor-pointer"
          >
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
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
                    <stat.icon
                      className="w-6 h-6 text-white"
                      strokeWidth={1.2}
                      fill="none"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
    </motion.div>
  );
}
