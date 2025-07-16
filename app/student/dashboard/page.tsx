"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen,
  Play,
  Clock,
  Star,
  Search,
  Filter,
  Settings,
  LogOut,
  ShoppingCart,
  Award,
  TrendingUp,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function StudentDashboard() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [profileSettings, setProfileSettings] = useState({
    firstName: "أحمد",
    lastName: "محمد",
    email: "ahmed@example.com",
    phone: "+966501234567",
    university: "جامعة الملك فهد",
    major: "علوم الحاسوب",
    year: "الثالث",
    bio: "طالب متحمس للتعلم والتطوير المستمر"
  });

  const handleLogout = () => {
    // Clear cookies
    document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push("/login");
  };

  const handleProfileChange = (field: string, value: string) => {
    setProfileSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveProfile = () => {
    // Here you would typically save to backend
    console.log("Saving profile:", profileSettings);
    // Simulate API call
    setTimeout(() => {
      alert("تم حفظ الإعدادات بنجاح!");
      setShowSettings(false);
    }, 1000);
  };

  const handleCancelSettings = () => {
    setShowSettings(false);
  };

  // Mock data - will be fetched from backend
  const enrolledCourses = [
    {
      id: 1,
      title: "تطوير الحاسبات المتقدم",
      instructor: "د. أحمد محمد",
      progress: 75,
      totalLessons: 12,
      completedLessons: 9,
      image: "/placeholder.svg?height=200&width=300&text=Course1",
      category: "تطوير البرمجيات",
      level: "متقدم",
      year: "الثالث",
    },
    {
      id: 2,
      title: "الرياضيات التطبيقية",
      instructor: "د. فاطمة أحمد",
      progress: 45,
      totalLessons: 15,
      completedLessons: 7,
      image: "/placeholder.svg?height=200&width=300&text=Course2",
      category: "الرياضيات",
      level: "متوسط",
      year: "الثالث",
    },
  ];

  const availableCourses = [
    {
      id: 3,
      title: "تطوير الحاسبات المتقدم - الجزء الثاني",
      instructor: "د. أحمد محمد",
      price: "399 ريال",
      rating: 4.8,
      students: "850",
      image: "/placeholder.svg?height=200&width=300&text=Course3",
      category: "تطوير البرمجيات",
      level: "متقدم",
      year: "الثالث",
    },
    {
      id: 4,
      title: "الرياضيات التطبيقية - الجزء الثاني",
      instructor: "د. فاطمة أحمد",
      price: "299 ريال",
      rating: 4.9,
      students: "720",
      image: "/placeholder.svg?height=200&width=300&text=Course4",
      category: "الرياضيات",
      level: "متوسط",
      year: "الثالث",
    },
    {
      id: 5,
      title: "أساسيات البرمجة للمبتدئين",
      instructor: "د. علي حسن",
      price: "199 ريال",
      rating: 4.7,
      students: "1.5k",
      image: "/placeholder.svg?height=200&width=300&text=Course5",
      category: "تطوير البرمجيات",
      level: "مبتدئ",
      year: "الأولى",
    },
    {
      id: 6,
      title: "الجبر الخطي التطبيقي",
      instructor: "د. سارة محمد",
      price: "349 ريال",
      rating: 4.6,
      students: "650",
      image: "/placeholder.svg?height=200&width=300&text=Course6",
      category: "الرياضيات",
      level: "متوسط",
      year: "الثانية",
    },
    {
      id: 7,
      title: "قواعد البيانات المتقدمة",
      instructor: "د. أحمد محمد",
      price: "449 ريال",
      rating: 4.9,
      students: "580",
      image: "/placeholder.svg?height=200&width=300&text=Course7",
      category: "تطوير البرمجيات",
      level: "متقدم",
      year: "الثالث",
    },
    {
      id: 8,
      title: "الإحصاء والاحتمالات",
      instructor: "د. فاطمة أحمد",
      price: "279 ريال",
      rating: 4.5,
      students: "890",
      image: "/placeholder.svg?height=200&width=300&text=Course8",
      category: "الرياضيات",
      level: "متوسط",
      year: "الثانية",
    },
  ];

  // Get student's enrolled course categories
  const getEnrolledCategories = () => {
    return [...new Set(enrolledCourses.map(course => course.category))];
  };

  // Filter available courses based on student's year and enrolled categories
  const getRecommendedCourses = () => {
    const studentYear = profileSettings.year;
    const enrolledCategories = getEnrolledCategories();
    
    return availableCourses.filter(course => {
      // Show courses that match student's year
      const yearMatch = course.year === studentYear;
      
      // Show courses from categories the student is already studying
      const categoryMatch = enrolledCategories.includes(course.category);
      
      // Show courses that are not already enrolled
      const notEnrolled = !enrolledCourses.some(enrolled => enrolled.id === course.id);
      
      return (yearMatch || categoryMatch) && notEnrolled;
    });
  };

  // Get all available categories, levels, and years for filter options
  const getAllCategories = () => {
    return [...new Set(availableCourses.map(course => course.category))];
  };

  const getAllLevels = () => {
    return [...new Set(availableCourses.map(course => course.level))];
  };

  const getAllYears = () => {
    return [...new Set(availableCourses.map(course => course.year))];
  };

  // Filter and search recommended courses
  const getFilteredRecommendedCourses = () => {
    let filtered = getRecommendedCourses();

    // Search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory) {
      filtered = filtered.filter(course => course.category === selectedCategory);
    }

    // Level filter
    if (selectedLevel) {
      filtered = filtered.filter(course => course.level === selectedLevel);
    }

    // Year filter
    if (selectedYear) {
      filtered = filtered.filter(course => course.year === selectedYear);
    }

    return filtered;
  };

  // Get filtered recommended courses
  const recommendedCourses = getFilteredRecommendedCourses();

  // Clear all filters
  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSelectedLevel("");
    setSelectedYear("");
  };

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
              <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden">
                <img 
                  src="/logoo.png" 
                  alt="Logo" 
                  className="w-full h-full object-cover scale-150"
                />
              </div>
              <div className="mr-4">
                <h1 className="text-2xl font-bold text-gray-900">
                  لوحة تحكم الطالب
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                className="text-gray-600 border-gray-600 hover:bg-gray-50"
                onClick={() => setShowSettings(true)}
              >
                <Settings className="w-4 h-4 ml-2" />
                الإعدادات
              </Button>
              <Button
                variant="outline"
                className="text-red-600 border-red-600 hover:bg-red-50"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4 ml-2" />
                تسجيل الخروج
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] text-white border-0">
            <CardContent className="p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold mb-2">مرحباً بك، أحمد!</h2>
                  <p className="text-pink-100 text-lg">
                    استمر في رحلتك التعليمية وحقق أهدافك
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold">75%</div>
                  <div className="text-pink-100">معدل الإنجاز</div>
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
          {[
            {
              icon: BookOpen,
              title: "الدورات المسجلة",
              value: "2",
              color: "from-[#c44c6b] to-[#ad445f]",
            },
            {
              icon: Award,
              title: "الشهادات",
              value: "1",
              color: "from-[#c44c6b] to-[#ad445f]",
            },
            {
              icon: Clock,
              title: "ساعات التعلم",
              value: "45",
              color: "from-[#c44c6b] to-[#ad445f]",
            },
            {
              icon: TrendingUp,
              title: "معدل التقدم",
              value: "75%",
              color: "from-[#c44c6b] to-[#ad445f]",
            },
          ].map((stat, index) => (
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
          <h3 className="text-2xl font-bold text-gray-800 mb-6">دوراتي</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {enrolledCourses.map((course, index) => (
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
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className="text-sm font-bold text-[#c44c6b]">
                        {course.progress}%
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-800 mb-2">
                      {course.title}
                    </h4>
                    <p className="text-gray-600 mb-4">{course.instructor}</p>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>
                          {course.completedLessons} من {course.totalLessons}{" "}
                          دروس
                        </span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                                              <div
                        className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] h-2 rounded-full transition-all duration-300"
                        style={{ width: `${course.progress}%` }}
                      />
                      </div>
                    </div>

                    <Button 
                      className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b]"
                      onClick={() => router.push(`/student/course/${course.id}`)}
                    >
                      <Play className="w-4 h-4 ml-2" />
                      متابعة التعلم
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Available Courses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800">
                الدورات الموصى بها
              </h3>
              <p className="text-gray-600 text-sm mt-1">
                بناءً على سنتك الدراسية ({profileSettings.year}) والتخصصات المسجلة
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="البحث عن دورة..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10 w-64"
                />
              </div>
              <Button 
                variant="outline"
                onClick={() => setShowFilter(true)}
                className={selectedCategory || selectedLevel || selectedYear ? "border-[#c44c6b] text-[#c44c6b]" : ""}
              >
                <Filter className="w-4 h-4 ml-2" />
                تصفية
                {(selectedCategory || selectedLevel || selectedYear) && (
                  <span className="mr-1 bg-[#c44c6b] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {(selectedCategory ? 1 : 0) + (selectedLevel ? 1 : 0) + (selectedYear ? 1 : 0)}
                  </span>
                )}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedCourses.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <div className="text-gray-500 mb-4">
                  <Search className="w-16 h-16 mx-auto text-gray-300" />
                </div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  لا توجد دورات مطابقة
                </h3>
                <p className="text-gray-500 mb-4">
                  جرب تغيير معايير البحث أو التصفية
                </p>
                <Button 
                  onClick={clearFilters}
                  variant="outline"
                  className="text-[#c44c6b] border-[#c44c6b] hover:bg-[#c44c6b] hover:text-white"
                >
                  مسح جميع التصفية
                </Button>
              </div>
            ) : (
              recommendedCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="relative">
                    <img
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className="text-sm font-bold text-green-600">
                        {course.price}
                      </span>
                    </div>
                    {/* Recommendation Badge */}
                    <div className="absolute top-4 left-4">
                      {course.year === profileSettings.year && (
                        <span className="bg-[#c44c6b] text-white text-xs px-2 py-1 rounded-full">
                          نفس السنة
                        </span>
                      )}
                      {getEnrolledCategories().includes(course.category) && (
                        <span className="bg-[#a4a4ac] text-white text-xs px-2 py-1 rounded-full mt-1 block">
                          {course.category}
                        </span>
                      )}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-800 mb-2">
                      {course.title}
                    </h4>
                    <p className="text-gray-600 mb-2">{course.instructor}</p>
                    <div className="flex items-center space-x-2 space-x-reverse mb-4">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {course.level}
                      </span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {course.year}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-gray-600">
                          {course.rating}
                        </span>
                      </div>
                      <span className="text-sm text-gray-600">
                        {course.students} طالب
                      </span>
                    </div>

                    <Button 
                      className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b]"
                      onClick={() => router.push(`/student/course/${course.id}`)}
                    >
                      <ShoppingCart className="w-4 h-4 ml-2" />
                      شراء الدورة
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))
            )}
          </div>
        </motion.div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto" dir="rtl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">
                إعدادات الملف الشخصي
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCancelSettings}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                    الاسم الأول *
                  </Label>
                  <Input
                    id="firstName"
                    placeholder="أدخل الاسم الأول"
                    value={profileSettings.firstName}
                    onChange={(e) => handleProfileChange('firstName', e.target.value)}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                    اسم العائلة *
                  </Label>
                  <Input
                    id="lastName"
                    placeholder="أدخل اسم العائلة"
                    value={profileSettings.lastName}
                    onChange={(e) => handleProfileChange('lastName', e.target.value)}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    البريد الإلكتروني *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="أدخل البريد الإلكتروني"
                    value={profileSettings.email}
                    onChange={(e) => handleProfileChange('email', e.target.value)}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    رقم الهاتف
                  </Label>
                  <Input
                    id="phone"
                    placeholder="أدخل رقم الهاتف"
                    value={profileSettings.phone}
                    onChange={(e) => handleProfileChange('phone', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="university" className="block text-sm font-medium text-gray-700 mb-2">
                    الجامعة
                  </Label>
                  <Input
                    id="university"
                    placeholder="أدخل اسم الجامعة"
                    value={profileSettings.university}
                    onChange={(e) => handleProfileChange('university', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="major" className="block text-sm font-medium text-gray-700 mb-2">
                    التخصص
                  </Label>
                  <Input
                    id="major"
                    placeholder="أدخل التخصص"
                    value={profileSettings.major}
                    onChange={(e) => handleProfileChange('major', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-2">
                    السنة الدراسية
                  </Label>
                  <select
                    id="year"
                    value={profileSettings.year}
                    onChange={(e) => handleProfileChange('year', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#c44c6b] focus:border-transparent"
                  >
                    <option value="الأولى">الأولى</option>
                    <option value="الثانية">الثانية</option>
                    <option value="الثالث">الثالث</option>
                    <option value="الرابعة">الرابعة</option>
                    <option value="الخامسة">الخامسة</option>
                  </select>
                </div>
              </div>

              <div>
                <Label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">
                  نبذة شخصية
                </Label>
                <Textarea
                  id="bio"
                  placeholder="اكتب نبذة مختصرة عن نفسك"
                  value={profileSettings.bio}
                  onChange={(e) => handleProfileChange('bio', e.target.value)}
                  rows={4}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 space-x-reverse pt-4">
                <Button
                  onClick={handleSaveProfile}
                  disabled={!profileSettings.firstName || !profileSettings.lastName || !profileSettings.email}
                  className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] disabled:opacity-50"
                >
                  حفظ الإعدادات
                </Button>
                <Button onClick={handleCancelSettings} variant="outline">
                  إلغاء
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter Modal */}
      {showFilter && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto" dir="rtl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">
                تصفية الدورات
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowFilter(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-6">
              {/* Category Filter */}
              <div>
                <Label className="block text-sm font-medium text-gray-700 mb-2">
                  التخصص
                </Label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#c44c6b] focus:border-transparent"
                >
                  <option value="">جميع التخصصات</option>
                  {getAllCategories().map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              {/* Level Filter */}
              <div>
                <Label className="block text-sm font-medium text-gray-700 mb-2">
                  المستوى
                </Label>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#c44c6b] focus:border-transparent"
                >
                  <option value="">جميع المستويات</option>
                  {getAllLevels().map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              {/* Year Filter */}
              <div>
                <Label className="block text-sm font-medium text-gray-700 mb-2">
                  السنة الدراسية
                </Label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#c44c6b] focus:border-transparent"
                >
                  <option value="">جميع السنوات</option>
                  {getAllYears().map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 space-x-reverse pt-4">
                <Button
                  onClick={() => setShowFilter(false)}
                  className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b]"
                >
                  تطبيق التصفية
                </Button>
                <Button 
                  onClick={clearFilters}
                  variant="outline"
                  className="text-red-600 border-red-600 hover:bg-red-50"
                >
                  مسح التصفية
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
