"use client";

import { Button } from "@/components/ui/button";
import { Plus, Loader2 } from "lucide-react";
import ModuleCard from "./ModuleCard";
import { Module } from "@/types/course";
import ModuleModal from "./modals/ModuleModal";
import { useState, useEffect } from "react";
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
import { updateModule } from "@/server-actions/teacher";
import { toast } from "react-toastify";

interface CourseContentSectionProps {
  modules: Module[];
  courseId: string;
  refetchCourse: () => void;
}

interface SortableModuleCardProps {
  module: Module;
  courseId: string;
  refetchCourse: () => void;
}

function SortableModuleCard({
  module,
  courseId,
  refetchCourse,
}: SortableModuleCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: module.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <ModuleCard
        module={module}
        courseId={courseId}
        refetchCourse={refetchCourse}
        dragHandleProps={{ attributes, listeners }}
      />
    </div>
  );
}

export default function CourseContentSection({
  modules,
  courseId,
  refetchCourse,
}: CourseContentSectionProps) {
  const [showAddModule, setShowAddModule] = useState(false);
  const [localModules, setLocalModules] = useState<Module[]>(modules);
  const [isUpdating, setIsUpdating] = useState(false);

  // Update local modules when props change
  useEffect(() => {
    setLocalModules(modules);
  }, [modules]);

  // Drag and drop sensors
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = localModules.findIndex((m) => m.id === active.id);
    const newIndex = localModules.findIndex((m) => m.id === over.id);

    if (oldIndex === -1 || newIndex === -1) {
      return;
    }

    // Reorder modules locally
    const reorderedModules = arrayMove(localModules, oldIndex, newIndex);

    // Update order for each module
    const updatedModules = reorderedModules.map((module, index) => ({
      ...module,
      order: index + 1,
    }));

    // Update local state immediately for better UX
    setLocalModules(updatedModules);

    // Make API requests for each module that changed position
    setIsUpdating(true);
    try {
      // Find modules that actually changed position
      const modulesToUpdate = updatedModules.filter((module) => {
        const originalModule = localModules.find((m) => m.id === module.id);
        return originalModule && originalModule.order !== module.order;
      });

      // Make individual API requests for each module that changed
      const updatePromises = modulesToUpdate.map((module) =>
        updateModule(module.id, { order: module.order })
      );

      await Promise.all(updatePromises);
      toast.success("تم تحديث ترتيب المستويات بنجاح");
      refetchCourse();
    } catch (error) {
      console.error("Error updating module order:", error);
      toast.error("حدث خطأ أثناء تحديث ترتيب المستويات");
      // Revert to original order on error
      setLocalModules(modules);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-zinc-100">
          المستويات والمحتوى
        </h2>
        <div className="flex items-center space-x-4 space-x-reverse">
          <div className="flex items-center space-x-4 space-x-reverse text-slate-600 dark:text-zinc-400">
            {isUpdating && (
              <Loader2 className="w-4 h-4 animate-spin text-[#c44c6b]" />
            )}
            <span>{localModules.length} مستوى</span>
            <span>•</span>
            <span>
              {localModules.reduce(
                (total, module) => total + module.lessons.length,
                0
              )}{" "}
              درس
            </span>
          </div>
          <Button
            onClick={() => setShowAddModule(true)}
            className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] text-white"
            disabled={isUpdating}
          >
            <Plus className="w-4 h-4 ml-2" />
            اضافة وحدة جديدة
          </Button>
        </div>
      </div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={localModules.map((m) => m.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-4">
            {localModules.map((module) => (
              <SortableModuleCard
                key={module.id}
                module={module}
                courseId={courseId}
                refetchCourse={refetchCourse}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      {/* Add Module Modal */}
      <ModuleModal
        refetchCourse={refetchCourse}
        show={showAddModule}
        onClose={() => setShowAddModule(false)}
        courseId={courseId}
      />
    </div>
  );
}
