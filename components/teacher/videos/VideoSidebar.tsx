"use client";

import { ChevronDown, ChevronUp, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Module, Lesson } from "@/types/course";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import ModuleCard from "./ModuleCard";
import type { TelegramInviteResult } from "@/server-actions/student";

interface Quiz {
  id: string;
  title: string;
  description: string;
  timeLimit?: number;
  maxAttempts: number;
  passingScore?: number;
  totalQuestions: number;
  totalPoints: number;
  isPublished: boolean;
  attempts: QuizAttempt[];
}

interface QuizAttempt {
  id: string;
  attemptNumber: number;
  score?: number;
  maxScore?: number;
  percentage?: number;
  isPassed?: boolean;
  status: "in_progress" | "completed" | "abandoned" | "timed_out";
  startedAt: string;
  completedAt?: string;
  timeSpent?: number;
}

interface VideoSidebarProps {
  modules: (Module & { quizzes?: Quiz[] })[];
  currentLesson: Lesson | null;
  currentQuiz?: Quiz | null;
  onSelectLesson: (lesson: Lesson) => void;
  onStartQuiz: (quiz: Quiz) => void;
  onToggleModule: (moduleId: string) => void;
  courseId?: string;
  onGetTelegramInvite?: (courseId: string) => Promise<TelegramInviteResult>;
}

export default function VideoSidebar({
  modules,
  currentLesson,
  currentQuiz,
  onSelectLesson,
  onStartQuiz,
  onToggleModule,
  courseId,
  onGetTelegramInvite,
}: VideoSidebarProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [expandedModules, setExpandedModules] = useState<Set<string>>(
    new Set(),
  );
  const [isTelegramLoading, setIsTelegramLoading] = useState(false);

  // Initialize expanded modules when modules change or when currentLesson changes
  useEffect(() => {
    if (modules.length > 0 && expandedModules.size === 0) {
      let moduleToExpand = modules[0].id; // Default to first module

      // If there's a current lesson, find its module and expand it
      if (currentLesson) {
        const moduleWithCurrentLesson = modules.find((module) =>
          module.lessons.some((lesson) => lesson.id === currentLesson.id),
        );
        if (moduleWithCurrentLesson) {
          moduleToExpand = moduleWithCurrentLesson.id;
        }
      }

      setExpandedModules(new Set([moduleToExpand]));
    }
  }, [modules, currentLesson]);

  const onToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleToggleModule = (moduleId: string) => {
    const newExpandedModules = new Set(expandedModules);
    if (newExpandedModules.has(moduleId)) {
      newExpandedModules.delete(moduleId);
    } else {
      newExpandedModules.add(moduleId);
    }
    setExpandedModules(newExpandedModules);
    onToggleModule(moduleId);
  };

  // Create modules with local expansion state
  const modulesWithLocalState = modules.map((module) => ({
    ...module,
    isExpanded: expandedModules.has(module.id),
  }));

  return (
    <div
      className={`${
        sidebarCollapsed ? "w-12 sm:w-16" : "w-full lg:w-64"
      } bg-white border border-slate-300 rounded-3xl transition-all duration-300 flex flex-col shadow-lg fixed top-24 right-1 bottom-1 z-40 dark:border-zinc-700 dark:bg-zinc-900/95`}
    >
      {/* Sidebar Header */}
      <div className="p-1 sm:p-2 border-b border-gray-200 dark:border-zinc-700">
        <div className="flex items-center justify-between">
          {!sidebarCollapsed && (
            <div>
              <h3 className="font-bold text-gray-900 text-sm sm:text-base dark:text-zinc-100">
                محتوى الدورة
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-zinc-400">
                {/* {completedLessons} من {totalLessons} دروس */}
              </p>
            </div>
          )}
          <Button
            onClick={onToggleSidebar}
            variant="ghost"
            size="sm"
            className="hover:bg-gray-100 p-1 sm:p-2 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {sidebarCollapsed ? (
              <ChevronUp className="w-3 h-3 sm:w-4 sm:h-4" />
            ) : (
              <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Telegram Group Button */}
      {!sidebarCollapsed && courseId && onGetTelegramInvite && (
        <div className="px-2 sm:px-3 py-2 border-b border-gray-200 dark:border-zinc-700">
          <Button
            onClick={async () => {
              // Open the new tab synchronously (within the user gesture)
              // so Safari/WebKit doesn't block it as a popup.
              const newWindow = window.open("about:blank", "_blank");
              try {
                if (!onGetTelegramInvite) {
                  newWindow?.close();
                  toast.error("رابط التليجرام غير متاح حاليا. حاول مرة اخرى.");
                  return;
                }
                setIsTelegramLoading(true);
                const result = await onGetTelegramInvite(courseId);
                if (!result.ok || !result.inviteLink) {
                  newWindow?.close();
                  toast.error(
                    !result.ok
                      ? result.message
                      : "فشل في الحصول على رابط التليجرام",
                  );
                  return;
                }
                if (result.isUsed) {
                  newWindow?.close();
                  toast.info("تم استخدام رابط التليجرام مسبقا لهذه الدورة");
                  return;
                }

                if (newWindow) {
                  newWindow.location.href = result.inviteLink;
                } else {
                  window.location.href = result.inviteLink;
                }
              } catch (err: unknown) {
                newWindow?.close();
                const msg =
                  err instanceof Error && err.message?.trim()
                    ? err.message
                    : "فشل في الحصول على رابط التليجرام";
                toast.error(msg);
              } finally {
                setIsTelegramLoading(false);
              }
            }}
            disabled={isTelegramLoading}
            className="w-full bg-[#0088cc] hover:bg-[#006da3] text-white text-xs sm:text-sm py-2"
          >
            {isTelegramLoading ? (
              <Loader2 className="w-4 h-4 ml-1 animate-spin" />
            ) : (
              <Send className="w-4 h-4 ml-1" />
            )}
            انضم لقروب التليجرام
          </Button>
        </div>
      )}

      {/* Modules List */}
      {!sidebarCollapsed && (
        <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <div className="p-0.5 sm:p-1 space-y-1 sm:space-y-1.5">
            {modulesWithLocalState.map((module, moduleIndex) => (
              <ModuleCard
                key={module.id}
                module={module}
                moduleIndex={moduleIndex}
                currentLesson={currentLesson}
                currentQuiz={currentQuiz}
                onToggleModule={handleToggleModule}
                onSelectLesson={onSelectLesson}
                onStartQuiz={onStartQuiz}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
