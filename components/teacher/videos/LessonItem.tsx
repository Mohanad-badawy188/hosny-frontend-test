"use client";

import {
  CheckCircle,
  Circle,
  Play,
  Video,
  File,
  Target,
  FileText,
  Radio,
  Type,
} from "lucide-react";
import { Lesson } from "@/types/course";
import {
  formatHours,
  formatLessonDuration,
} from "@/components/helpers/formatHours";
import { getUser, User } from "@/server-actions/auth";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

interface LessonItemProps {
  lesson: Lesson;
  currentLesson: Lesson | null;
  onSelectLesson: (lesson: Lesson) => void;
}

export default function LessonItem({
  lesson,
  currentLesson,
  onSelectLesson,
}: LessonItemProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUser();
      if (user) {
        setUser(user);
      }
    };
    fetchUser();
  }, []);
  const getLessonIcon = (type: string) => {
    switch (type) {
      case "VIDEO":
        return <Video className="w-3 h-3" />;
      case "ATTACHMENT":
        return <File className="w-3 h-3" />;
      case "QUIZ":
        return <Target className="w-3 h-3" />;
      case "DOCUMENT":
        return <FileText className="w-3 h-3" />;
      case "TEXT":
        return <Type className="w-3 h-3" />;
      case "LIVE_SESSION":
        return <Radio className="w-3 h-3" />;
      default:
        return <Video className="w-3 h-3" />;
    }
  };

  const getLessonTypeLabel = (type: string) => {
    switch (type) {
      case "VIDEO":
        return "فيديو";
      case "ATTACHMENT":
        return "ملف مرفق";
      case "QUIZ":
        return "اختبار";
      case "DOCUMENT":
        return "مستند";
      case "TEXT":
        return "نص فقط";
      case "LIVE_SESSION":
        return "جلسة مباشرة";
      default:
        return "محتوى";
    }
  };

  return (
    <button
      onClick={() => onSelectLesson(lesson)}
      className={`w-full py-1 px-2.5 sm:py-1.5 sm:px-3 text-right transition-colors border-b border-gray-100 last:border-b-0 ${
        currentLesson?.id === lesson.id
          ? "border-r-4"
          : ""
      }`}
      style={{
        borderRightColor: currentLesson?.id === lesson.id ? "#fda04a" : "transparent",
        backgroundColor: currentLesson?.id === lesson.id
          ? isDark
            ? "#27272a"
            : "#e5e7eb"
          : "transparent",
      }}
      onMouseEnter={(e) => {
        if (currentLesson?.id !== lesson.id) {
          e.currentTarget.style.backgroundColor = isDark ? "#27272a" : "#e5e7eb";
        }
      }}
      onMouseLeave={(e) => {
        if (currentLesson?.id !== lesson.id) {
          e.currentTarget.style.backgroundColor = "transparent";
        } else {
          e.currentTarget.style.backgroundColor = isDark ? "#27272a" : "#e5e7eb";
        }
      }}
    >
      <div className="flex items-center space-x-1.5 sm:space-x-2 space-x-reverse">
        <div className="flex-shrink-0 me-2">
          {user?.role === "STUDENT" && lesson.userProgress?.[0]?.isCompleted ? (
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
          ) : currentLesson?.id === lesson.id ? (
            lesson.type === "VIDEO" ? (
              <Play className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#fda04a' }} />
            ) : lesson.type === "QUIZ" ? (
              <Target className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#fda04a' }} />
            ) : lesson.type === "ATTACHMENT" ? (
              <File className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#fda04a' }} />
            ) : lesson.type === "DOCUMENT" ? (
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#fda04a' }} />
            ) : lesson.type === "TEXT" ? (
              <Type className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#fda04a' }} />
            ) : lesson.type === "LIVE_SESSION" ? (
              <Radio className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#fda04a' }} />
            ) : (
              <Play className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#fda04a' }} />
            )
          ) : lesson.type === "VIDEO" ? (
            <Video className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 dark:text-zinc-400" />
          ) : lesson.type === "QUIZ" ? (
            <Target className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 dark:text-zinc-400" />
          ) : lesson.type === "ATTACHMENT" ? (
            <File className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 dark:text-zinc-400" />
          ) : lesson.type === "DOCUMENT" ? (
            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 dark:text-zinc-400" />
          ) : lesson.type === "TEXT" ? (
            <Type className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 dark:text-zinc-400" />
          ) : lesson.type === "LIVE_SESSION" ? (
            <Radio className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 dark:text-zinc-400" />
          ) : (
            <Circle className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 dark:text-zinc-400" />
          )}
        </div>
        <div className="flex-1 text-right">
          <h5
            className={`text-xs sm:text-sm font-medium line-clamp-1 ${
              currentLesson?.id === lesson.id
                ? "text-gray-900 font-semibold dark:text-zinc-100"
                : "text-gray-700 dark:text-zinc-100"
            }`}
          >
            {lesson.title}
          </h5>
          <div className="flex items-center justify-between mt-0.5">
            <div
              className={`flex items-center space-x-1 space-x-reverse text-xs text-gray-500 ${
                currentLesson?.id === lesson.id
                  ? "dark:text-zinc-300"
                  : "dark:text-zinc-300"
              }`}
            >
              {getLessonIcon(lesson.type)}
              <span>{getLessonTypeLabel(lesson.type)}</span>
            </div>
            {lesson.duration > 0 && (
              <div
                className={`text-xs text-gray-500 ${
                  currentLesson?.id === lesson.id
                    ? "dark:text-zinc-300"
                    : "dark:text-zinc-300"
                }`}
              >
                {formatLessonDuration(lesson.duration)}
              </div>
            )}
          </div>
        </div>
      </div>
    </button>
  );
}
