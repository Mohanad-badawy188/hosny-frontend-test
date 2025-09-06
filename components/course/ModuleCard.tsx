import { Button } from "@/components/ui/button";
import {
  Plus,
  ChevronUp,
  ChevronDown,
  Trash2,
  Edit3,
  Loader2,
} from "lucide-react";
import LessonItem from "./LessonItem";
import { Module } from "@/types/course";
import { useState } from "react";
import ModuleModal from "./modals/ModuleModal";
import { deleteModule } from "@/server-actions/teacher";
import { toast } from "react-toastify";
import ConfirmDeleteModal from "../modals/confirmDeleteModal";
import AddLessonModal from "./modals/LessonModals/AddLessonModal";

interface ModuleCardProps {
  module: Module;
  courseId: string;
  refetchCourse: () => void;
}

export default function ModuleCard({
  module,
  courseId,
  refetchCourse,
}: ModuleCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showAddLesson, setShowAddLesson] = useState(false);

  const handleDeleteModule = async () => {
    setIsDeleting(true);
    try {
      await deleteModule(module.id);
      toast.success("تم حذف المستوى بنجاح");
      refetchCourse();
    } catch (error) {
      console.error(error);
      toast.error("حدث خطأ أثناء حذف المستوى");
    } finally {
      setIsDeleting(false);
    }
  };
  return (
    <div className="shadow-md hover:shadow-lg transition-shadow border-0 rounded-xl bg-white">
      <div className="pb-4 px-6 pt-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-10 h-10 bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] rounded-full flex items-center justify-center text-white font-bold text-sm">
              {module.order}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {module.title}
              </h3>
              <p className="text-slate-600 text-sm">{module.description}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 space-x-reverse">
            <Button
              onClick={() => setShowAddLesson(true)}
              size="sm"
              variant="outline"
              className="hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-600"
            >
              <Plus className="w-4 h-4 mr-1" />
              إضافة درس
            </Button>
            <Button
              onClick={() => setIsExpanded(!isExpanded)}
              variant="ghost"
              size="sm"
              className="hover:bg-slate-100"
            >
              {isExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </Button>
            <Button
              onClick={() => setShowEditModal(true)}
              variant="outline"
              size="sm"
              className="hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-600"
            >
              <Edit3 className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => setShowDeleteConfirm(true)}
              variant="outline"
              size="sm"
              className="hover:bg-red-50 hover:border-red-300 hover:text-red-600"
              disabled={isDeleting}
            >
              {isDeleting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Trash2 className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </div>
      {isExpanded && (
        <div className="pt-0 px-6 pb-6">
          <div className="space-y-3">
            {module.lessons.map((lesson) => (
              <LessonItem
                key={lesson.id}
                lesson={lesson}
                courseId={courseId}
                moduleId={module.id}
                refetchCourse={refetchCourse}
              />
            ))}
          </div>
        </div>
      )}
      {showEditModal && (
        <ModuleModal
          moduleData={module}
          show={showEditModal}
          onClose={() => setShowEditModal(false)}
          courseId={courseId}
          refetchCourse={refetchCourse}
        />
      )}
      <ConfirmDeleteModal
        isOpen={showDeleteConfirm}
        onConfirm={handleDeleteModule}
        onClose={() => setShowDeleteConfirm(false)}
        title="تأكيد حذف المستوى"
        description="هل أنت متأكد أنك تريد حذف هذا المستوى؟ لا يمكن التراجع عن هذا الإجراء."
        confirmText="حذف"
        cancelText="إلغاء"
        isDeleting={isDeleting}
      />
      <AddLessonModal
        refetchCourse={refetchCourse}
        moduleId={module.id}
        show={showAddLesson}
        onClose={() => setShowAddLesson(false)}
      />
    </div>
  );
}
