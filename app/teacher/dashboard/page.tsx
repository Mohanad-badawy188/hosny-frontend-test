"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Plus,
  BookOpen,
  Users,
  DollarSign,
  TrendingUp,
  Edit,
  Trash2,
  Eye,
  Settings,
  LogOut,
  Upload,
  BarChart3,
  Calendar,
  MessageSquare,
  Clock,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function TeacherDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [showCreateCourse, setShowCreateCourse] = useState(false);

  useEffect(() => {
    // Get user from cookies
    const userCookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("user="))
      ?.split("=")[1];

    if (userCookie) {
      try {
        const userData = JSON.parse(decodeURIComponent(userCookie));
        setUser(userData);
      } catch (error) {
        console.error("Error parsing user cookie:", error);
        router.push("/login");
      }
    } else {
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    // Clear cookies
    document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push("/login");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  // Mock data - will be fetched from backend
  const teacherCourses = [
    {
      id: 1,
      title: "تطوير الحاسبات المتقدم",
      students: 45,
      revenue: "13,500 ريال",
      rating: 4.8,
      lessons: 12,
      status: "منشور",
      image: "/placeholder.svg?height=200&width=300&text=Course1",
    },
    {
      id: 2,
      title: "أساسيات البرمجة",
      students: 32,
      revenue: "9,600 ريال",
      rating: 4.9,
      lessons: 8,
      status: "منشور",
      image: "/placeholder.svg?height=200&width=300&text=Course2",
    },
  ];

  const stats = [
    {
      icon: BookOpen,
      title: "إجمالي الدورات",
      value: "2",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Users,
      title: "إجمالي الطلاب",
      value: "77",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: DollarSign,
      title: "إجمالي الأرباح",
      value: "23,100 ريال",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: TrendingUp,
      title: "معدل التقييم",
      value: "4.85",
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50"
      dir="rtl"
    >
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">ح</span>
              </div>
              <div className="mr-4">
                <h1 className="text-2xl font-bold text-gray-900">
                  لوحة تحكم المدرس
                </h1>
                <p className="text-sm text-gray-500">مرحباً {user.email}</p>
              </div>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="text-red-600 border-red-600 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 ml-2" />
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <BookOpen className="w-8 h-8 text-blue-600" />
                  <div className="mr-4">
                    <p className="text-2xl font-bold text-gray-900">12</p>
                    <p className="text-sm text-gray-500">الدورات النشطة</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Users className="w-8 h-8 text-green-600" />
                  <div className="mr-4">
                    <p className="text-2xl font-bold text-gray-900">248</p>
                    <p className="text-sm text-gray-500">إجمالي الطلاب</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <BarChart3 className="w-8 h-8 text-purple-600" />
                  <div className="mr-4">
                    <p className="text-2xl font-bold text-gray-900">94%</p>
                    <p className="text-sm text-gray-500">معدل الإنجاز</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <MessageSquare className="w-8 h-8 text-orange-600" />
                  <div className="mr-4">
                    <p className="text-2xl font-bold text-gray-900">23</p>
                    <p className="text-sm text-gray-500">رسائل جديدة</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Courses Management */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="w-5 h-5 ml-2" />
                  إدارة الدورات
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
                  <Plus className="w-4 h-4 ml-2" />
                  إنشاء دورة جديدة
                </Button>
                <Button variant="outline" className="w-full">
                  عرض جميع الدورات
                </Button>
                <Button variant="outline" className="w-full">
                  إدارة المحتوى
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Students & Communication */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="w-5 h-5 ml-2" />
                  الطلاب والتواصل
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full">
                  عرض قائمة الطلاب
                </Button>
                <Button variant="outline" className="w-full">
                  الرسائل والإشعارات
                </Button>
                <Button variant="outline" className="w-full">
                  تقييم الطلاب
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Schedule & Calendar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 ml-2" />
                  الجدول الزمني
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div>
                      <p className="font-medium">الرياضيات المتقدمة</p>
                      <p className="text-sm text-gray-500">الغد 10:00 ص</p>
                    </div>
                    <Clock className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium">الفيزياء النووية</p>
                      <p className="text-sm text-gray-500">الخميس 2:00 م</p>
                    </div>
                    <Clock className="w-4 h-4 text-green-600" />
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  عرض الجدول الكامل
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Settings & Profile */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="w-5 h-5 ml-2" />
                  الإعدادات والملف الشخصي
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full">
                  تحديث الملف الشخصي
                </Button>
                <Button variant="outline" className="w-full">
                  إعدادات الحساب
                </Button>
                <Button variant="outline" className="w-full">
                  التقارير والإحصائيات
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-r from-pink-500 to-purple-600 text-white border-0">
            <CardContent className="p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold mb-2">مرحباً د. أحمد!</h2>
                  <p className="text-pink-100 text-lg">
                    شارك معرفتك وساعد الطلاب على تحقيق أهدافهم
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold">77</div>
                  <div className="text-pink-100">طالب نشط</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Cards */}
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
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* My Courses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-800">دوراتي</h3>
            <Button variant="outline">
              <BarChart3 className="w-4 h-4 ml-2" />
              عرض التحليلات
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teacherCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="relative">
                    <img
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-green-500 text-white rounded-full px-3 py-1 text-sm font-bold">
                      {course.status}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-800 mb-2">
                      {course.title}
                    </h4>

                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                      <div>
                        <span className="text-gray-600">الطلاب: </span>
                        <span className="font-bold">{course.students}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">الدروس: </span>
                        <span className="font-bold">{course.lessons}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">التقييم: </span>
                        <span className="font-bold">{course.rating}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">الأرباح: </span>
                        <span className="font-bold text-green-600">
                          {course.revenue}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Eye className="w-4 h-4 ml-1" />
                        عرض
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Edit className="w-4 h-4 ml-1" />
                        تعديل
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {/* Add New Course Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setShowCreateCourse(true)}
              className="cursor-pointer"
            >
              <Card className="border-2 border-dashed border-gray-300 hover:border-pink-500 transition-all duration-300 h-full flex items-center justify-center min-h-[400px]">
                <CardContent className="text-center p-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Plus className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">
                    إنشاء دورة جديدة
                  </h4>
                  <p className="text-gray-600">
                    ابدأ في إنشاء دورة تدريبية جديدة وشارك معرفتك
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Create Course Modal */}
      {showCreateCourse && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              إنشاء دورة جديدة
            </h3>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  عنوان الدورة
                </label>
                <Input placeholder="أدخل عنوان الدورة" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  وصف الدورة
                </label>
                <textarea
                  className="w-full p-3 border border-gray-300 rounded-lg focus:border-pink-500 focus:ring-pink-500"
                  rows={4}
                  placeholder="أدخل وصف مفصل للدورة"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  سعر الدورة
                </label>
                <Input type="number" placeholder="السعر بالريال السعودي" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  صورة الدورة
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">
                    اسحب وأفلت الصورة هنا أو انقر للتحديد
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4 pt-4">
                <Button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                >
                  إنشاء الدورة
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowCreateCourse(false)}
                  className="flex-1"
                >
                  إلغاء
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
