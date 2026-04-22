"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, BookOpen, Users, DollarSign, TrendingUp, LogOut, CheckCircle, XCircle, Eye, Edit, Trash2, UserPlus, Mail, Phone, GraduationCap, Calendar } from "lucide-react";
import { useRouter } from "next/navigation";
import AnnouncementBarSettings from "@/components/admin/AnnouncementBarSettings";

// Mock data for demonstration
const mockCourses = [
  {
    id: 1,
    title: "تطوير الحاسبات المتقدم",
    instructor: "د. أحمد محمد",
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
    instructor: "د. علي حسن",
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
    instructor: "د. فاطمة أحمد",
    students: 0,
    revenue: "0 ريال",
    rating: 0,
    lessons: 5,
    status: "مسودة",
    image: "/placeholder.svg?height=200&width=300&text=Course3",
  },
];

const mockStudents = [
  {
    id: 1,
    name: "أحمد محمد علي",
    email: "ahmed.mohamed@student.edu",
    phone: "+966501234567",
    university: "جامعة الملك فهد",
    department: "علوم الحاسوب",
    joinDate: "2023-09-15",
    status: "نشط",
    coursesEnrolled: 3,
    totalSpent: "2,400 ريال",
    lastLogin: "2024-01-15",
    image: "/placeholder-user.jpg"
  },
  {
    id: 2,
    name: "فاطمة أحمد حسن",
    email: "fatima.ahmed@student.edu",
    phone: "+966502345678",
    university: "جامعة الملك عبدالله",
    department: "هندسة البرمجيات",
    joinDate: "2023-10-20",
    status: "نشط",
    coursesEnrolled: 2,
    totalSpent: "1,800 ريال",
    lastLogin: "2024-01-14",
    image: "/placeholder-user.jpg"
  },
  {
    id: 3,
    name: "علي حسن محمد",
    email: "ali.hassan@student.edu",
    phone: "+966503456789",
    university: "جامعة الملك سعود",
    department: "الرياضيات",
    joinDate: "2023-11-05",
    status: "غير نشط",
    coursesEnrolled: 1,
    totalSpent: "600 ريال",
    lastLogin: "2023-12-20",
    image: "/placeholder-user.jpg"
  },
  {
    id: 4,
    name: "سارة محمد علي",
    email: "sara.mohamed@student.edu",
    phone: "+966504567890",
    university: "جامعة الملك فهد",
    department: "نظم المعلومات",
    joinDate: "2023-12-10",
    status: "نشط",
    coursesEnrolled: 4,
    totalSpent: "3,200 ريال",
    lastLogin: "2024-01-15",
    image: "/placeholder-user.jpg"
  },
  {
    id: 5,
    name: "محمد علي أحمد",
    email: "mohamed.ali@student.edu",
    phone: "+966505678901",
    university: "جامعة الملك عبدالله",
    department: "علوم الحاسوب",
    joinDate: "2024-01-05",
    status: "نشط",
    coursesEnrolled: 1,
    totalSpent: "800 ريال",
    lastLogin: "2024-01-15",
    image: "/placeholder-user.jpg"
  },
  {
    id: 6,
    name: "نورا أحمد محمد",
    email: "nora.ahmed@student.edu",
    phone: "+966506789012",
    university: "جامعة الملك سعود",
    department: "هندسة البرمجيات",
    joinDate: "2023-08-15",
    status: "غير نشط",
    coursesEnrolled: 2,
    totalSpent: "1,600 ريال",
    lastLogin: "2023-11-30",
    image: "/placeholder-user.jpg"
  }
];

