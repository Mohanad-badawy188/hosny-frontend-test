"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  getCourseStudents,
  getCourse,
  removeStudentFromCourse,
  EnrolledStudent,
  CourseStudentsResponse,
} from "@/server-actions/teacher";
import { Course } from "@/types/course";
import TeacherHeader from "@/components/teacher/TeacherHeader";
import { toast } from "react-toastify";

export default function CourseStudentsPage() {
  const router = useRouter();
  const paramsPromise = useParams();

  const [courseId, setCourseId] = useState<string | null>(null);
  const [courseData, setCourseData] = useState<Course | null>(null);
  const [studentsData, setStudentsData] =
    useState<CourseStudentsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "progress" | "enrolledAt">(
    "enrolledAt"
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [removingStudentId, setRemovingStudentId] = useState<string | null>(null);
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);

  const handleRemoveStudent = async (student: EnrolledStudent) => {
    const enrollmentId = student.enrollmentId || student.id;
    if (!courseId || !enrollmentId) return;

    setRemovingStudentId(enrollmentId);
    try {
      const result = await removeStudentFromCourse(courseId, enrollmentId);
      if (result.success) {
        toast.success(result.message);
        fetchData();
      } else {
        toast.error(result.message);
      }
    } catch {
      toast.error("حدث خطأ أثناء إزالة الطالب");
    } finally {
      setRemovingStudentId(null);
      setConfirmRemoveId(null);
    }
  };

  // Handle async params
  useEffect(() => {
    const getParams = async () => {
      try {
        const params = await Promise.resolve(paramsPromise);
        const id = params.id as string;
        setCourseId(id);
      } catch (error) {
        console.error("Error getting params:", error);
        router.push("/teacher/dashboard");
      }
    };

    getParams();
  }, [paramsPromise, router]);

  const fetchData = useCallback(async () => {
    if (!courseId) return;

    try {
      setIsLoading(true);
      const [course, studentsResponse] = await Promise.all([
        getCourse(courseId),
        getCourseStudents(courseId),
      ]);

      setCourseData(course);
      setStudentsData(studentsResponse);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("حدث خطأ في تحميل البيانات");
      router.push("/teacher/dashboard");
    } finally {
      setIsLoading(false);
    }
  }, [courseId, router]);

  useEffect(() => {
    if (courseId) {
      fetchData();
    }
  }, [fetchData, courseId]);

  // Filter and sort students
  const students = studentsData?.students || [];
  const filteredAndSortedStudents = students
    .filter((student) => {
      const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
      const email = student.email.toLowerCase();
      const search = searchTerm.toLowerCase();
      return fullName.includes(search) || email.includes(search);
    })
    .sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case "name":
          const nameA = `${a.firstName} ${a.lastName}`.toLowerCase();
          const nameB = `${b.firstName} ${b.lastName}`.toLowerCase();
          comparison = nameA.localeCompare(nameB);
          break;
        case "progress":
          comparison = a.progress - b.progress;
          break;
        case "enrolledAt":
          comparison =
            new Date(a.enrollmentDate).getTime() -
            new Date(b.enrollmentDate).getTime();
          break;
      }

      return sortOrder === "asc" ? comparison : -comparison;
    });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "text-green-600";
    if (progress >= 50) return "text-yellow-600";
    return "text-red-600";
  };

  const getProgressBarColor = (progress: number) => {
    if (progress >= 80) return "bg-green-500";
    if (progress >= 50) return "bg-yellow-500";
    return "bg-red-500";
  };

  if (isLoading) {
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center dark:bg-none dark:bg-background dark:text-foreground"
        dir="rtl"
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري تحميل الطلاب...</p>
        </div>
      </div>
    );
  }

  if (!courseData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center dark:bg-none dark:bg-background dark:text-foreground">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
            الدورة غير موجودة
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:bg-none dark:bg-background dark:text-foreground"
      dir="rtl"
    >
      {/* Header */}
      <TeacherHeader
        onCreateCourse={() => {
          router.push("/teacher/create-course");
        }}
      />
      {studentsData && studentsData.statistics.totalStudents > 0 && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-6 container mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                    />
                  </svg>
                </div>
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-500">
                  إجمالي الطلاب
                </p>
                <p className="text-2xl font-semibold text-gray-900">
                  {studentsData.statistics.totalStudents}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-500">
                  الطلاب المكتملين
                </p>
                <p className="text-2xl font-semibold text-gray-900">
                  {studentsData.statistics.studentsWithFullProgress}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-yellow-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-500">
                  متوسط التقدم
                </p>
                <p className="text-2xl font-semibold text-gray-900">
                  {Math.round(studentsData.statistics.averageProgress)}%
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-gray-500">
                  معدل الإكمال
                </p>
                <p className="text-2xl font-semibold text-gray-900">
                  {Math.round(studentsData.statistics.completionRate)}%
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                طلاب الدورة: {courseData.title}
              </h1>
              <p className="text-gray-600">
                إجمالي الطلاب المسجلين:{" "}
                {studentsData?.statistics.totalStudents || 0} طالب
              </p>
            </div>
            <button
              onClick={() => router.push(`/teacher/course/${courseId}`)}
              className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors font-medium flex items-center gap-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              العودة للدورة
            </button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                البحث عن الطلاب
              </label>
              <input
                type="text"
                placeholder="ابحث بالاسم أو البريد الإلكتروني..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              />
            </div>

            {/* Sort By */}
            <div className="md:w-48">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ترتيب حسب
              </label>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as "name" | "progress" | "enrolledAt"
                  )
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              >
                <option value="enrolledAt">تاريخ التسجيل</option>
                <option value="name">الاسم</option>
                <option value="progress">التقدم</option>
              </select>
            </div>

            {/* Sort Order */}
            <div className="md:w-32">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                الترتيب
              </label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              >
                <option value="desc">تنازلي</option>
                <option value="asc">تصاعدي</option>
              </select>
            </div>
          </div>
        </div>

        {/* Students List */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {filteredAndSortedStudents.length === 0 ? (
            <div className="text-center py-12">
              <svg
                className="w-16 h-16 text-gray-400 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {searchTerm ? "لم يتم العثور على طلاب" : "لا يوجد طلاب مسجلين"}
              </h3>
              <p className="text-gray-500">
                {searchTerm
                  ? "جرب البحث بكلمات مختلفة"
                  : "لم يتم تسجيل أي طلاب في هذه الدورة بعد"}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      الطالب
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      البريد الإلكتروني
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider w-40">
                      التقدم
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      الحالة
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      تاريخ التسجيل
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      الإجراءات
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredAndSortedStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-pink-100 flex items-center justify-center">
                              <span className="text-pink-600 font-medium text-sm">
                                {student.firstName.charAt(0)}
                                {student.lastName.charAt(0)}
                              </span>
                            </div>
                          </div>
                          <div className="mr-4">
                            <div className="text-sm font-medium text-gray-900">
                              {student.firstName} {student.lastName}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {student.email}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className=" flex  space-x-2 text-center items-center">
                          <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3">
                            <div
                              className={`h-2 rounded-full  ${getProgressBarColor(
                                student.progress
                              )}`}
                              style={{ width: `${student.progress}%` }}
                            ></div>
                          </div>
                          {/* <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3"></div> */}
                          <span
                            className={`text-sm font-medium text-center mx-4 ${getProgressColor(
                              student.progress
                            )}`}
                          >
                            {student.progress}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            student.progress === 100
                              ? "bg-green-100 text-green-800"
                              : student.progress > 0
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {student.progress === 100
                            ? "مكتمل"
                            : student.progress > 0
                            ? "قيد التقدم"
                            : "لم يبدأ"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(student.enrollmentDate)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {confirmRemoveId === (student.enrollmentId || student.id) ? (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleRemoveStudent(student)}
                              disabled={removingStudentId === (student.enrollmentId || student.id)}
                              className="bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700 disabled:opacity-50"
                            >
                              {removingStudentId === (student.enrollmentId || student.id)
                                ? "جاري الإزالة..."
                                : "تأكيد"}
                            </button>
                            <button
                              onClick={() => setConfirmRemoveId(null)}
                              className="bg-gray-200 text-gray-700 px-3 py-1 rounded text-xs hover:bg-gray-300"
                            >
                              إلغاء
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmRemoveId(student.enrollmentId || student.id)}
                            className="text-red-600 hover:text-red-800 px-3 py-1 rounded border border-red-200 hover:bg-red-50 text-xs transition-colors"
                          >
                            إزالة
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Summary Stats */}
      </div>
    </div>
  );
}
