"use client";

import { Button } from "@/components/ui/button";
import {
  Plus,
  ChevronUp,
  ChevronDown,
  Trash2,
  Edit3,
  Loader2,
  GripVertical,
} from "lucide-react";
import LessonItem from "./LessonItem";
import { Module, Lesson } from "@/types/course";
import { useState, useEffect } from "react";
import ModuleModal from "./modals/ModuleModal";
import { deleteModule, updateGenericLesson } from "@/server-actions/teacher";
import { toast } from "react-toastify";
import ConfirmDeleteModal from "../modals/confirmDeleteModal";
import AddLessonModal from "./modals/LessonModals/AddLessonModal";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface ModuleCardProps {
  module: Module;
  courseId: string;
  refetchCourse: () => void;
  dragHandleProps?: {
    attributes: any;
    listeners: any;
  };
}

interface SortableLessonItemProps {
  lesson: Lesson;
  courseId: string;
  moduleId: string;
  refetchCourse: () => void;
}

function SortableLessonItem({
  lesson,
  courseId,
  moduleId,
  refetchCourse,
}: SortableLessonItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: lesson.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <LessonItem
        lesson={lesson}
        courseId={courseId}
        moduleId={moduleId}
        refetchCourse={refetchCourse}
        dragHandleProps={{ attributes, listeners }}
      />
    </div>
  );
}

export default function ModuleCard({
  module,
  courseId,
  refetchCourse,
  dragHandleProps,
}: ModuleCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showAddLesson, setShowAddLesson] = useState(false);
  const [localLessons, setLocalLessons] = useState<Lesson[]>(module.lessons);
  const [isUpdatingLessons, setIsUpdatingLessons] = useState(false);

  // Update local lessons when module prop changes
  useEffect(() => {
    setLocalLessons(module.lessons);
  }, [module.lessons]);

  // Drag and drop sensors for lessons
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleLessonDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = localLessons.findIndex((l) => l.id === active.id);
    const newIndex = localLessons.findIndex((l) => l.id === over.id);

    if (oldIndex === -1 || newIndex === -1) {
      return;
    }

    // Reorder lessons locally
    const reorderedLessons = arrayMove(localLessons, oldIndex, newIndex);

    // Update order for each lesson
    const updatedLessons = reorderedLessons.map((lesson, index) => ({
      ...lesson,
      order: index + 1,
    }));

    // Update local state immediately for better UX
    setLocalLessons(updatedLessons);

    // Make API requests for each lesson that changed position
    setIsUpdatingLessons(true);
    try {
      // Find lessons that actually changed position
      const lessonsToUpdate = updatedLessons.filter((lesson) => {
        const originalLesson = localLessons.find((l) => l.id === lesson.id);
        return originalLesson && originalLesson.order !== lesson.order;
      });

      // Make individual API requests for each lesson that changed
      const updatePromises = lessonsToUpdate.map((lesson) =>
        updateGenericLesson(lesson.id, { order: lesson.order })
      );

      await Promise.all(updatePromises);
      toast.success("تم تحديث ترتيب الدروس بنجاح");
      refetchCourse();
    } catch (error) {
      console.error("Error updating lesson order:", error);
      toast.error("حدث خطأ أثناء تحديث ترتيب الدروس");
      // Revert to original order on error
      setLocalLessons(module.lessons);
    } finally {
      setIsUpdatingLessons(false);
    }
  };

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
    <div className="shadow-md hover:shadow-lg transition-shadow border-0 rounded-xl bg-white dark:bg-card dark:border dark:border-border">
      <div className="pb-4 px-6 pt-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 space-x-reverse">
            {dragHandleProps && (
              <div
                {...dragHandleProps.attributes}
                {...dragHandleProps.listeners}
                className="flex items-center cursor-grab active:cursor-grabbing hover:bg-slate-100 p-2 rounded transition-colors dark:hover:bg-zinc-800"
              >
                <GripVertical className="w-5 h-5 text-slate-400 dark:text-zinc-500" />
              </div>
            )}
            <div className="w-10 h-10 bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] rounded-full flex items-center justify-center text-white font-bold text-sm">
              {module.order}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-100">
                {module.title}
              </h3>
              <p className="text-slate-600 text-sm dark:text-zinc-400">{module.description}</p>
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
              className="hover:bg-slate-100 dark:hover:bg-zinc-800 dark:text-zinc-200"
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
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleLessonDragEnd}
          >
            <SortableContext
              items={localLessons.map((l) => l.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-3">
                {localLessons.map((lesson) => (
                  <SortableLessonItem
                    key={lesson.id}
                    lesson={lesson}
                    courseId={courseId}
                    moduleId={module.id}
                    refetchCourse={refetchCourse}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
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
