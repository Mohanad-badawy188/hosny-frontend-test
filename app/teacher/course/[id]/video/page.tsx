"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { getCourse, getVideoUrl } from "@/server-actions/teacher";
import { toast } from "react-toastify";
import { Course, Lesson, Module } from "@/types/course";
import {
  VideoHeader,
  VideoSidebar,
  VideoPlayer,
  VideoContent,
  VideoNavigation,
} from "@/components/teacher/videos";

export default function TeacherVideoPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const courseId = params.id as string;
  const moduleId = searchParams.get("module") || "";
  const lessonId = searchParams.get("lesson") || "";

  const [course, setCourse] = useState<Course | null>(null);
  const [modules, setModules] = useState<Module[]>([]);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [currentVideoUrl, setCurrentVideoUrl] = useState<string | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Discussion state - comments per video

  // Find the current lesson based on videoId
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setIsLoading(true);
        const courseData = await getCourse(courseId);
        setCourse(courseData);
        setModules(courseData?.modules || []);
        // If we have URL parameters, find the lesson after modules are loaded
        if (moduleId && lessonId) {
          const module = courseData?.modules.find((m) => m.id === moduleId);
          const lesson = module?.lessons.find((l) => l.id === lessonId);
          if (lesson) {
            setSelectedLesson(lesson);
            setCurrentLesson(lesson);
          }
        }
      } catch (error) {
        console.error("Error fetching course:", error);
        toast.error("حدث خطأ ما");
        router.push("/teacher/dashboard");
      } finally {
        setIsLoading(false);
      }
    };
    fetchCourse();
  }, [courseId, lessonId]);

  useEffect(() => {
    const fetchVideoUrl = async () => {
      try {
        // setIsLoading(true);
        if (selectedLesson) {
          console.log("Fetching video URL for lesson:", selectedLesson.id);
          const { videoUrl } = await getVideoUrl(selectedLesson.id);
          console.log("Received video URL:", videoUrl);
          setCurrentVideoUrl(videoUrl);
        } else {
          console.log("No selected lesson, clearing video URL");
          setCurrentVideoUrl(null);
        }
      } catch (error) {
        console.error("Error fetching video URL:", error);
        toast.error("حدث خطأ ما");
        setCurrentVideoUrl(null);
      } finally {
        // setIsLoading(false);
      }
    };
    fetchVideoUrl();
  }, [selectedLesson]);

  const selectLesson = (lesson: Lesson) => {
    console.log("Selecting lesson:", lesson.id, lesson.title);
    setCurrentLesson(lesson);
    setSelectedLesson(lesson);
  };

  const toggleModule = (moduleId: string) => {
    // This function is now handled locally in VideoSidebar
    // We keep it for compatibility but it doesn't need to do anything
  };

  const handleProgressMilestone = (milestone: number) => {
    console.log("Progress milestone:", milestone);
    console.log("lessonId", lessonId);
    console.log("currentLesson", currentLesson);
  };

  const getNextLesson = () => {
    const allLessons = modules.flatMap((module) => module.lessons);
    const currentIndex = allLessons.findIndex(
      (lesson) => lesson.id === currentLesson?.id
    );
    return currentIndex < allLessons.length - 1
      ? allLessons[currentIndex + 1]
      : null;
  };

  const getPreviousLesson = () => {
    const allLessons = modules.flatMap((module) => module.lessons);
    const currentIndex = allLessons.findIndex(
      (lesson) => lesson.id === currentLesson?.id
    );
    return currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  };

  const handleNextLesson = () => {
    const next = getNextLesson();
    if (next) selectLesson(next);
  };

  const handlePreviousLesson = () => {
    const prev = getPreviousLesson();
    if (prev) selectLesson(prev);
  };

  if (!course || isLoading)
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center"
        dir="rtl"
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري تحميل الفيديو...</p>
        </div>
      </div>
    );

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50"
      dir="rtl"
    >
      <VideoHeader
        course={course}
        courseId={courseId}
        onBackToCourse={() => router.push(`/teacher/course/${courseId}`)}
        onLogout={() => router.push("/teacher/dashboard")}
      />

      <div className="flex flex-col lg:flex-row h-full min-h-[500px]">
        <VideoSidebar
          modules={modules}
          currentLesson={currentLesson}
          onSelectLesson={selectLesson}
          onToggleModule={toggleModule}
        />

        <div className="flex-1">
          <div
            className="flex-shrink-0 w-full p-2 sm:p-4"
            key={currentVideoUrl}
          >
            <VideoPlayer
              onProgressMilestone={handleProgressMilestone}
              videoUrl={currentVideoUrl || ""}
              isLoading={isLoading}
            />
          </div>

          <div className=" min-h-0">
            <VideoContent currentLesson={currentLesson} />
          </div>

          <div className=" p-2 sm:p-4 lg:p-6 mt-auto">
            <VideoNavigation
              modules={modules}
              currentLesson={currentLesson}
              onNextLesson={handleNextLesson}
              onPreviousLesson={handlePreviousLesson}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
