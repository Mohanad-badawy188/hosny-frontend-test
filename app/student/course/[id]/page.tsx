"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { Course, EnrolledCourse, Lesson, Module } from "@/types/course";
import {
  VideoHeader,
  VideoSidebar,
  VideoPlayer,
  VideoContent,
  VideoNavigation,
} from "@/components/teacher/videos";
import {
  getEnrolledCourse,
  getVideoUrl,
  updateLessonProgress,
} from "@/server-actions/student";
import { logout } from "@/server-actions/auth";
import { QuizTakingInterface } from "@/components/student/quiz-taking-interface";

export default function StudentCoursePage() {
  const router = useRouter();
  const params = useParams();
  const courseId = params.id as string;

  const [course, setCourse] = useState<EnrolledCourse | null>(null);
  const [modules, setModules] = useState<Module[]>([]);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [currentVideoUrl, setCurrentVideoUrl] = useState<string | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [userProgress, setUserProgress] = useState<number | null>(null);
  const [currentQuiz, setCurrentQuiz] = useState<any>(null);
  const [takingQuiz, setTakingQuiz] = useState(false);

  // Mock quiz data - replace with actual API calls
  const mockQuizzes = [
    {
      id: "quiz-1",
      title: "اختبار المتغيرات وأنواع البيانات",
      description: "اختبر فهمك للمتغيرات وأنواع البيانات في JavaScript",
      courseTitle: "أساسيات JavaScript",
      timeLimit: 30,
      maxAttempts: 2,
      passingScore: 70,
      totalQuestions: 4,
      totalPoints: 8,
      isPublished: true,
      order: 1.5, // After first lesson
      attempts: [
        {
          id: "a1",
          attemptNumber: 1,
          score: 6,
          maxScore: 8,
          percentage: 75,
          isPassed: true,
          status: "completed",
          startedAt: "2024-01-15T10:00:00Z",
          completedAt: "2024-01-15T10:25:00Z",
          timeSpent: 1500,
        },
      ],
    },
    {
      id: "quiz-2",
      title: "اختبار الدوال والنطاق",
      description: "اختبر معرفتك بدوال JavaScript والنطاق",
      courseTitle: "أساسيات JavaScript",
      timeLimit: 45,
      maxAttempts: 1,
      passingScore: 75,
      totalQuestions: 2,
      totalPoints: 7,
      isPublished: true,
      order: 3.5, // After third lesson
      attempts: [],
    },
  ];

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        console.log(courseId);
        setIsLoading(true);
        const courseData = await getEnrolledCourse(courseId);
        console.log(courseData);
        if (!courseData) {
          toast.error("الدورة غير موجودة");
          router.push("/student/dashboard");
          return;
        }
        setCourse(courseData);
        setModules(courseData.course.modules as Module[]);
        setSelectedLesson(courseData.course.modules[0].lessons[0]);
        setCurrentLesson(courseData.course.modules[0].lessons[0]);

        setUserProgress(courseData.progress);
      } catch (error: any) {
        console.error("Error fetching course:", error);
        toast.error(error.message || "حدث خطأ ما");
        router.push("/student/dashboard");
      } finally {
        setIsLoading(false);
      }
    };
    fetchCourse();
  }, [courseId]);

  useEffect(() => {
    const fetchVideoUrl = async () => {
      try {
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

  const handleProgressMilestone = async (milestone: number) => {
    console.log("Progress milestone:", milestone);
    if (!selectedLesson) return;
    if (selectedLesson.userProgress[0]?.isCompleted) return;
    try {
      const response = await updateLessonProgress(selectedLesson.id, milestone);
      setCourse(response);
      setModules(response.course.modules as Module[]);
      console.log("response", response);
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
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50" dir="rtl">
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
        enrolledCourse={course}
        courseId={courseId}
        onBackToCourse={() => router.push(`/student/dashboard`)}
        onLogout={() => logout()}
      />

      <div className="flex flex-col lg:flex-row h-full min-h-[500px]">
        <VideoSidebar
          modules={modules.map(module => ({
            ...module,
            quizzes: mockQuizzes.filter(quiz => 
              quiz.order && 
              quiz.order >= module.order && 
              quiz.order < (module.order + 1)
            )
          }))}
          currentLesson={currentLesson}
          currentQuiz={currentQuiz}
          onSelectLesson={selectLesson}
          onStartQuiz={handleStartQuiz}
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