const mockTeachers = [
  {
    id: 1,
    name: "د. أحمد محمد",
    email: "ahmed.mohamed@university.edu",
    phone: "+966501234567",
    specialization: "تطوير البرمجيات",
    university: "جامعة الملك فهد",
    department: "علوم الحاسوب",
    joinDate: "2023-01-15",
    status: "مؤكد",
    coursesCount: 3,
    studentsCount: 77,
    totalRevenue: "23,100 ريال",
    rating: 4.8,
    image: "/placeholder-user.jpg",
    bio: "دكتور في علوم الحاسوب مع خبرة 10 سنوات في تطوير البرمجيات والذكاء الاصطناعي"
  },
  {
    id: 2,
    name: "د. علي حسن",
    email: "ali.hassan@university.edu",
    phone: "+966502345678",
    specialization: "تطوير البرمجيات",
    university: "جامعة الملك عبدالله",
    department: "هندسة البرمجيات",
    joinDate: "2023-03-20",
    status: "مؤكد",
    coursesCount: 2,
    studentsCount: 45,
    totalRevenue: "15,200 ريال",
    rating: 4.9,
    image: "/placeholder-user.jpg",
    bio: "مدرس متخصص في أساسيات البرمجة وتطوير التطبيقات"
  },
  {
    id: 3,
    name: "د. فاطمة أحمد",
    email: "fatima.ahmed@university.edu",
    phone: "+966503456789",
    specialization: "الرياضيات",
    university: "جامعة الملك سعود",
    department: "الرياضيات التطبيقية",
    joinDate: "2023-06-10",
    status: "في انتظار التأكيد",
    coursesCount: 1,
    studentsCount: 0,
    totalRevenue: "0 ريال",
    rating: 0,
    image: "/placeholder-user.jpg",
    bio: "دكتورة في الرياضيات التطبيقية مع خبرة في تدريس الرياضيات للطلاب"
  },
  {
    id: 4,
    name: "د. سارة محمد",
    email: "sara.mohamed@university.edu",
    phone: "+966504567890",
    specialization: "قواعد البيانات",
    university: "جامعة الملك فهد",
    department: "نظم المعلومات",
    joinDate: "2023-08-05",
    status: "في انتظار التأكيد",
    coursesCount: 0,
    studentsCount: 0,
    totalRevenue: "0 ريال",
    rating: 0,
    image: "/placeholder-user.jpg",
    bio: "متخصصة في قواعد البيانات ونظم إدارة المعلومات"
  }
];

