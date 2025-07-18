import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import ModuleCard from "./ModuleCard";
import { Module } from "@/types/course";
import ModuleModal from "./modals/ModuleModal";
import { useState } from "react";

interface CourseContentSectionProps {
  modules: Module[];
  courseId: string;
  refetchCourse: () => void;
}

export default function CourseContentSection({
  modules,
  courseId,
  refetchCourse,
}: CourseContentSectionProps) {
  const [showAddModule, setShowAddModule] = useState(false);
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          المستويات والمحتوى
        </h2>
        <div className="flex items-center space-x-4 space-x-reverse">
          <div className="flex items-center space-x-4 space-x-reverse text-slate-600">
            <span>{modules.length} مستوى</span>
            <span>•</span>
            <span>
              {modules.reduce(
                (total, module) => total + module.lessons.length,
                0
              )}{" "}
              فيديو
            </span>
          </div>
          <Button
            onClick={() => setShowAddModule(true)}
            className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] text-white"
          >
            <Plus className="w-4 h-4 ml-2" />
            إضافة مستوى جديد
          </Button>
        </div>
      </div>
      <div className="space-y-4">
        {modules.map((module, moduleIndex) => (
          <ModuleCard
            key={module.id}
            module={module}
            courseId={courseId}
            refetchCourse={refetchCourse}
          />
        ))}
      </div>
      {/* Add Module Modal */}
      <ModuleModal
        refetchCourse={refetchCourse}
        show={showAddModule}
        onClose={() => setShowAddModule(false)}
        courseId={courseId}
      />
      {/* Add Video Modal */}

      {/* Edit Video Modal */}
      {/* <EditVideoModal
        show={!!showEditVideo}
        onClose={resetEditVideoForm}
        editVideo={editVideo}
        setEditVideo={setEditVideo}
        onSaveEditVideo={() => {
          console.log(showEditVideo);
        }}
      /> */}
    </div>
  );
}
