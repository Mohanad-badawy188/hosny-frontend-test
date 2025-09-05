"use client";

import { useState, useEffect } from "react";
import { Lesson } from "@/types/course";
import AddVideoModal from "./LessonModals/AddVideoModal";
import AddQuizModal from "./LessonModals/AddQuizModal";
import AddAttachmentModal from "./LessonModals/AddAttachmentModal";

interface EditLessonModalProps {
  show: boolean;
  onClose: () => void;
  lesson: Lesson;
  refetchCourse: () => void;
}

type LessonType = "VIDEO" | "QUIZ" | "ATTACHMENT" | "DOCUMENT" | "LIVE_SESSION";

export default function EditLessonModal({
  show,
  onClose,
  lesson,
  refetchCourse,
}: EditLessonModalProps) {
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [showAttachmentModal, setShowAttachmentModal] = useState(false);

  useEffect(() => {
    if (show && lesson) {
      // Open the appropriate modal based on lesson type
      switch (lesson.type) {
        case "VIDEO":
          setShowVideoModal(true);
          break;
        case "QUIZ":
          setShowQuizModal(true);
          break;
        case "ATTACHMENT":
          setShowAttachmentModal(true);
          break;
        default:
          // For unsupported types, just close
          onClose();
          break;
      }
    }
  }, [show, lesson, onClose]);

  const handleCloseSubModal = () => {
    setShowVideoModal(false);
    setShowQuizModal(false);
    setShowAttachmentModal(false);
    onClose();
  };

  return (
    <>
      {/* Video Modal */}
      <AddVideoModal
        refetchCourse={refetchCourse}
        moduleId={lesson.moduleId}
        show={showVideoModal}
        onClose={handleCloseSubModal}
        editLesson={lesson.type === "VIDEO" ? lesson : undefined}
      />

      {/* Quiz Modal */}
      <AddQuizModal
        refetchCourse={refetchCourse}
        moduleId={lesson.moduleId}
        show={showQuizModal}
        onClose={handleCloseSubModal}
        editLesson={lesson.type === "QUIZ" ? lesson : undefined}
      />

      {/* Attachment Modal */}
      <AddAttachmentModal
        refetchCourse={refetchCourse}
        moduleId={lesson.moduleId}
        show={showAttachmentModal}
        onClose={handleCloseSubModal}
        editLesson={lesson.type === "ATTACHMENT" ? lesson : undefined}
      />
    </>
  );
}
