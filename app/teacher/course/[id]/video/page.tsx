"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import {
  getCourse,
  getVideoUrl,
  getAttachmentUrl,
} from "@/server-actions/teacher";
import { toast } from "react-toastify";
import { Course, Lesson, Module } from "@/types/course";

import AttachmentViewer from "@/components/teacher/videos/AttachmentViewer";
import QuizViewer from "@/components/teacher/videos/QuizViewer";
import VideoHeader from "@/components/teacher/videos/VideoHeader";
import VideoSidebar from "@/components/teacher/videos/VideoSidebar";
import VideoPlayer from "@/components/teacher/videos/VideoPlayer";
import VideoContent from "@/components/teacher/videos/VideoContent";
import VideoNavigation from "@/components/teacher/videos/VideoNavigation";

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
  const [currentAttachmentUrl, setCurrentAttachmentUrl] = useState<
    string | null
  >(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState<any>(null);

  // Discussion state - comments per video

  // Find the current lesson based on videoId
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setIsLoading(true);
        const courseData = await getCourse(courseId);
        console.dir(courseData);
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
  }, [courseId, moduleId, lessonId]);

  useEffect(() => {
    const fetchLessonContent = async () => {
      try {
        if (selectedLesson) {
          if (selectedLesson.type === "VIDEO") {
            // Check if lesson has videoLesson data directly
            if (selectedLesson.videoLesson?.videoUrl) {
              setCurrentVideoUrl(selectedLesson.videoLesson.videoUrl);

              // Fallback to API call for video lessons without videoLesson data
              const { videoUrl } = await getVideoUrl(selectedLesson.id);
              console.log("videoUrl", videoUrl);
              setCurrentVideoUrl(videoUrl);
            }
            setCurrentAttachmentUrl(null);
          } else if (selectedLesson.type === "ATTACHMENT") {
            // Handle attachment lessons
            if (selectedLesson.attachmentUrl) {
              setCurrentAttachmentUrl(selectedLesson.attachmentUrl);
            } else {
              // Fallback to API call for attachment lessons
              const { attachmentUrl } = await getAttachmentUrl(
                selectedLesson.id
              );
              setCurrentAttachmentUrl(attachmentUrl);
            }
            setCurrentVideoUrl(null);
          } else {
            setCurrentVideoUrl(null);
            setCurrentAttachmentUrl(null);
          }
        } else {
          setCurrentVideoUrl(null);
          setCurrentAttachmentUrl(null);
        }
      } catch (error) {
        console.error("Error fetching lesson content:", error);
        toast.error("حدث خطأ ما");
        setCurrentVideoUrl(null);
        setCurrentAttachmentUrl(null);
      }
    };
    fetchLessonContent();
  }, [selectedLesson]);

  const selectLesson = (lesson: Lesson) => {
    setCurrentLesson(lesson);
    setSelectedLesson(lesson);
    setCurrentQuiz(null); // Reset quiz when selecting a lesson
  };

  const handleStartQuiz = (quiz: any) => {
    setCurrentQuiz(quiz);
    // You can add navigation logic here if needed
  };

  const toggleModule = (moduleId: string) => {
    // This function is now handled locally in VideoSidebar
    // We keep it for compatibility but it doesn't need to do anything
  };

  const handleProgressMilestone = (milestone: number) => {
    console.log("Progress milestone:", milestone);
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
        className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center dark:bg-none dark:bg-background dark:text-foreground"
        dir="rtl"
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري تحميل الفيديو...</p>
        </div>
      </div>
    );

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:bg-none dark:bg-background dark:text-foreground"
      dir="rtl"
    >
      <VideoHeader
        course={course}
        courseId={courseId}
        onBackToCourse={() => router.push(`/teacher/course/${courseId}`)}
        onLogout={() => router.push("/teacher/dashboard")}
      />

      <div className="flex flex-col lg:flex-row">
        <VideoSidebar
          modules={modules}
          currentLesson={currentLesson}
          currentQuiz={currentQuiz}
          onSelectLesson={selectLesson}
          onStartQuiz={handleStartQuiz}
          onToggleModule={toggleModule}
        />

        {/* Reserve space for fixed sidebar (RTL: sidebar on right) so content is not covered */}
        <div className="flex-1 min-w-0 lg:mr-64 mt-2 lg:mt-0">
          <div
            className="flex-shrink-0 w-full px-2 sm:px-4 lg:px-6 pt-1 pb-0"
            key={`lesson-${currentLesson?.id ?? "none"}`}
          >
            {currentLesson?.type === "VIDEO" ? (
              <VideoPlayer
                onProgressMilestone={handleProgressMilestone}
                videoUrl={currentVideoUrl || ""}
                isLoading={isLoading}
              />
            ) : currentLesson?.type === "ATTACHMENT" ? (
              <AttachmentViewer
                lesson={currentLesson}
                attachmentUrl={currentAttachmentUrl}
              />
            ) : currentLesson?.type === "QUIZ" ? (
              <QuizViewer lesson={currentLesson} />
            ) : currentLesson?.type === "TEXT" ? (
              (() => {
                // Use lesson from modules so we always have textLesson from API
                const lessonFromModules = currentLesson?.id
                  ? modules
                      .flatMap((m) => m.lessons || [])
                      .find((l) => l.id === currentLesson.id)
                  : null;
                const textContent =
                  lessonFromModules?.textLesson?.content ??
                  currentLesson?.textLesson?.content ??
                  "";
                return (
                  <div className="w-full min-h-[200px] bg-white rounded-xl border border-gray-200 p-6 overflow-y-auto dark:border-border dark:bg-card">
                    <div
                      className="prose prose-slate max-w-none whitespace-pre-wrap text-gray-700 dark:prose-invert dark:text-zinc-200"
                      dir="rtl"
                    >
                      {textContent || "لا يوجد محتوى."}
                    </div>
                  </div>
                );
              })()
            ) : (
              <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center dark:bg-zinc-900">
                <p className="text-gray-500 dark:text-zinc-400">نوع المحتوى غير مدعوم</p>
              </div>
            )}
          </div>

          <div className="min-h-0">
            <VideoContent currentLesson={currentLesson} />
          </div>

          <div className="px-2 sm:px-4 lg:px-6 pb-0">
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
