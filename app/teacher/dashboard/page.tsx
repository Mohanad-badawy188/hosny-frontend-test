"use client";

import { useState, useEffect } from "react";
import TeacherHeader from "@/components/teacher/TeacherHeader";
import WelcomeSection from "@/components/teacher/WelcomeSection";
import StatsCards from "@/components/teacher/StatsCards";
import CoursesSection from "@/components/teacher/CoursesSection";
import CreateCourseModal from "@/components/teacher/CreateCourseModal";
import EditCourseModal from "@/components/teacher/EditCourseModal";
import DeleteConfirmDialog from "@/components/teacher/DeleteConfirmDialog";
import { getMyCourses, Course, handleApiError } from "@/server-actions/teacher";
import { toast } from "react-toastify";

export default function TeacherDashboard() {
  const [showCreateCourse, setShowCreateCourse] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editCourseData, setEditCourseData] = useState<Course | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteCourseId, setDeleteCourseId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Real courses from backend
  const [teacherCourses, setTeacherCourses] = useState<Course[]>([]);

  // Load courses from backend on component mount
  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    setIsLoading(true);
    try {
      const result = await handleApiError(getMyCourses);
      if (result.data) {
        console.log(result.data);
        setTeacherCourses(result.data);
      } else if (result.error) {
        toast.error("فشل في تحميل الدورات: " + result.error);
        // Fallback to empty array
        setTeacherCourses([]);
      }
    } catch (error) {
      console.error("Error loading courses:", error);
      toast.error("حدث خطأ أثناء تحميل الدورات");
      setTeacherCourses([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateCourse = () => {
    setShowCreateCourse(true);
  };

  const handleSubmitForReview = async (courseId: number) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Update course status in state
      setTeacherCourses((prevCourses) =>
        prevCourses.map((course) =>
          course.id === courseId
            ? { ...course, status: "PENDING_REVIEW" }
            : course
        )
      );

      // Show success message
      toast.success(
        "تم إرسال الدورة للمراجعة بنجاح! ستتم مراجعتها من قبل الإدارة قريباً"
      );
    } catch (error) {
      console.error("Error submitting course for review:", error);
      toast.error("حدث خطأ أثناء إرسال الدورة للمراجعة");
    }
  };

  // Edit course handlers
  const handleEditCourse = (course: Course) => {
    setEditCourseData({ ...course });
    setShowEditModal(true);
  };

  const handleEditCourseChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (editCourseData) {
      setEditCourseData({ ...editCourseData, [e.target.name]: e.target.value });
    }
  };

  const handleEditCourseSave = () => {
    if (editCourseData) {
      setTeacherCourses((prevCourses) =>
        prevCourses.map((c) =>
          c.id === editCourseData.id ? { ...c, ...editCourseData } : c
        )
      );

      setShowEditModal(false);
      toast.success("تم تحديث الدورة بنجاح");
    }
  };

  // Delete course handlers
  const handleDeleteCourse = (courseId: number) => {
    setDeleteCourseId(courseId);
    setShowDeleteConfirm(true);
  };

  const confirmDeleteCourse = () => {
    if (deleteCourseId) {
      setTeacherCourses((prevCourses) =>
        prevCourses.filter((c) => c.id !== deleteCourseId)
      );

      setShowDeleteConfirm(false);
      setDeleteCourseId(null);
      toast.success("تم حذف الدورة بنجاح");
    }
  };

  const handleCourseCreated = () => {
    // Reload courses after successful creation
    loadCourses();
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
          onSubmitForReview={handleSubmitForReview}
          onCreateCourse={handleCreateCourse}
          isLoading={isLoading}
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
        onClose={() => setShowEditModal(false)}
        onSave={handleEditCourseSave}
        onChange={handleEditCourseChange}
      />

      <DeleteConfirmDialog
        isOpen={showDeleteConfirm}
        onConfirm={confirmDeleteCourse}
        onCancel={() => setShowDeleteConfirm(false)}
      />
    </div>
  );
}
