"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import TeacherHeader from "@/components/teacher/TeacherHeader";
import WelcomeSection from "@/components/teacher/WelcomeSection";
import StatsCards from "@/components/teacher/StatsCards";
import CoursesSection from "@/components/teacher/CoursesSection";
import CreateCourseModal from "@/components/teacher/CreateCourseModal";
import EditCourseModal from "@/components/teacher/EditCourseModal";
import DeleteConfirmDialog from "@/components/teacher/DeleteConfirmDialog";
import {
  getMyCourses,
  updateCourse,
  deleteCourse,
} from "@/server-actions/teacher";
import { toast } from "react-toastify";
import { Course, EditCourseData } from "@/types/course";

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
      const response = await getMyCourses(courseStatus, currentPage);
      console.log(courseStatus);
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
    [isLoadingMore, hasMore]
  );

  const handleCreateCourse = () => {
    setShowCreateCourse(true);
  };

  // Edit course handlers
  const handleEditCourse = (course: Course) => {
    setEditCourseData({ ...course });
    setShowEditModal(true);
  };

  const handleEditCourseSave = async (data: EditCourseData) => {
    if (!editCourseData) return;
    setIsSaving(true);
    try {
      const updateData = {
        title: data.title,
        description: data.description,
        categories: data.categories,
        price: data.price,
        level: data.level,
        duration: data.duration,
      };
      const updatedCourse = await updateCourse(
        editCourseData.id,
        updateData,
        data.thumbnail
      );
      setTeacherCourses((prevCourses) =>
        prevCourses.map((c) => (c.id === editCourseData.id ? updatedCourse : c))
      );
      setShowEditModal(false);
      setEditCourseData(null);
      toast.success("تم تحديث الدورة بنجاح");
    } catch (error) {
      console.error("Error updating course:", error);
      toast.error("حدث خطأ أثناء تحديث الدورة");
    } finally {
      setIsSaving(false);
    }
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
        prevCourses.filter((c) => c.id !== deleteCourseId)
      );

      setShowDeleteConfirm(false);
      setDeleteCourseId(null);
      toast.success("تم حذف الدورة بنجاح");
    } catch (error) {
      console.error("Error deleting course:", error);
      toast.error("حدث خطأ أثناء حذف الدورة");
    }
  };

  const handleCourseCreated = () => {
    // Reload courses after successful creation
    loadCourses(true);
  };
  const refetch = () => {
    loadCourses(true, false);
  };
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50"
      dir="rtl"
    >
      {/* Header */}
      <TeacherHeader onCreateCourse={handleCreateCourse} />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <WelcomeSection />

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

      {/* Modals */}
      <CreateCourseModal
        isOpen={showCreateCourse}
        onClose={() => setShowCreateCourse(false)}
        onSuccess={handleCourseCreated}
      />

      <EditCourseModal
        isOpen={showEditModal}
        courseData={editCourseData}
        onClose={() => {
          setShowEditModal(false);
          setEditCourseData(null);
        }}
        onSave={handleEditCourseSave}
        isSaving={isSaving}
      />

      <DeleteConfirmDialog
        isOpen={showDeleteConfirm}
        onConfirm={confirmDeleteCourse}
        onCancel={() => setShowDeleteConfirm(false)}
      />
    </div>
  );
}
