"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { toast } from "react-toastify";
import { Course, EnrolledCourse, Lesson, Module } from "@/types/course";

import {
  getVideoUrl,
  updateLessonProgress,
  getEnrolledCourse,
  getAttachmentUrl,
  getTelegramInvite,
} from "@/server-actions/student";
import { QuizTakingInterface } from "@/components/student/quiz-taking-interface";
import AttachmentViewer from "@/components/teacher/videos/AttachmentViewer";
import QuizViewer from "@/components/teacher/videos/QuizViewer";
import Navbar from "@/components/navbar";
import VideoSidebar from "@/components/teacher/videos/VideoSidebar";
import VideoPlayer from "@/components/teacher/videos/VideoPlayer";
import VideoContent from "@/components/teacher/videos/VideoContent";
import VideoNavigation from "@/components/teacher/videos/VideoNavigation";
import { useHomePageTheme } from "@/contexts/HomePageThemeContext";
import { cn } from "@/lib/utils";

function linkifyText(text: string): React.ReactNode {
  if (!text) return null;
  const urlRegex = /(https?:\/\/\S+|www\.\S+)/g;
  const parts = text.split(urlRegex);
  return parts.map((part, i) => {
    if (i % 2 === 1) {
      const href = part.startsWith("http") ? part : `https://${part}`;
      return (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline dark:text-sky-400"
        >
          {part}
        </a>
      );
    }
    return part;
  });
}

export default function StudentCoursePage() {
  const theme = useHomePageTheme();
  const isDark = theme?.isDark ?? false;
  const pageShell = cn(
    "husni-home-root min-h-screen bg-background text-foreground",
    isDark && "dark"
  );

  const router = useRouter();
  const params = useParams();
  const courseId = params.id as string;

  const [course, setCourse] = useState<Course | null>(null);
  const [modules, setModules] = useState<Module[]>([]);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [currentVideoUrl, setCurrentVideoUrl] = useState<string | null>(null);
  const [currentAttachmentUrl, setCurrentAttachmentUrl] = useState<
    string | null
  >(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [userProgress, setUserProgress] = useState<number | null>(null);
  const [currentQuiz, setCurrentQuiz] = useState<any>(null);
  const [takingQuiz, setTakingQuiz] = useState(false);

  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        setIsLoading(true);

        // Fetch enrolled course data which includes both course and enrollment info
        const enrollmentData = await getEnrolledCourse(courseId);

        if (!enrollmentData) {
          toast.error("الدورة غير موجودة");
          router.push("/student/dashboard");
          return;
        }

        setCourse(enrollmentData.course);
        setModules(enrollmentData.course.modules as Module[]);
        setUserProgress(enrollmentData.progress);

        // Set first lesson if available
        if (
          enrollmentData.course.modules &&
          enrollmentData.course.modules.length > 0 &&
          enrollmentData.course.modules[0].lessons &&
          enrollmentData.course.modules[0].lessons.length > 0
        ) {
          setSelectedLesson(enrollmentData.course.modules[0].lessons[0]);
          setCurrentLesson(enrollmentData.course.modules[0].lessons[0]);
        }
      } catch (error: any) {
        console.error("Error fetching course:", error);
        toast.error(error.message || "حدث خطأ ما");
        router.push("/student/dashboard");
      } finally {
        setIsLoading(false);
      }
    };
    fetchCourseData();
  }, [courseId]);

  useEffect(() => {
    const fetchLessonContent = async () => {
      try {
        if (selectedLesson) {
          if (selectedLesson.type === "VIDEO") {
            // Check if lesson has videoLesson data directly

            // Fallback to API call for video lessons without videoLesson data
            const { videoUrl } = await getVideoUrl(selectedLesson.id);
            setCurrentVideoUrl(videoUrl);

            setCurrentAttachmentUrl(null);
          } else if (selectedLesson.type === "ATTACHMENT") {
            // Handle attachment lessons

            // Fallback to API call for attachment lessons
            const { attachmentUrl } = await getAttachmentUrl(selectedLesson.id);
            setCurrentAttachmentUrl(attachmentUrl);
            setCurrentVideoUrl(null);
          } else if (selectedLesson.type === "QUIZ") {
            // Handle quiz lessons
            setCurrentQuiz(selectedLesson.quiz);
            setCurrentVideoUrl(null);
            setCurrentAttachmentUrl(null);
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

  const toggleModule = (moduleId: string) => {
    // This function is now handled locally in VideoSidebar
    // We keep it for compatibility but it doesn't need to do anything
  };

  const handleProgressMilestone = async (milestone: number) => {
    if (!selectedLesson) return;
    if (selectedLesson.userProgress?.[0]?.isCompleted) return;
    try {
      const response = await updateLessonProgress(selectedLesson.id, milestone);
      // Update the course data with new progress
      if (response) {
        setCourse(response.course);
        setUserProgress(response.progress);
        setModules(response.course.modules as Module[]);
      }
    } catch (error) {
      console.error("Error updating lesson progress:", error);
    }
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

  const handleStartQuiz = (quiz: any) => {
    setCurrentQuiz(quiz);
    setTakingQuiz(true);
  };

  const handleQuizComplete = () => {
    setTakingQuiz(false);
    setCurrentQuiz(null);
    // Refresh quiz data
  };

  if (takingQuiz && currentQuiz) {
    return (
      <div className={pageShell} dir="rtl">
        <QuizTakingInterface
          quiz={currentQuiz}
          onComplete={handleQuizComplete}
          onExit={handleQuizComplete}
        />
      </div>
    );
  }

  if (!course || isLoading)
    return (
      <div
        className={cn(pageShell, "flex min-h-screen items-center justify-center")}
        dir="rtl"
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-zinc-300">جاري تحميل الفيديو...</p>
        </div>
      </div>
    );

  return (
    <div className={pageShell} dir="rtl">
      <Navbar />
      
      {/* Spacing to prevent overlap with fixed navbar */}
      <div className="pt-20"></div>

      <div className="flex flex-col lg:flex-row relative">
        <VideoSidebar
          modules={modules}
          currentLesson={currentLesson}
          currentQuiz={currentQuiz}
          onSelectLesson={selectLesson}
          onStartQuiz={handleStartQuiz}
          onToggleModule={toggleModule}
          courseId={courseId}
          onGetTelegramInvite={getTelegramInvite}
        />

        <div className="flex-1 lg:mr-64">
          <div className="max-w-3xl mx-auto">
            <div
              className="flex-shrink-0 w-full px-8 sm:px-14 lg:px-18 pt-2 pb-0"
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
                    <div className="w-full min-h-[200px] bg-white rounded-xl border border-gray-200 p-6 overflow-y-auto dark:bg-card dark:border-border">
                      <div
                        className="prose prose-slate max-w-none whitespace-pre-wrap text-gray-700 dark:prose-invert dark:text-zinc-200"
                        dir="rtl"
                      >
                        {textContent
                          ? linkifyText(textContent)
                          : "لا يوجد محتوى."}
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center dark:bg-muted">
                  <p className="text-gray-500 dark:text-zinc-400">نوع المحتوى غير مدعوم</p>
                </div>
              )}
            </div>

            <div className="min-h-0 mt-4">
              <VideoContent currentLesson={currentLesson} modules={modules} />
            </div>

            <div className="px-2 sm:px-4 lg:px-6 pb-1 mt-4">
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
    </div>
  );
}
