"use client";

import { CheckCircle, Circle, Play, Video } from "lucide-react";
import { Lesson } from "@/types/course";
import {
  formatHours,
  formatLessonDuration,
} from "@/components/helpers/formatHours";
import { getUser, User } from "@/server-actions/auth";
import { useEffect, useState } from "react";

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
  console.log(user);
  console.log(currentLesson);
  return (
    <button
      onClick={() => onSelectLesson(lesson)}
      className={`w-full p-3 sm:p-4 text-right hover:bg-pink-100 transition-colors border-b border-gray-100 last:border-b-0 ${
        currentLesson?.id === lesson.id
          ? "bg-pink-100 border-r-4 border-r-pink-500"
          : ""
      }`}
    >
      <div className="flex items-center space-x-2 sm:space-x-3 space-x-reverse ">
        <div className="flex-shrink-0 me-3">
          {user?.role === "STUDENT" && lesson.userProgress[0]?.isCompleted ? (
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
          ) : currentLesson?.id === lesson.id ? (
            <Play className="w-4 h-4 sm:w-5 sm:h-5 text-pink-600" />
          ) : (
            <Circle className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
          )}
        </div>
        <div className="flex-1 text-right">
          <h5
            className={`text-xs sm:text-sm font-medium line-clamp-1 ${
              currentLesson?.id === lesson.id
                ? "text-pink-700 font-semibold"
                : "text-gray-700"
            }`}
          >
            {lesson.title}
          </h5>
          {lesson.duration && (
            <div className="flex items-center justify-between mt-1">
              <div className="flex items-center space-x-1 space-x-reverse text-xs text-gray-500">
                <Video className="w-3 h-3" />
                <span>{formatLessonDuration(lesson.duration)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </button>
  );
}
