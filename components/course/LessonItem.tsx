import { Button } from "@/components/ui/button";
import { Lesson } from "@/types/course";
import { Play, Edit3, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { formatDate } from "../helpers/formatDate";
import { useState } from "react";
import EditVideoModal from "./modals/EditVideoModal";
import { deleteLesson } from "@/server-actions/teacher";
import { toast } from "react-toastify";

interface LessonItemProps {
  lesson: Lesson;
  courseId: string;
  moduleId: string;
  refetchCourse: () => void;
}

export default function LessonItem({
  lesson,
  courseId,
  moduleId,
  refetchCourse,
}: LessonItemProps) {
  const router = useRouter();
  const [showEditModal, setShowEditModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  console.log(lesson);

  const handleDelete = async () => {
    if (!confirm("هل أنت متأكد من حذف هذا الفيديو؟")) {
      return;
    }

    try {
      setIsDeleting(true);
      await deleteLesson(lesson.id);
      toast.success("تم حذف الفيديو بنجاح");
      refetchCourse();
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ أثناء حذف الفيديو");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className="flex items-center space-x-2 space-x-reverse">
            <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-bold text-sm">
              {lesson.order}
            </div>
            <div
              className="w-12 h-12 bg-slate-200 rounded-lg flex items-center justify-center relative overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() =>
                router.push(
                  `/teacher/course/${courseId}/video?module=${moduleId}&lesson=${lesson.id}`
                )
              }
            >
              <img
                src="/placeholder.svg?height=48&width=48"
                alt="فيديو"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <Play className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900">{lesson.title}</h4>
            <p className="text-sm text-slate-600">{lesson.description}</p>
            <p className="text-xs text-slate-500 mt-1">
              {formatDate(lesson.createdAt)}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Button
            onClick={() => setShowEditModal(true)}
            variant="ghost"
            size="sm"
            className="hover:bg-blue-50 hover:text-blue-600"
          >
            <Edit3 className="w-4 h-4" />
          </Button>
          <Button
            onClick={handleDelete}
            variant="ghost"
            size="sm"
            className="hover:bg-red-50 hover:text-red-600"
            disabled={isDeleting}
          >
            {isDeleting ? (
              <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      <EditVideoModal
        show={showEditModal}
        onClose={() => setShowEditModal(false)}
        lesson={lesson}
        refetchCourse={refetchCourse}
      />
    </>
  );
}
