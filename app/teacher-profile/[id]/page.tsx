"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpen, User, GraduationCap, Award, Loader2, Star, Clock } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { CourseCard } from "@/components/course";
import { Course, Category } from "@/types/course";
import { User as UserType } from "@/types/user";
import { getTeacherById, getCoursesByTeacher, getCategories } from "@/server-actions/course";

export default function TeacherProfilePage() {
  const params = useParams();
  const teacherId = params.id as string;
  
  const [teacher, setTeacher] = useState<UserType | null>(null);
  const [bio, setBio] = useState<string>("");
  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [studentsCount, setStudentsCount] = useState<number>(0);
  const [totalRating, setTotalRating] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch teacher data and courses - Using mock data for development
  useEffect(() => {
    const fetchTeacherData = async () => {
      setLoading(true);
      setError(null);
      try {
        const categoriesData = await getCategories();
        setCategories(categoriesData || []);
        
        // Mock teacher data
        const mockTeacher: UserType = {
          id: teacherId,
          email: "teacher@example.com",
          role: "TEACHER",
          firstName: "أحمد",
          lastName: "محمد",
          phoneNumber: "+966501234567",
          profileImage: "/placeholder-user.jpg",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        
        // Mock courses data
        const mockCourses: Course[] = [
          {
            id: "1",
            title: "دورة البرمجة المتقدمة",
            description: "تعلم البرمجة من الصفر إلى الاحتراف",
            categories: [],
            price: 299,
            level: "متقدم",
            duration: 1200,
            thumbnail: "/placeholder.jpg",
            status: "PUBLISHED",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            teacher: mockTeacher,
            modules: [],
            rating: 4.8,
            ratingCount: 1250,
            lessonsCount: 45,
            comments: [],
            discountPercentage: 20,
          },
          {
            id: "2",
            title: "تعلم تطوير الويب",
            description: "دورة شاملة لتطوير تطبيقات الويب الحديثة",
            categories: [],
            price: 399,
            level: "متوسط",
            duration: 1800,
            thumbnail: "/placeholder.jpg",
            status: "PUBLISHED",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            teacher: mockTeacher,
            modules: [],
            rating: 4.9,
            ratingCount: 890,
            lessonsCount: 60,
            comments: [],
            discountPercentage: 15,
          },
          {
            id: "3",
            title: "أساسيات قواعد البيانات",
            description: "تعلم تصميم وإدارة قواعد البيانات",
            categories: [],
            price: 249,
            level: "مبتدئ",
            duration: 900,
            thumbnail: "/placeholder.jpg",
            status: "PUBLISHED",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            teacher: mockTeacher,
            modules: [],
            rating: 4.7,
            ratingCount: 650,
            lessonsCount: 30,
            comments: [],
          },
          {
            id: "4",
            title: "تعلم React.js من الصفر",
            description: "دورة متكاملة لتعلم مكتبة React",
            categories: [],
            price: 349,
            level: "متوسط",
            duration: 1500,
            thumbnail: "/placeholder.jpg",
            status: "PUBLISHED",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            teacher: mockTeacher,
            modules: [],
            rating: 4.6,
            ratingCount: 720,
            lessonsCount: 50,
            comments: [],
            discountPercentage: 25,
          },
          {
            id: "5",
            title: "أساسيات الأمان السيبراني",
            description: "تعلم حماية الأنظمة والشبكات",
            categories: [],
            price: 449,
            level: "متقدم",
            duration: 2000,
            thumbnail: "/placeholder.jpg",
            status: "PUBLISHED",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            teacher: mockTeacher,
            modules: [],
            rating: 4.9,
            ratingCount: 1100,
            lessonsCount: 75,
            comments: [],
            discountPercentage: 10,
          },
          {
            id: "6",
            title: "تعلم Node.js و Express",
            description: "بناء تطبيقات خادم قوية باستخدام Node.js",
            categories: [],
            price: 379,
            level: "متوسط",
            duration: 1600,
            thumbnail: "/placeholder.jpg",
            status: "PUBLISHED",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            teacher: mockTeacher,
            modules: [],
            rating: 4.8,
            ratingCount: 950,
            lessonsCount: 55,
            comments: [],
          },
        ];
        
        // Try to get real data first, fallback to mock
        try {
          const allCourses = await getCourses({});
          const courseWithTeacher = allCourses.courses.find(
            (course) => course.teacher?.id === teacherId
          );
          
          if (courseWithTeacher?.teacher) {
            // Use real teacher data
            setTeacher(courseWithTeacher.teacher);
            
            const teacherCourses = allCourses.courses.filter(
              (course) => course.teacher?.id === teacherId
            );
            
            const totalStudents = teacherCourses.reduce((sum, course) => {
              return sum + (course._count?.enrollments || course.students || 0);
            }, 0);
            setStudentsCount(totalStudents);
            setCourses(teacherCourses);
            setBio("معلم محترف مع سنوات عديدة من الخبرة في التدريس والتعليم. متخصص في تقديم محتوى تعليمي عالي الجودة.");
          } else {
            // Use mock data
            setTeacher(mockTeacher);
            setStudentsCount(3250);
            setCourses(mockCourses);
            setBio("معلم محترف مع سنوات عديدة من الخبرة في التدريس والتعليم. متخصص في تقديم محتوى تعليمي عالي الجودة.");
          }
        } catch (err) {
          // If API fails, use mock data
          console.log("Using mock data:", err);
          setTeacher(mockTeacher);
          setStudentsCount(3250);
          setCourses(mockCourses);
          setBio("معلم محترف مع سنوات عديدة من الخبرة في التدريس والتعليم. متخصص في تقديم محتوى تعليمي عالي الجودة.");
        }
      } catch (err: any) {
        console.error("Error fetching teacher data:", err);
        setError(err.message || "حدث خطأ في تحميل بيانات المعلم");
      } finally {
        setLoading(false);
      }
    };

    if (teacherId) {
      fetchTeacherData();
    }
  }, [teacherId]);

  const coursesCount = courses.length;
  const averageRating = courses.length > 0 
    ? courses.reduce((sum, course) => sum + (course.rating || 0), 0) / courses.length 
    : 0;

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-white" dir="rtl">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-[#c44c6b] mx-auto mb-4" />
            <p className="text-gray-600">جاري التحميل...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Error state
  if (error || !teacher) {
    return (
      <div className="min-h-screen bg-white" dir="rtl">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg mb-2">
              {error || "المعلم غير موجود"}
            </p>
            <p className="text-gray-500 text-sm">
              {error ? "حدث خطأ في تحميل الصفحة" : "لا يمكن العثور على هذا المعلم"}
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navbar */}
      <Navbar />

      {/* Teacher Profile Header */}
      <div className="bg-gradient-to-br from-[#c44c6b]/5 via-white to-[#ad445f]/5">
        <div className="max-w-7xl mx-auto px-6 py-16 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row items-center md:items-start gap-8"
          >
            {/* Teacher Photo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="relative flex-shrink-0"
            >
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-[#c44c6b] shadow-xl ring-4 ring-[#c44c6b]/20">
                <Image
                  src={teacher.profileImage || "/placeholder-user.jpg"}
                  alt={`${teacher.firstName} ${teacher.lastName}`}
                  width={160}
                  height={160}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Verified Badge */}
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full p-2 shadow-lg">
                <Award className="w-5 h-5 text-white" />
              </div>
            </motion.div>

            {/* Teacher Info */}
            <div className="flex-1 text-center md:text-right w-full">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl md:text-4xl font-bold text-gray-800 mb-3"
              >
                {teacher.firstName} {teacher.lastName}
              </motion.h1>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-6"
              >
                {/* Courses Count */}
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-[#c44c6b]/20">
                  <BookOpen className="w-5 h-5 text-[#c44c6b]" />
                  <span className="text-gray-700 font-semibold">
                    <span className="text-[#c44c6b] text-lg font-bold">{coursesCount}</span>{" "}
                    دورة
                  </span>
                </div>

                {/* Students Count */}
                {studentsCount > 0 && (
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-[#c44c6b]/20">
                    <GraduationCap className="w-5 h-5 text-[#c44c6b]" />
                    <span className="text-gray-700 font-semibold">
                      <span className="text-[#c44c6b] text-lg font-bold">
                        {studentsCount.toLocaleString()}
                      </span>{" "}
                      طالب
                    </span>
                  </div>
                )}

                {/* Average Rating */}
                {averageRating > 0 && (
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-[#c44c6b]/20">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    <span className="text-gray-700 font-semibold">
                      <span className="text-[#c44c6b] text-lg font-bold">
                        {averageRating.toFixed(1)}
                      </span>
                    </span>
                  </div>
                )}
              </motion.div>

              {/* Bio Section */}
              {bio && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="bg-white rounded-xl p-6 shadow-sm border-r-4 border-[#c44c6b] mt-6"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <User className="w-5 h-5 text-[#c44c6b]" />
                    <h2 className="text-lg font-bold text-gray-800">نبذة عن المعلم</h2>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-base">{bio}</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Courses Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-16">
            <div className="w-1 h-12 bg-gradient-to-b from-[#c44c6b] to-[#ad445f] rounded-full"></div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              دورات {teacher.firstName} {teacher.lastName}
            </h2>
            {coursesCount > 0 && (
              <span className="text-gray-500 text-lg">({coursesCount} دورة)</span>
            )}
          </div>

          {courses.length === 0 ? (
            <div className="text-center py-16 bg-gray-50 rounded-xl">
              <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg font-semibold mb-2">لا توجد دورات متاحة حالياً</p>
              <p className="text-gray-500 text-sm">سيتم إضافة الدورات قريباً</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gap-y-16 max-w-6xl mx-auto">
              {courses.map((course, index) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  categories={categories}
                  viewMode="grid"
                  index={index}
                  isInView={true}
                />
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
