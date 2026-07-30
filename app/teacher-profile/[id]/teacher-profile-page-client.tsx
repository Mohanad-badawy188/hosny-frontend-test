"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  BookOpen,
  User,
  GraduationCap,
  Award,
  Loader2,
  Star,
  Clock,
} from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { CourseCard } from "@/components/course";
import { Course, Category } from "@/types/course";
import { User as UserType } from "@/types/user";
import {
  getCategories,
  getCourse,
  getCoursesByTeacher,
} from "@/server-actions/course";
import { getTeacherProfile } from "@/server-actions/teacher";

function numFromApi(v: unknown): number {
  if (typeof v === "number" && !Number.isNaN(v)) return v;
  if (typeof v === "string" && v.trim() !== "" && !Number.isNaN(Number(v))) {
    return Number(v);
  }
  return 0;
}

/** Teacher profile / catalog courses may use tallies, Prisma _count, modules, or a lessons[] array. */
function resolveLessonsCountForCourse(course: Course): number {
  const raw = course as Course & Record<string, unknown>;
  if (Array.isArray(raw.lessons)) {
    return raw.lessons.length;
  }
  const fromModules =
    course.modules?.reduce(
      (sum, m) => sum + (m.lessons?.length ?? 0),
      0,
    ) ?? 0;
  const _count = raw._count as Record<string, unknown> | undefined;

  return (
    numFromApi(course.lessonsCount) ||
    numFromApi(course.totalLessons) ||
    numFromApi(
      typeof course.lessons === "number" ? course.lessons : undefined,
    ) ||
    numFromApi(raw.lessonCount) ||
    numFromApi(raw.lessons_count) ||
    numFromApi(_count?.lessons) ||
    numFromApi(_count?.Lesson) ||
    numFromApi(_count?.lesson) ||
    fromModules
  );
}

export default function TeacherProfilePageClient() {
  const params = useParams();
  const teacherId = params.id as string;

  const [teacher, setTeacher] = useState<UserType | null>(null);
  const [bio, setBio] = useState<string>("");
  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch teacher data and courses from API
  useEffect(() => {
    const fetchTeacherData = async () => {
      setLoading(true);
      setError(null);
      try {
        const categoriesData = await getCategories();
        setCategories(categoriesData || []);

        const [profileData, teacherCatalog] = await Promise.all([
          getTeacherProfile(teacherId),
          getCoursesByTeacher(teacherId).catch(() => ({
            courses: [] as Course[],
            total: 0,
          })),
        ]);

        const lessonCountByCourseId = new Map<string, number>();
        for (const c of teacherCatalog.courses) {
          lessonCountByCourseId.set(c.id, resolveLessonsCountForCourse(c));
        }

        // Map teacher data
        const teacherData: UserType = {
          id: profileData.teacher.id,
          email: profileData.teacher.email,
          role: "TEACHER",
          firstName: profileData.teacher.firstName,
          lastName: profileData.teacher.lastName,
          phoneNumber: profileData.teacher.phoneNumber || "",
          profileImage: profileData.teacher.profileImage || undefined,
          createdAt: profileData.teacher.createdAt,
          updatedAt: profileData.teacher.createdAt,
        };

        setTeacher(teacherData);
        setBio(profileData.teacher.bio || "");

        // Filter and map courses - only show published courses on public profile
        // Also ensure teacher data is set on each course
        const publishedCoursesBase = profileData.courses
          .filter((course) => course.status === "PUBLISHED")
          .map((course) => {
            const fromCatalog = lessonCountByCourseId.get(course.id);
            const lessonTotal =
              fromCatalog !== undefined
                ? fromCatalog
                : resolveLessonsCountForCourse(course);
            return {
              ...course,
              lessonsCount: lessonTotal,
              totalLessons: lessonTotal,
              _count: {
                ...course._count,
                lessons: lessonTotal,
              },
              teacher: {
                id: profileData.teacher.id,
                firstName: profileData.teacher.firstName,
                lastName: profileData.teacher.lastName,
                email: profileData.teacher.email,
                role: "TEACHER" as const,
                phoneNumber: profileData.teacher.phoneNumber || "",
                profileImage: profileData.teacher.profileImage || undefined,
                createdAt: profileData.teacher.createdAt,
                updatedAt: profileData.teacher.createdAt,
              },
            };
          });

        const publishedCourses = await Promise.all(
          publishedCoursesBase.map(async (course) => {
            if ((course.lessonsCount ?? 0) > 0) return course;
            try {
              const full = await getCourse(course.id);
              const n = resolveLessonsCountForCourse(full);
              if (n <= 0) return course;
              return {
                ...course,
                lessonsCount: n,
                totalLessons: n,
                _count: { ...course._count, lessons: n },
              };
            } catch {
              return course;
            }
          }),
        );
        setCourses(publishedCourses);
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
  const averageRating =
    courses.length > 0
      ? courses.reduce((sum, course) => sum + (course.rating || 0), 0) /
        courses.length
      : 0;

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-background dark:text-foreground" dir="rtl">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-[#c44c6b] mx-auto mb-4" />
            <p className="text-gray-600 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري التحميل...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Error state
  if (error || !teacher) {
    return (
      <div className="min-h-screen bg-white dark:bg-background dark:text-foreground" dir="rtl">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg mb-2 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
              {error || "المعلم غير موجود"}
            </p>
            <p className="text-gray-500 text-sm font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
              {error
                ? "حدث خطأ في تحميل الصفحة"
                : "لا يمكن العثور على هذا المعلم"}
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-background dark:text-foreground" dir="rtl">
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
                    <span className="text-[#c44c6b] text-lg font-bold">
                      {coursesCount}
                    </span>{" "}
                    <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>دورة</span>
                  </span>
                </div>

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
                    <h2 className="text-lg font-bold text-gray-800">
                      نبذة عن المعلم
                    </h2>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-base font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                    {bio}
                  </p>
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
              <span className="text-gray-500 text-lg font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                ({coursesCount} دورة)
              </span>
            )}
          </div>

          {courses.length === 0 ? (
            <div className="text-center py-16 bg-gray-50 rounded-xl">
              <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg font-semibold mb-2 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                لا توجد دورات متاحة حالياً
              </p>
              <p className="text-gray-500 text-sm font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>سيتم إضافة الدورات قريباً</p>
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
