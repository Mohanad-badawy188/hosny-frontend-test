import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lesson } from "@/types/course";
import {
  Play,
  Edit3,
  Trash2,
  FileQuestion,
  Download,
  FileText,
  Radio,
  Type,
  Clock,
  Award,
  GripVertical,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { formatDate } from "../helpers/formatDate";
import { useState } from "react";
import EditLessonModal from "./modals/EditLessonModal";
import ConfirmDeleteModal from "./modals/ConfirmDeleteModal";
import { deleteLesson } from "@/server-actions/teacher";
import { toast } from "react-toastify";

interface LessonItemProps {
  lesson: Lesson;
  courseId: string;
  moduleId: string;
  refetchCourse: () => void;
  dragHandleProps?: {
    attributes: any;
    listeners: any;
  };
}

export default function LessonItem({
  lesson,
  courseId,
  moduleId,
  refetchCourse,
  dragHandleProps,
}: LessonItemProps) {
  const router = useRouter();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  console.log(lesson);

  const handleDeleteClick = () => {
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    const lessonTypeArabic = getLessonTypeArabic(lesson.type);

    try {
      setIsDeleting(true);
      await deleteLesson(lesson.id);
      toast.success(`تم حذف ${lessonTypeArabic} بنجاح`);
      setShowDeleteModal(false);
      refetchCourse();
    } catch (error: any) {
      toast.error(error.message || `حدث خطأ أثناء حذف ${lessonTypeArabic}`);
    } finally {
      setIsDeleting(false);
    }
  };

  const getLessonTypeArabic = (type: string) => {
    switch (type) {
      case "VIDEO":
        return "الفيديو";
      case "QUIZ":
        return "الاختبار";
      case "ATTACHMENT":
        return "المرفق";
      case "DOCUMENT":
        return "المستند";
      case "TEXT":
        return "نص فقط";
      case "LIVE_SESSION":
        return "الجلسة المباشرة";
      default:
        return "الدرس";
    }
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case "VIDEO":
        return Play;
      case "QUIZ":
        return FileQuestion;
      case "ATTACHMENT":
        return Download;
      case "DOCUMENT":
        return FileText;
      case "TEXT":
        return Type;
      case "LIVE_SESSION":
        return Radio;
      default:
        return Play;
    }
  };

  const getLessonIconColor = (type: string) => {
    switch (type) {
      case "VIDEO":
        return "text-blue-600";
      case "QUIZ":
        return "text-purple-600";
      case "ATTACHMENT":
        return "text-green-600";
      case "DOCUMENT":
        return "text-orange-600";
      case "TEXT":
        return "text-amber-600";
      case "LIVE_SESSION":
        return "text-red-600";
      default:
        return "text-blue-600";
    }
  };

  const getLessonBadgeColor = (type: string) => {
    switch (type) {
      case "VIDEO":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "QUIZ":
        return "bg-purple-50 text-purple-700 border-purple-200";
      case "ATTACHMENT":
        return "bg-green-50 text-green-700 border-green-200";
      case "DOCUMENT":
        return "bg-orange-50 text-orange-700 border-orange-200";
      case "TEXT":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "LIVE_SESSION":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-blue-50 text-blue-700 border-blue-200";
    }
  };

  const handleLessonClick = () => {
    // Navigate to video/lesson page
    router.push(
      `/teacher/course/${courseId}/video?module=${moduleId}&lesson=${lesson.id}`
    );
  };

  const IconComponent = getLessonIcon(lesson.type || "VIDEO");

  return (
    <>
      <div className="flex items-center justify-between px-3 py-2 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors dark:bg-zinc-900 dark:hover:bg-zinc-800">
        <div className="flex items-center space-x-2.5 space-x-reverse">
          <div className="flex items-center space-x-2 space-x-reverse">
            {dragHandleProps && (
              <div
                {...dragHandleProps.attributes}
                {...dragHandleProps.listeners}
                className="flex items-center cursor-grab active:cursor-grabbing hover:bg-slate-200 p-1.5 rounded transition-colors dark:hover:bg-zinc-700"
              >
                <GripVertical className="w-4 h-4 text-slate-400 dark:text-zinc-500" />
              </div>
            )}
            <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-bold text-sm dark:bg-zinc-700 dark:text-zinc-200">
              {lesson.order}
            </div>
            <div
              className={`w-12 h-12 bg-slate-200 rounded-lg flex items-center justify-center relative overflow-hidden cursor-pointer hover:opacity-80 transition-opacity dark:bg-zinc-700 ${getLessonIconColor(
                lesson.type || "VIDEO"
              )}`}
              onClick={handleLessonClick}
            >
              {lesson.thumbnail ? (
                <>
                  <img
                    src={lesson.thumbnail}
                    alt={getLessonTypeArabic(lesson.type || "VIDEO")}
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <IconComponent className="w-4 h-4 text-white" />
                  </div>
                </>
              ) : (
                <IconComponent className="w-6 h-6" />
              )}
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <h4 className="font-semibold text-slate-900 dark:text-zinc-100">{lesson.title}</h4>
              <Badge
                variant="outline"
                className={`text-xs ${getLessonBadgeColor(
                  lesson.type || "VIDEO"
                )}`}
              >
                {getLessonTypeArabic(lesson.type || "VIDEO")}
              </Badge>
              {lesson.isPreview && (
                <Badge
                  variant="outline"
                  className="text-xs bg-yellow-50 text-yellow-700 border-yellow-200"
                >
                  مجاني
                </Badge>
              )}
            </div>
            <p className="text-sm text-slate-600 dark:text-zinc-400">{lesson.description}</p>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-zinc-400">
                <Clock className="w-3 h-3" />
                {lesson.duration} دقيقة
              </div>
              {lesson.type === "QUIZ" && lesson.quiz && (
                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-zinc-400">
                  <Award className="w-3 h-3" />
                  {lesson.quiz.questions?.length || 0} سؤال
                </div>
              )}
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                {formatDate(lesson.createdAt)}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2 space-x-reverse">
          {lesson.type !== "ATTACHMENT" && (
            <Button
              onClick={() => setShowEditModal(true)}
              variant="ghost"
              size="sm"
              className="hover:bg-blue-50 hover:text-blue-600"
            >
              <Edit3 className="w-4 h-4" />
            </Button>
          )}
          <Button
            onClick={handleDeleteClick}
            variant="ghost"
            size="sm"
            className="hover:bg-red-50 hover:text-red-600"
            disabled={isDeleting}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <EditLessonModal
        show={showEditModal}
        onClose={() => setShowEditModal(false)}
        lesson={lesson}
        refetchCourse={refetchCourse}
      />

      <ConfirmDeleteModal
        show={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        title="تأكيد حذف الدرس"
        description={`هل أنت متأكد من حذف هذا ${getLessonTypeArabic(
          lesson.type
        )}؟ سيتم حذف جميع البيانات المرتبطة به نهائياً.`}
        itemName={lesson.title}
        isLoading={isDeleting}
      />
    </>
  );
}
