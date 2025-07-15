"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Dialog } from "@/components/ui/dialog";

export default function TeacherDashboard() {
  const router = useRouter();
  const [showCreateCourse, setShowCreateCourse] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [courseImage, setCourseImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editCourseData, setEditCourseData] = useState<any>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteCourseId, setDeleteCourseId] = useState<number | null>(null);

  const [courseForm, setCourseForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    duration: "",
    level: "مبتدئ",
  });

  // Mock data - will be fetched from backend
  const [teacherCourses, setTeacherCourses] = useState([
    {
      id: 1,
      title: "تطوير الحاسبات المتقدم",
      students: 45,
      revenue: "13,500 ريال",
      rating: 4.8,
      lessons: 12,
      status: "منشور-مؤكد",
      image: "/placeholder.svg?height=200&width=300&text=Course1",
    },
    {
      id: 2,
      title: "أساسيات البرمجة",
      students: 32,
      revenue: "9,600 ريال",
      rating: 4.9,
      lessons: 8,
      status: "منشور-غير مؤكد",
      image: "/placeholder.svg?height=200&width=300&text=Course2",
    },
    {
      id: 3,
      title: "الرياضيات التطبيقية",
      students: 0,
      revenue: "0 ريال",
      rating: 0,
      lessons: 5,
      status: "مسودة",
      image: "/placeholder.svg?height=200&width=300&text=Course3",
    },
  ]);

  const stats = [
    {
      icon: BookOpen,
      title: "إجمالي الدورات",
      value: "2",
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      icon: Users,
      title: "إجمالي الطلاب",
      value: "77",
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      icon: DollarSign,
      title: "إجمالي الأرباح",
      value: "23,100 ريال",
      color: "from-[#c44c6b] to-[#ad445f]",
    },
    {
      icon: TrendingUp,
      title: "معدل التقييم",
      value: "4.85",
      color: "from-[#c44c6b] to-[#ad445f]",
    },
  ];

  const handleLogout = () => {
    // Clear cookies
    document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push("/login");
  };

  const handleCreateCourse = () => {
    setShowCreateCourse(true);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setCourseImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setCourseImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  const handleSubmitCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create new course object with draft status
      const newCourse = {
        id: Date.now(),
        title: courseForm.title,
        students: 0,
        revenue: "0 ريال",
        rating: 0,
        lessons: 0,
        status: "مسودة", // Always creates as draft
        image: imagePreview || "/placeholder.svg?height=200&width=300&text=NewCourse",
        description: courseForm.description,
        price: courseForm.price,
        category: courseForm.category,
        duration: courseForm.duration,
        level: courseForm.level,
        subtitle: courseForm.description,
        tags: [courseForm.category, courseForm.level],
        banner: "/placeholder.svg?height=300&width=1200",
      };

      // Add new course to the courses list
      setTeacherCourses(prevCourses => [newCourse, ...prevCourses]);
      
      // Store in localStorage for persistence
      const storedCourses = JSON.parse(localStorage.getItem('teacherCourses') || '[]');
      const updatedCourses = [newCourse, ...storedCourses];
      localStorage.setItem('teacherCourses', JSON.stringify(updatedCourses));
      
      // Reset form
      setCourseForm({
        title: "",
        description: "",
        price: "",
        category: "",
        duration: "",
        level: "مبتدئ",
      });
      setCourseImage(null);
      setImagePreview("");
      setShowCreateCourse(false);
      
      // Show success message
      alert("تم إنشاء الدورة بنجاح! الدورة الآن في حالة المسودة");
      
    } catch (error) {
      console.error("Error creating course:", error);
      alert("حدث خطأ أثناء إنشاء الدورة");
    } finally {
      setIsCreating(false);
    }
  };

  const resetForm = () => {
    setCourseForm({
      title: "",
      description: "",
      price: "",
      category: "",
      duration: "",
      level: "مبتدئ",
    });
    setCourseImage(null);
    setImagePreview("");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "مسودة":
        return "bg-gradient-to-r from-[#e9e9e8] to-[#d1d1d0]";
      case "منشور-غير مؤكد":
        return "bg-gradient-to-r from-[#a4a4ac] to-[#8a8a92]";
      case "منشور-مؤكد":
        return "bg-gradient-to-r from-[#c44c6b] to-[#ad445f]";
      default:
        return "bg-gray-500";
    }
  };

  const getCoursesByStatus = (status: string) => {
    return teacherCourses.filter(course => course.status === status);
  };

  const handleSubmitForReview = async (courseId: number) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update course status in state
      setTeacherCourses(prevCourses => 
        prevCourses.map(course => 
          course.id === courseId 
            ? { ...course, status: "منشور-غير مؤكد" }
            : course
        )
      );
      
      // Update in localStorage
      const storedCourses = JSON.parse(localStorage.getItem('teacherCourses') || '[]');
      const updatedStoredCourses = storedCourses.map((course: any) => 
        course.id === courseId 
          ? { ...course, status: "منشور-غير مؤكد" }
          : course
      );
      localStorage.setItem('teacherCourses', JSON.stringify(updatedStoredCourses));
      
      // Show success message
      alert("تم إرسال الدورة للمراجعة بنجاح! ستتم مراجعتها من قبل الإدارة قريباً");
      
    } catch (error) {
      console.error("Error submitting course for review:", error);
      alert("حدث خطأ أثناء إرسال الدورة للمراجعة");
    }
  };

  // Edit course handlers
  const handleEditCourse = (course: any) => {
    setEditCourseData({ ...course });
    setShowEditModal(true);
  };

  const handleEditCourseChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setEditCourseData({ ...editCourseData, [e.target.name]: e.target.value });
  };

  const handleEditCourseSave = () => {
    setTeacherCourses(prevCourses => prevCourses.map(c => c.id === editCourseData.id ? { ...c, ...editCourseData } : c));
    // Update localStorage
    const storedCourses = JSON.parse(localStorage.getItem('teacherCourses') || '[]');
    const updatedStoredCourses = storedCourses.map((c: any) => c.id === editCourseData.id ? { ...c, ...editCourseData } : c);
    localStorage.setItem('teacherCourses', JSON.stringify(updatedStoredCourses));
    setShowEditModal(false);
  };

  // Delete course handlers
  const handleDeleteCourse = (courseId: number) => {
    setDeleteCourseId(courseId);
    setShowDeleteConfirm(true);
  };

  const confirmDeleteCourse = () => {
    setTeacherCourses(prevCourses => prevCourses.filter(c => c.id !== deleteCourseId));
    // Update localStorage
    const storedCourses = JSON.parse(localStorage.getItem('teacherCourses') || '[]');
    const updatedStoredCourses = storedCourses.filter((c: any) => c.id !== deleteCourseId);
    localStorage.setItem('teacherCourses', JSON.stringify(updatedStoredCourses));
    setShowDeleteConfirm(false);
    setDeleteCourseId(null);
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
                  لوحة تحكم المدرس
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                onClick={handleCreateCourse}
                className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
              >
                <Plus className="w-4 h-4 ml-2" />
                إنشاء دورة جديدة
              </Button>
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
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Courses Management */}

        </div>

        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] text-white border-0">
            <CardContent className="p-8">
                <div>
                  <h2 className="text-3xl font-bold mb-2">مرحباً د. أحمد!</h2>
                  <p className="text-pink-100 text-lg">
                    شارك معرفتك وساعد الطلاب على تحقيق أهدافهم
                  </p>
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

          <Tabs defaultValue="all" className="w-full" dir="rtl">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="all">جميع الدورات</TabsTrigger>
              <TabsTrigger value="draft">مسودة</TabsTrigger>
              <TabsTrigger value="published-not-confirmed">منشور-غير مؤكد</TabsTrigger>
              <TabsTrigger value="published-confirmed">منشور-مؤكد</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-0">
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
                        <div className={`absolute top-4 right-4 ${getStatusColor(course.status)} text-white rounded-full px-3 py-1 text-sm font-bold`}>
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

                        <div className="space-y-2">
                          {course.status === "مسودة" && (
                            <Button 
                              size="sm" 
                              className="w-full bg-gradient-to-r from-[#5c5c73] to-[#4a4a5c] hover:from-[#4a4a5c] hover:to-[#5c5c73] text-white"
                              onClick={() => handleSubmitForReview(course.id)}
                            >
                              <Upload className="w-4 h-4 ml-1" />
                              إرسال للمراجعة
                            </Button>
                          )}
                          <div className="flex items-center space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="flex-1"
                              onClick={() => router.push(`/teacher/course/${course.id}`)}
                            >
                              <Eye className="w-4 h-4 ml-1" />
                              عرض
                            </Button>
                            <Button size="sm" variant="outline" className="flex-1" onClick={() => handleEditCourse(course)}>
                              <Edit className="w-4 h-4 ml-1" />
                              تعديل
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-red-600 hover:text-red-700"
                              onClick={() => handleDeleteCourse(course.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="draft" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getCoursesByStatus("مسودة").map((course, index) => (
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
                        <div className={`absolute top-4 right-4 ${getStatusColor(course.status)} text-white rounded-full px-3 py-1 text-sm font-bold`}>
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

                        <div className="space-y-2">
                          {course.status === "مسودة" && (
                            <Button 
                              size="sm" 
                              className="w-full bg-gradient-to-r from-[#5c5c73] to-[#4a4a5c] hover:from-[#4a4a5c] hover:to-[#5c5c73] text-white"
                              onClick={() => handleSubmitForReview(course.id)}
                            >
                              <Upload className="w-4 h-4 ml-1" />
                              إرسال للمراجعة
                            </Button>
                          )}
                          <div className="flex items-center space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="flex-1"
                              onClick={() => router.push(`/teacher/course/${course.id}`)}
                            >
                              <Eye className="w-4 h-4 ml-1" />
                              عرض
                            </Button>
                            <Button size="sm" variant="outline" className="flex-1" onClick={() => handleEditCourse(course)}>
                              <Edit className="w-4 h-4 ml-1" />
                              تعديل
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-red-600 hover:text-red-700"
                              onClick={() => handleDeleteCourse(course.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="published-not-confirmed" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getCoursesByStatus("منشور-غير مؤكد").map((course, index) => (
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
                        <div className={`absolute top-4 right-4 ${getStatusColor(course.status)} text-white rounded-full px-3 py-1 text-sm font-bold`}>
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
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="flex-1"
                            onClick={() => router.push(`/teacher/course/${course.id}`)}
                          >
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
                  onClick={handleCreateCourse}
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
            </TabsContent>

            <TabsContent value="published-confirmed" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getCoursesByStatus("منشور-مؤكد").map((course, index) => (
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
                        <div className={`absolute top-4 right-4 ${getStatusColor(course.status)} text-white rounded-full px-3 py-1 text-sm font-bold`}>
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
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="flex-1"
                            onClick={() => router.push(`/teacher/course/${course.id}`)}
                          >
                        <Eye className="w-4 h-4 ml-1" />
                        عرض
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1" onClick={() => handleEditCourse(course)}>
                        <Edit className="w-4 h-4 ml-1" />
                        تعديل
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDeleteCourse(course.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>

      {/* Create Course Modal */}
      {showCreateCourse && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            dir="rtl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">
              إنشاء دورة جديدة
            </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowCreateCourse(false);
                  resetForm();
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <form onSubmit={handleSubmitCourse} className="space-y-6">
              <div>
                <Label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  عنوان الدورة *
                </Label>
                <Input
                  id="title"
                  value={courseForm.title}
                  onChange={(e) => setCourseForm({...courseForm, title: e.target.value})}
                  placeholder="أدخل عنوان الدورة"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  وصف الدورة *
                </Label>
                <Textarea
                  id="description"
                  value={courseForm.description}
                  onChange={(e) => setCourseForm({...courseForm, description: e.target.value})}
                  rows={4}
                  placeholder="أدخل وصف مفصل للدورة"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                    سعر الدورة (ريال) *
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    value={courseForm.price}
                    onChange={(e) => setCourseForm({...courseForm, price: e.target.value})}
                    placeholder="السعر بالريال السعودي"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                    التصنيف
                  </Label>
                  <Input
                    id="category"
                    value={courseForm.category}
                    onChange={(e) => setCourseForm({...courseForm, category: e.target.value})}
                    placeholder="مثال: البرمجة، الرياضيات"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-2">
                    مدة الدورة
                  </Label>
                  <Input
                    id="duration"
                    value={courseForm.duration}
                    onChange={(e) => setCourseForm({...courseForm, duration: e.target.value})}
                    placeholder="مثال: 8 ساعات"
                />
              </div>

              <div>
                  <Label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-2">
                    مستوى الدورة
                  </Label>
                  <select
                    id="level"
                    value={courseForm.level}
                    onChange={(e) => setCourseForm({...courseForm, level: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:border-pink-500 focus:ring-pink-500"
                  >
                    <option value="مبتدئ">مبتدئ</option>
                    <option value="متوسط">متوسط</option>
                    <option value="متقدم">متقدم</option>
                  </select>
                </div>
              </div>

              <div>
                <Label className="block text-sm font-medium text-gray-700 mb-2">
                  صورة الدورة
                </Label>
                <div
                  className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-300 ${
                    imagePreview 
                      ? 'border-green-300 bg-green-50' 
                      : 'border-gray-300 hover:border-pink-500'
                  }`}
                  onDrop={handleImageDrop}
                  onDragOver={handleDragOver}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {imagePreview ? (
                    <div className="space-y-4">
                      <img
                        src={imagePreview}
                        alt="Course preview"
                        className="w-32 h-32 object-cover rounded-lg mx-auto"
                      />
                      <p className="text-green-600 font-medium">تم تحميل الصورة بنجاح</p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setCourseImage(null);
                          setImagePreview("");
                        }}
                      >
                        تغيير الصورة
                      </Button>
                    </div>
                  ) : (
                    <div>
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600 mb-2">
                    اسحب وأفلت الصورة هنا أو انقر للتحديد
                  </p>
                      <p className="text-sm text-gray-500">
                        PNG, JPG حتى 5MB
                      </p>
                    </div>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={isCreating}
                  className="flex-1 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] disabled:opacity-50"
                >
                  {isCreating ? "جاري الإنشاء..." : "إنشاء الدورة"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowCreateCourse(false);
                    resetForm();
                  }}
                  className="flex-1"
                  disabled={isCreating}
                >
                  إلغاء
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
      {/* Edit Course Modal */}
      {showEditModal && editCourseData && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto" dir="rtl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">تعديل الدورة</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowEditModal(false)} className="text-gray-500 hover:text-gray-700">
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="space-y-6">
              <div>
                <Label htmlFor="edit-title">عنوان الدورة *</Label>
                <Input id="edit-title" name="title" value={editCourseData.title} onChange={handleEditCourseChange} required />
              </div>
              <div>
                <Label htmlFor="edit-description">وصف الدورة *</Label>
                <Textarea id="edit-description" name="description" value={editCourseData.description} onChange={handleEditCourseChange} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-category">التصنيف *</Label>
                  <Input id="edit-category" name="category" value={editCourseData.category} onChange={handleEditCourseChange} required />
                </div>
                <div>
                  <Label htmlFor="edit-duration">المدة *</Label>
                  <Input id="edit-duration" name="duration" value={editCourseData.duration} onChange={handleEditCourseChange} required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-price">السعر *</Label>
                  <Input id="edit-price" name="price" value={editCourseData.price} onChange={handleEditCourseChange} required />
                </div>
                <div>
                  <Label htmlFor="edit-level">المستوى *</Label>
                  <Input id="edit-level" name="level" value={editCourseData.level} onChange={handleEditCourseChange} required />
                </div>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse pt-4">
                <Button onClick={handleEditCourseSave} className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] disabled:opacity-50">حفظ التعديلات</Button>
                <Button onClick={() => setShowEditModal(false)} variant="outline">إلغاء</Button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full" dir="rtl">
            <h3 className="text-xl font-bold mb-4">تأكيد حذف الدورة</h3>
            <p className="mb-6">هل أنت متأكد أنك تريد حذف هذه الدورة؟ لا يمكن التراجع عن هذا الإجراء.</p>
            <div className="flex items-center space-x-3 space-x-reverse">
              <Button onClick={confirmDeleteCourse} className="bg-red-600 hover:bg-red-700 text-white">حذف</Button>
              <Button onClick={() => setShowDeleteConfirm(false)} variant="outline">إلغاء</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
