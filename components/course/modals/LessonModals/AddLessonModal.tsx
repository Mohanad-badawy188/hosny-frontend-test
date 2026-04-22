"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Play, FileQuestion, Download, FileText } from "lucide-react";
import AddVideoModal from "./AddVideoModal";
import AddQuizModal from "./AddQuizModal";
import AddAttachmentModal from "./AddAttachmentModal";
import AddTextModal from "./AddTextModal";

interface AddLessonModalProps {
  show: boolean;
  onClose: () => void;
  moduleId: string;
  refetchCourse: () => void;
}

type LessonType = "VIDEO" | "QUIZ" | "ATTACHMENT" | "DOCUMENT" | "LIVE_SESSION" | "TEXT";

const lessonTypes = [
  {
    type: "VIDEO" as LessonType,
    title: "فيديو تعليمي",
    description: "درس فيديو تفاعلي مع إمكانية التحكم في السرعة والجودة",
    icon: Play,
    color: "from-blue-500 to-blue-600",
    available: true,
  },
  {
    type: "QUIZ" as LessonType,
    title: "اختبار تفاعلي",
    description: "اختبار شامل مع أنواع مختلفة من الأسئلة والتقييم الفوري",
    icon: FileQuestion,
    color: "from-purple-500 to-purple-600",
    available: true,
  },
  {
    type: "ATTACHMENT" as LessonType,
    title: "ملف مرفق",
    description: "ملفات PDF أو مستندات قابلة للتحميل",
    icon: Download,
    color: "from-green-500 to-green-600",
    available: true,
  },
  {
    type: "TEXT" as LessonType,
    title: "نص فقط",
    description: "درس نصي بدون فيديو أو مرفقات",
    icon: FileText,
    color: "from-amber-500 to-amber-600",
    available: true,
  },
];

export default function AddLessonModal({
  show,
  onClose,
  moduleId,
  refetchCourse,
}: AddLessonModalProps) {
  const [selectedType, setSelectedType] = useState<LessonType | null>(null);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [showAttachmentModal, setShowAttachmentModal] = useState(false);
  const [showTextModal, setShowTextModal] = useState(false);

  const handleTypeSelect = (type: LessonType) => {
    setSelectedType(type);

    switch (type) {
      case "VIDEO":
        setShowVideoModal(true);
        onClose();
        break;
      case "QUIZ":
        setShowQuizModal(true);
        onClose();
        break;
      case "ATTACHMENT":
        setShowAttachmentModal(true);
        onClose();
        break;
      case "TEXT":
        setShowTextModal(true);
        onClose();
        break;
      default:
        break;
    }
  };

  const handleCloseSubModal = () => {
    setShowVideoModal(false);
    setShowQuizModal(false);
    setShowAttachmentModal(false);
    setShowTextModal(false);
    setSelectedType(null);
  };

  return (
    <>
      <Dialog open={show} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto dark:border-border dark:bg-card">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center text-slate-900 dark:text-zinc-100">
              اختر نوع الدرس
            </DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
            {lessonTypes.map((lessonType) => (
              <Card
                key={lessonType.type}
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg border-2 ${
                  lessonType.available
                    ? "hover:border-[#c44c6b] hover:scale-105"
                    : "opacity-60 cursor-not-allowed"
                }`}
                onClick={() =>
                  lessonType.available && handleTypeSelect(lessonType.type)
                }
              >
                <CardHeader className="text-center pb-2">
                  <div
                    className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r ${lessonType.color} flex items-center justify-center text-white mb-3`}
                  >
                    <lessonType.icon className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-lg font-bold text-slate-900 dark:text-zinc-100">
                    {lessonType.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-slate-600 text-sm leading-relaxed dark:text-zinc-400">
                    {lessonType.description}
                  </CardDescription>
                  {!lessonType.available && (
                    <div className="mt-3 text-xs text-slate-500 bg-slate-100 rounded-full px-3 py-1 dark:bg-zinc-800 dark:text-zinc-400">
                      قريباً
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center pb-4">
            <Button variant="outline" onClick={onClose} className="px-8">
              إلغاء
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Video Modal */}
      <AddVideoModal
        refetchCourse={refetchCourse}
        moduleId={moduleId}
        show={showVideoModal}
        onClose={handleCloseSubModal}
      />

      {/* Quiz Modal */}
      <AddQuizModal
        refetchCourse={refetchCourse}
        moduleId={moduleId}
        show={showQuizModal}
        onClose={handleCloseSubModal}
      />

      {/* Attachment Modal */}
      <AddAttachmentModal
        refetchCourse={refetchCourse}
        moduleId={moduleId}
        show={showAttachmentModal}
        onClose={handleCloseSubModal}
      />

      {/* Text-only Modal */}
      <AddTextModal
        refetchCourse={refetchCourse}
        moduleId={moduleId}
        show={showTextModal}
        onClose={handleCloseSubModal}
      />
    </>
  );
}
