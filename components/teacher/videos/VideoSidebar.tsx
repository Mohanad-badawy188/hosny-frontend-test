"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  CheckCircle,
  Circle,
  Play,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Module, Lesson } from "@/types/course";

interface VideoSidebarProps {
  modules: Module[];
  currentLesson: Lesson | null;
  sidebarCollapsed: boolean;
  videoComments: { [videoId: string]: any[] };
  onToggleSidebar: () => void;
  onSelectLesson: (lesson: Lesson) => void;
  onToggleModule: (moduleId: string) => void;
}

export default function VideoSidebar({
  modules,
  currentLesson,
  sidebarCollapsed,
  videoComments,
  onToggleSidebar,
  onSelectLesson,
  onToggleModule,
}: VideoSidebarProps) {
  return (
    <div
      className={`${
        sidebarCollapsed ? "w-16" : "w-80"
      } bg-white border-l border-slate-300 transition-all duration-300 flex flex-col shadow-lg`}
    >
      {/* Sidebar Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {!sidebarCollapsed && (
            <div>
              <h3 className="font-bold text-gray-900">محتوى الدورة</h3>
              <p className="text-sm text-gray-600">
                {/* {completedLessons} من {totalLessons} دروس */}
              </p>
            </div>
          )}
          <Button
            onClick={onToggleSidebar}
            variant="ghost"
            size="sm"
            className="hover:bg-gray-100"
          >
            {sidebarCollapsed ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Modules List */}
      {!sidebarCollapsed && (
        <div className="flex-1 overflow-y-auto">
          <div className="p-2 space-y-2">
            {modules.map((module, moduleIndex) => (
              <div
                key={module.id}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                {/* Module Header */}
                <button
                  onClick={() => onToggleModule(module.id)}
                  className="w-full p-4 text-right hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                        {moduleIndex + 1}
                      </div>
                      <div className="text-right">
                        <h4 className="font-semibold text-gray-900 text-sm line-clamp-1">
                          {module.title}
                        </h4>
                        <p className="text-xs text-gray-600">
                          {/* {module.lessons.filter((l) => l.completed)?.length}{" "}
                          من {module.lessons.length} دروس */}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      {module.isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-[#c44c6b]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#c44c6b]" />
                      )}
                    </div>
                  </div>
                </button>

                {/* Lessons List */}
                {module.isExpanded && (
                  <div className="border-t border-gray-200 bg-gray-50">
                    {module.lessons.map((lesson, lessonIndex) => (
                      <button
                        key={lesson.id}
                        onClick={() => onSelectLesson(lesson)}
                        className={`w-full p-3 text-right hover:bg-white transition-colors border-b border-gray-200 last:border-b-0 ${
                          currentLesson?.id === lesson.id
                            ? "bg-white shadow-sm"
                            : ""
                        }`}
                      >
                        <div className="flex items-center space-x-3 space-x-reverse">
                          <div className="flex-shrink-0">
                            {lesson.completed ? (
                              <CheckCircle className="w-5 h-5 text-[#c44c6b]" />
                            ) : currentLesson?.id === lesson.id ? (
                              <Play className="w-5 h-5 text-[#c44c6b]" />
                            ) : (
                              <Circle className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                          <div className="flex-1 text-right">
                            <h5
                              className={`text-sm font-medium line-clamp-1 ${
                                currentLesson?.id === lesson.id
                                  ? "text-[#c44c6b]"
                                  : "text-gray-700"
                              }`}
                            >
                              {lesson.title}
                            </h5>
                            <div className="flex items-center justify-between mt-1">
                              <div className="flex items-center space-x-1 space-x-reverse text-xs text-gray-500">
                                <Video className="w-3 h-3" />
                                <span>{lesson.duration}</span>
                              </div>
                              <div className="w-8 h-6 bg-gray-200 rounded overflow-hidden">
                                <img
                                  src="/placeholder.svg"
                                  alt=""
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </div>
                            {/* Comment counter */}
                            {(videoComments[lesson.id] || []).length > 0 && (
                              <div className="flex items-center justify-end mt-1">
                                <div className="bg-red-500 text-white text-xs px-1 rounded-full min-w-[16px] h-4 flex items-center justify-center">
                                  {(videoComments[lesson.id] || []).length}
                                </div>
                                <span className="text-xs text-gray-500 mr-1">
                                  تعليق
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