export default function AdminDashboard() {
  const router = useRouter();
  const [courses, setCourses] = useState(mockCourses);
  const [teachers, setTeachers] = useState(mockTeachers);
  const [students, setStudents] = useState(mockStudents);
  const [tab, setTab] = useState("all");
  const [studentSearch, setStudentSearch] = useState("");

  // Filter students based on search
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
    student.email.toLowerCase().includes(studentSearch.toLowerCase()) ||
    student.university.toLowerCase().includes(studentSearch.toLowerCase()) ||
    student.department.toLowerCase().includes(studentSearch.toLowerCase())
  );

  const confirmCourse = (id: number) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, status: "منشور-مؤكد" } : c));
  };
  const rejectCourse = (id: number) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, status: "مرفوض" } : c));
  };

  const confirmTeacher = (id: number) => {
    setTeachers(prev => prev.map(t => t.id === id ? { ...t, status: "مؤكد" } : t));
  };
  const rejectTeacher = (id: number) => {
    setTeachers(prev => prev.map(t => t.id === id ? { ...t, status: "مرفوض" } : t));
  };

  const stats = [
    { icon: BookOpen, title: "إجمالي الدورات", value: courses.length, color: "from-[#c44c6b] to-[#ad445f]" },
    { icon: Users, title: "إجمالي الطلاب", value: courses.reduce((a, c) => a + c.students, 0), color: "from-[#c44c6b] to-[#ad445f]" },
    { icon: DollarSign, title: "إجمالي الأرباح", value: courses.reduce((a, c) => a + parseInt(c.revenue), 0) + " ريال", color: "from-[#c44c6b] to-[#ad445f]" },
    { icon: Users, title: "إجمالي المدرسين", value: teachers.length, color: "from-[#c44c6b] to-[#ad445f]" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:bg-none dark:bg-background dark:text-foreground" dir="rtl">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden">
                <img src="/logoo.png" alt="Logo" className="w-full h-full object-cover scale-150" />
              </div>
              <div className="mr-4">
                <h1 className="text-2xl font-bold text-gray-900">لوحة تحكم المشرف</h1>
              </div>
            </div>
            <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
              <LogOut className="w-4 h-4 ml-2" /> تسجيل الخروج
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div key={stat.title} whileHover={{ scale: 1.05 }} className="group cursor-pointer">
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <AnnouncementBarSettings />

        {/* Courses Section */}
        <Tabs defaultValue="all" value={tab} onValueChange={setTab} className="w-full" dir="rtl">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="all">كل الدورات</TabsTrigger>
            <TabsTrigger value="confirmation">تأكيد الدورات</TabsTrigger>
          </TabsList>

          {/* All Courses */}
          <TabsContent value="all" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map(course => (
                <Card key={course.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="relative">
                    <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white rounded-full px-3 py-1 text-sm font-bold">
                      {course.status}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h4>
                    <p className="text-gray-600 mb-2">{course.instructor}</p>
                    <div className="flex items-center space-x-2 space-x-reverse mb-4">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{course.lessons} دروس</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{course.students} طالب</span>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-gray-600">{course.rating} ⭐</span>
                      <span className="text-sm text-green-600">{course.revenue}</span>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => router.push(`/admin/course/${course.id}`)}
                      >
                        <Eye className="w-4 h-4 ml-1" />عرض
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1"><Edit className="w-4 h-4 ml-1" />تعديل</Button>
                      <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700"><Trash2 className="w-4 h-4" /></Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Confirmation Tab */}
          <TabsContent value="confirmation" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.filter(c => c.status === "منشور-غير مؤكد").map(course => (
                <Card key={course.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="relative">
                    <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-[#a4a4ac] to-[#8a8a92] text-white rounded-full px-3 py-1 text-sm font-bold">
                      {course.status}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h4>
                    <p className="text-gray-600 mb-2">{course.instructor}</p>
                    <div className="flex items-center space-x-2 space-x-reverse mb-4">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{course.lessons} دروس</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{course.students} طالب</span>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-gray-600">{course.rating} ⭐</span>
                      <span className="text-sm text-green-600">{course.revenue}</span>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Button size="sm" className="flex-1 bg-green-500 hover:bg-green-600 text-white" onClick={() => confirmCourse(course.id)}><CheckCircle className="w-4 h-4 ml-1" />تأكيد</Button>
                      <Button size="sm" className="flex-1 bg-red-500 hover:bg-red-600 text-white" onClick={() => rejectCourse(course.id)}><XCircle className="w-4 h-4 ml-1" />رفض</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Teachers Section - New Section After Courses */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.4 }} 
          className="mt-16"
        >
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">إدارة المدرسين</h2>
            <p className="text-gray-600">مراجعة وإدارة المدرسين المؤكدين والجدد</p>
          </div>

          <Tabs defaultValue="teachers" className="w-full" dir="rtl">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="teachers">المدرسون المؤكدون</TabsTrigger>
              <TabsTrigger value="new-teachers">مدرسون جدد</TabsTrigger>
            </TabsList>

            {/* Confirmed Teachers Tab */}
            <TabsContent value="teachers" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teachers.filter(t => t.status === "مؤكد").map(teacher => (
                  <Card key={teacher.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div className="relative">
                      <div className="h-32 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] flex items-center justify-center">
                        <img
                          src={teacher.image}
                          alt={teacher.name}
                          className="w-20 h-20 rounded-full border-4 border-white object-cover"
                        />
                      </div>
                      <div className="absolute top-4 right-4 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                        {teacher.status}
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h4 className="text-xl font-bold text-gray-800 mb-2">{teacher.name}</h4>
                      <p className="text-gray-600 mb-4">{teacher.bio}</p>
                      
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Mail className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{teacher.email}</span>
                        </div>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Phone className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{teacher.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <GraduationCap className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{teacher.specialization}</span>
                        </div>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-600">انضم في {teacher.joinDate}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                        <div>
                          <div className="text-lg font-bold text-[#c44c6b]">{teacher.coursesCount}</div>
                          <div className="text-xs text-gray-600">دورة</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-[#c44c6b]">{teacher.studentsCount}</div>
                          <div className="text-xs text-gray-600">طالب</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-[#c44c6b]">{teacher.rating}</div>
                          <div className="text-xs text-gray-600">تقييم</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-center">
                        <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* New Teachers Tab */}
            <TabsContent value="new-teachers" className="mt-0">
              <div className="mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">المدرسون الجدد في انتظار التأكيد</h3>
                    <p className="text-gray-600 text-sm">مراجعة وتأكيد طلبات انضمام المدرسين الجدد</p>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <span className="text-sm text-gray-600">
                      {teachers.filter(t => t.status === "في انتظار التأكيد").length} مدرس جديد
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teachers.filter(t => t.status === "في انتظار التأكيد").map(teacher => (
                  <Card key={teacher.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div className="relative">
                      <div className="h-32 bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center">
                        <img
                          src={teacher.image}
                          alt={teacher.name}
                          className="w-20 h-20 rounded-full border-4 border-white object-cover"
                        />
                      </div>
                      <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs px-2 py-1 rounded-full">
                        {teacher.status}
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h4 className="text-xl font-bold text-gray-800 mb-2">{teacher.name}</h4>
                      <p className="text-gray-600 mb-4">{teacher.bio}</p>
                      
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Mail className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{teacher.email}</span>
                        </div>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Phone className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{teacher.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <GraduationCap className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{teacher.specialization}</span>
                        </div>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-600">انضم في {teacher.joinDate}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4 text-center">
                        <div>
                          <div className="text-lg font-bold text-[#c44c6b]">{teacher.university}</div>
                          <div className="text-xs text-gray-600">الجامعة</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-[#c44c6b]">{teacher.department}</div>
                          <div className="text-xs text-gray-600">القسم</div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 space-x-reverse">
                        <Button 
                          size="sm" 
                          className="flex-1 bg-green-500 hover:bg-green-600 text-white"
                          onClick={() => confirmTeacher(teacher.id)}
                        >
                          <CheckCircle className="w-4 h-4 ml-1" />
                          تأكيد
                        </Button>
                        <Button 
                          size="sm" 
                          className="flex-1 bg-red-500 hover:bg-red-600 text-white"
                          onClick={() => rejectTeacher(teacher.id)}
                        >
                          <XCircle className="w-4 h-4 ml-1" />
                          رفض
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {teachers.filter(t => t.status === "في انتظار التأكيد").length === 0 && (
                <div className="text-center py-12">
                  <UserPlus className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">لا يوجد مدرسون جدد</h3>
                  <p className="text-gray-500">جميع المدرسين مؤكدون</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Students Section - New Section After Teachers */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.6 }} 
          className="mt-16"
        >
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">إدارة الطلاب</h2>
                <p className="text-gray-600">مراجعة وإدارة جميع الطلاب المسجلين في النظام</p>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="البحث في الطلاب..."
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    className="w-64 px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#c44c6b] focus:border-transparent outline-none transition-all duration-200"
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
                {studentSearch && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setStudentSearch("")}
                    className="text-gray-600 hover:text-gray-800"
                  >
                    مسح البحث
                  </Button>
                )}
              </div>
            </div>
          </div>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white">
                    <tr>
                      <th className="px-6 py-4 text-right text-sm font-semibold">الطالب</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold">البريد الإلكتروني</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold">الجامعة</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold">الدورات المسجلة</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold">إجمالي الإنفاق</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold">آخر تسجيل دخول</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredStudents.length > 0 ? (
                      filteredStudents.map((student, index) => (
                        <tr key={student.id} className={`hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-3 space-x-reverse">
                              <img
                                src={student.image}
                                alt={student.name}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                              <div>
                                <div className="text-sm font-medium text-gray-900">{student.name}</div>
                                <div className="text-sm text-gray-500">{student.phone}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">{student.email}</td>
                          <td className="px-6 py-4">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{student.university}</div>
                              <div className="text-sm text-gray-500">{student.department}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900 text-center">{student.coursesEnrolled}</td>
                          <td className="px-6 py-4 text-sm text-green-600 font-medium">{student.totalSpent}</td>
                          <td className="px-6 py-4 text-sm text-gray-500">{student.lastLogin}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center">
                              <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="px-6 py-12 text-center">
                          <div className="flex flex-col items-center">
                            <svg className="w-12 h-12 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <h3 className="text-lg font-semibold text-gray-700 mb-2 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد نتائج</h3>
                            <p className="text-gray-500 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لم يتم العثور على طلاب يطابقون البحث: "{studentSearch}"</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              
              {/* Table Footer with Stats */}
              <div className="bg-gray-50 px-6 py-4 border-t">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-700">
                    {studentSearch ? (
                      <>
                        نتائج البحث: <span className="font-semibold">{filteredStudents.length}</span> من <span className="font-semibold">{students.length}</span>
                      </>
                    ) : (
                      <>
                        إجمالي الطلاب: <span className="font-semibold">{students.length}</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 space-x-reverse text-sm text-gray-600">
                    <span>إجمالي الإنفاق: <span className="font-semibold text-green-600">
                      {filteredStudents.reduce((total, student) => total + parseInt(student.totalSpent.replace(/[^\d]/g, '')), 0).toLocaleString()} ريال
                    </span></span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
} 