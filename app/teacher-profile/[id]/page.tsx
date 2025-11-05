"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpen, User, GraduationCap, Award, Loader2 } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import CoursesGrid from "@/components/course/CoursesGrid";
import { Course, Category } from "@/types/course";
import { User as UserType } from "@/types/user";

export default function TeacherProfilePage() {
  const params = useParams();
  const teacherId = params.id as string;
  
  const [teacher, setTeacher] = useState<UserType | null>(null);
  const [bio, setBio] = useState<string>("");
  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [studentsCount, setStudentsCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch teacher data and courses
  useEffect(() => {
    const fetchTeacherData = async () => {
      setLoading(true);
      setError(null);
      try {
        // TODO: Replace with actual API calls
        // const teacherData = await getTeacherById(teacherId);
        // const teacherCourses = await getCoursesByTeacher(teacherId);
        // const teacherBio = await getTeacherBio(teacherId);
        // const students = await getTeacherStudentsCount(teacherId);
        // const categoriesData = await getCategories();
        
        // setTeacher(teacherData);
        // setCourses(teacherCourses);
        // setBio(teacherBio || "");
        // setStudentsCount(students);
        // setCategories(categoriesData);
        
        // For now, set empty state
        setTeacher(null);
        setCourses([]);
        setBio("");
        setStudentsCount(0);
        setCategories([]);
      } catch (err) {
        console.error("Error fetching teacher data:", err);
        setError("حدث خطأ في تحميل بيانات المعلم");
      } finally {
        setLoading(false);
      }
    };

    if (teacherId) {
      fetchTeacherData();
    }
  }, [teacherId]);

  const coursesCount = courses.length;

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50" dir="rtl">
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
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50" dir="rtl">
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50" dir="rtl">
      {/* Navbar */}
      <Navbar />

      {/* Teacher Profile Header */}
      <div className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-12 pt-32">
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
              className="relative"
            >
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-[#c44c6b] shadow-xl">
                <Image
                  src={teacher.profileImage || "/placeholder-user.jpg"}
                  alt={`${teacher.firstName} ${teacher.lastName}`}
                  width={192}
                  height={192}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Verified Badge */}
              <div className="absolute -bottom-2 -right-2 bg-[#c44c6b] rounded-full p-1.5 shadow-lg">
                <Award className="w-5 h-5 text-white" />
              </div>
            </motion.div>

            {/* Teacher Info */}
            <div className="flex-1 text-center md:text-right">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl md:text-4xl font-bold text-gray-800 mb-4"
              >
                {teacher.firstName} {teacher.lastName}
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap items-center justify-center md:justify-start gap-6 mb-6"
              >
                {/* Courses Count */}
                <div className="flex items-center gap-2 bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 px-4 py-2 rounded-lg">
                  <BookOpen className="w-4 h-4 text-[#c44c6b]" />
                  <span className="text-gray-700 font-semibold text-sm">
                    <span className="text-[#c44c6b] text-lg font-bold">{coursesCount}</span>{" "}
                    دورة
                  </span>
                </div>

                {/* Students Count (if available) */}
                {studentsCount > 0 && (
                  <div className="flex items-center gap-2 bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 px-4 py-2 rounded-lg">
                    <GraduationCap className="w-4 h-4 text-[#c44c6b]" />
                    <span className="text-gray-700 font-semibold text-sm">
                      <span className="text-[#c44c6b] text-lg font-bold">
                        {studentsCount.toLocaleString()}
                      </span>{" "}
                      طالب
                    </span>
                  </div>
                )}
              </motion.div>

              {/* Bio Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 border-r-4 border-[#c44c6b]"
              >
                <div className="flex items-center gap-2 mb-3">
                  <User className="w-4 h-4 text-[#c44c6b]" />
                  <h2 className="text-lg font-bold text-gray-800">نبذة عن المعلم</h2>
                </div>
                {bio ? (
                  <p className="text-gray-600 leading-relaxed text-base">{bio}</p>
                ) : (
                  <p className="text-gray-500 leading-relaxed text-base italic">
                    لا توجد نبذة متاحة
                  </p>
                )}
              </motion.div>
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
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-10 bg-gradient-to-b from-[#c44c6b] to-[#ad445f] rounded-full"></div>
            <h2 className="text-2xl font-bold text-gray-800">
              {teacher && `دورات ${teacher.firstName} ${teacher.lastName}`}
            </h2>
          </div>

          {courses.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-base">لا توجد دورات متاحة حالياً</p>
            </div>
          ) : (
            <CoursesGrid
              courses={courses}
              categories={categories}
              viewMode="grid"
              loading={loading}
            />
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

