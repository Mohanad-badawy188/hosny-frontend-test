"use client";

import { useState, useEffect } from "react";
import TeacherHeader from "@/components/teacher/TeacherHeader";
import WelcomeSection from "@/components/teacher/WelcomeSection";
import StatsCards from "@/components/teacher/StatsCards";
import CoursesSection from "@/components/teacher/CoursesSection";
import CreateCourseModal from "@/components/teacher/CreateCourseModal";
import EditCourseModal from "@/components/teacher/EditCourseModal";
import DeleteConfirmDialog from "@/components/teacher/DeleteConfirmDialog";
import {
  getMyCourses,
  Course,
  updateCourse,
  deleteCourse,
} from "@/server-actions/teacher";
import { toast } from "react-toastify";

export default function TeacherDashboard() {
  const [showCreateCourse, setShowCreateCourse] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editCourseData, setEditCourseData] = useState<Course | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteCourseId, setDeleteCourseId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Real courses from backend
  const [teacherCourses, setTeacherCourses] = useState<Course[]>([]);

  // Load courses from backend on component mount
  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    setIsLoading(true);
    try {
      const courses = await getMyCourses();
      setTeacherCourses(courses);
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
      const { name, value } = e.target;

      // Handle categories field specially
      if (name === "categories") {
        const categories = value
          .split(",")
          .map((cat) => cat.trim())
          .filter((cat) => cat.length > 0);
        setEditCourseData({ ...editCourseData, categories });
      } else {
        setEditCourseData({ ...editCourseData, [name]: value });
      }
    }
  };

  const handleEditCourseSave = async () => {
    if (!editCourseData) return;

    setIsSaving(true);
    try {
      // Prepare the update data
      const updateData = {
        title: editCourseData.title,
        description: editCourseData.description,
        categories: editCourseData.categories,
        price: editCourseData.price,
        level: editCourseData.level,
        duration: editCourseData.duration,
      };

      // Call the server action
      const updatedCourse = await updateCourse(editCourseData.id, updateData);

      // Update the course in state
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
  const handleDeleteCourse = (courseId: number) => {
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
        onClose={() => {
          setShowEditModal(false);
          setEditCourseData(null);
        }}
        onSave={handleEditCourseSave}
        onChange={handleEditCourseChange}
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
