"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import WelcomeSection from "@/components/teacher/WelcomeSection";
import TeacherBioSection from "@/components/teacher/TeacherBioSection";
import StatsCards from "@/components/teacher/StatsCards";
import CoursesSection from "@/components/teacher/CoursesSection";
import CreateCourseModal from "@/components/teacher/CreateCourseModal";
import EditCourseModal from "@/components/teacher/EditCourseModal";
import DeleteConfirmDialog from "@/components/teacher/DeleteConfirmDialog";
import { QuizAppButton } from "@/components/quiz/quiz-app-button";
import {
  getMyCourses,
  updateCourse,
  deleteCourse,
} from "@/server-actions/teacher";
import { toast } from "react-toastify";
import { Course, EditCourseData } from "@/types/course";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

export default function TeacherDashboard() {
  const [showCreateCourse, setShowCreateCourse] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editCourseData, setEditCourseData] = useState<Course | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteCourseId, setDeleteCourseId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [courseStatus, setCourseStatus] = useState<
    "ALL" | "DRAFT" | "PENDING_REVIEW" | "PUBLISHED"
  >("ALL");
  const router = useRouter();
  // Real courses from backend with pagination
  const [teacherCourses, setTeacherCourses] = useState<Course[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Intersection observer ref for infinite scroll
  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastCourseRef = useRef<HTMLDivElement | null>(null);

  // Load courses from backend on component mount
  useEffect(() => {
    loadCourses(true);
  }, [courseStatus]);
  const loadCourses = async (reset: boolean = false, loading = true) => {
    if (reset) {
      if (loading) {
        setIsLoading(true);
      }
      setTeacherCourses([]);
      setPagination({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      });
      setHasMore(true);
    } else {
      setIsLoadingMore(true);
    }

    try {
      const currentPage = reset ? 1 : pagination.page + 1;
      const response = await getMyCourses({
        status: courseStatus as
          | "DRAFT"
          | "PENDING_REVIEW"
          | "PUBLISHED"
          | "ALL",
        page: currentPage,
        limit: pagination.limit,
      });
      console.log(response);
      if (reset) {
        setTeacherCourses(response.courses);
      } else {
        setTeacherCourses((prev) => [...prev, ...response.courses]);
      }

      setPagination(response.pagination);
      setHasMore(response.pagination.hasNextPage);
    } catch (error) {
      console.error("Error loading courses:", error);
      toast.error("حدث خطأ أثناء تحميل الدورات");
      if (reset) {
        setTeacherCourses([]);
      }
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  };

  // Intersection observer callback for infinite scroll
  const lastCourseElementRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (isLoadingMore) return;

      if (observerRef.current) {
        observerRef.current.disconnect();
      }

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadCourses(false);
        }
      });

      if (node) {
        observerRef.current.observe(node);
        lastCourseRef.current = node;
      }
    },
    [isLoadingMore, hasMore],
  );

  const handleCreateCourse = () => {
    router.push("/teacher/create-course");
  };

  // Edit course handlers
  const handleEditCourse = (course: Course) => {
    router.push(`/teacher/edit-course/${course.id}`);
  };

  // Delete course handlers
  const handleDeleteCourse = (courseId: string) => {
    setDeleteCourseId(courseId);
    setShowDeleteConfirm(true);
  };

  const confirmDeleteCourse = async () => {
    if (!deleteCourseId) return;

    try {
      await deleteCourse(deleteCourseId);

      // Remove the course from state
      setTeacherCourses((prevCourses) =>
        prevCourses.filter((c) => c.id !== deleteCourseId),
      );

      setShowDeleteConfirm(false);
      setDeleteCourseId(null);
      toast.success("تم حذف الدورة بنجاح");
    } catch (error) {
      console.error("Error deleting course:", error);
      toast.error("حدث خطأ أثناء حذف الدورة");
    }
  };

  const refetch = () => {
    loadCourses(true, false);
  };
  return (
    <div
      className="min-h-screen bg-white dark:bg-background dark:text-foreground"
      dir="rtl"
    >
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-[var(--header-offset-24)]">
        {/* Welcome Section */}
        <WelcomeSection />

        {/* Bio Section */}
        <TeacherBioSection />

        {/* Quick Actions */}
        <div className="mb-6 flex items-center justify-end gap-4">
          <QuizAppButton path="/" label="بنك الأسئلة" />
          <Button
            onClick={() => router.push("/teacher/notifications")}
            variant="outline"
            className="flex items-center gap-2"
            style={{ borderColor: "#873b6f", color: "#873b6f" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(135, 59, 111, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "";
            }}
          >
            <FileText className="w-4 h-4" />
            الإشعارات
          </Button>
        </div>

        {/* Stats Cards */}
        <StatsCards />

        {/* My Courses */}
        <CoursesSection
          teacherCourses={teacherCourses}
          onEdit={handleEditCourse}
          onDelete={handleDeleteCourse}
          onCreateCourse={handleCreateCourse}
          isLoading={isLoading}
          isLoadingMore={isLoadingMore}
          lastCourseElementRef={lastCourseElementRef}
          hasMore={hasMore}
          onStatusChange={(status) => setCourseStatus(status)}
          currentStatus={courseStatus}
          refetch={refetch}
        />
      </div>

      <DeleteConfirmDialog
        isOpen={showDeleteConfirm}
        onConfirm={confirmDeleteCourse}
        onCancel={() => setShowDeleteConfirm(false)}
      />

      {/* Footer */}
      <Suspense fallback={<div className="h-32 bg-gray-900"></div>}>
        <Footer />
      </Suspense>
    </div>
  );
}
