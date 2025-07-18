"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { getCourse } from "@/server-actions/teacher";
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
  const [isPlaying, setIsPlaying] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  useEffect(() => {
    if (moduleId && lessonId) {
      const module = modules.find((m) => m.id === moduleId);
      const lesson = module?.lessons.find((l) => l.id === lessonId);
      setSelectedLesson(lesson || null);
    }
  }, [moduleId, lessonId, modules]);

  // Discussion state - comments per video
  const [videoComments, setVideoComments] = useState<{
    [videoId: string]: any[];
  }>({
    "1": [
      {
        id: 1,
        author: "أحمد علي",
        content: "شرح ممتاز! هل يمكن توضيح المزيد حول الخوارزميات؟",
        timestamp: "منذ ساعتين",
        avatar: "/placeholder-user.jpg",
        replies: [
          {
            id: 1,
            author: "د. أحمد محمد",
            content:
              "شكراً لك أحمد! سأقوم بإضافة درس مفصل عن الخوارزميات في الأسبوع القادم.",
            timestamp: "منذ ساعة",
            avatar: "/placeholder-user.jpg",
          },
        ],
      },
      {
        id: 2,
        author: "فاطمة محمد",
        content: "درس مفيد جداً، شكراً لك دكتور!",
        timestamp: "منذ 4 ساعات",
        avatar: "/placeholder-user.jpg",
        replies: [],
      },
      {
        id: 3,
        author: "علي حسن",
        content: "هل يمكن إضافة أمثلة عملية أكثر؟",
        timestamp: "منذ 6 ساعات",
        avatar: "/placeholder-user.jpg",
        replies: [],
      },
    ],
    "2": [
      {
        id: 1,
        author: "محمد أحمد",
        content: "هل يمكن شرح أنواع البيانات بشكل أكثر تفصيلاً؟",
        timestamp: "منذ 3 ساعات",
        avatar: "/placeholder-user.jpg",
        replies: [
          {
            id: 1,
            author: "د. أحمد محمد",
            content:
              "بالطبع! سأقوم بإضافة درس مفصل عن أنواع البيانات في الأسبوع القادم.",
            timestamp: "منذ ساعة",
            avatar: "/placeholder-user.jpg",
          },
        ],
      },
      {
        id: 2,
        author: "نورا سعيد",
        content: "الشرح واضح ومفيد جداً",
        timestamp: "منذ 5 ساعات",
        avatar: "/placeholder-user.jpg",
        replies: [],
      },
    ],
    "3": [
      {
        id: 1,
        author: "سارة علي",
        content: "ممتاز! المصفوفات أصبحت واضحة الآن",
        timestamp: "منذ يوم",
        avatar: "/placeholder-user.jpg",
        replies: [],
      },
      {
        id: 2,
        author: "خالد محمد",
        content: "هل يمكن شرح القوائم المرتبطة؟",
        timestamp: "منذ 12 ساعة",
        avatar: "/placeholder-user.jpg",
        replies: [],
      },
    ],
    "4": [
      {
        id: 1,
        author: "ريم أحمد",
        content: "الخوارزميات أصبحت واضحة جداً، شكراً!",
        timestamp: "منذ يومين",
        avatar: "/placeholder-user.jpg",
        replies: [],
      },
    ],
  });

  // Find the current lesson based on videoId
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const courseData = await getCourse(courseId);
        console.log(courseData);
        setCourse(courseData);
        setModules(courseData?.modules || []);
        // const module = courseData?.modules.find((m) => m.id === moduleId);
        // const lesson = module?.lessons.find((l) => l.id === lessonId);
        // setCurrentLesson(lesson || null);
        setCurrentLesson(selectedLesson || null);
      } catch (error) {
        console.error(error);
        toast.error("حدث خطأ ما");
        router.push("/teacher/dashboard");
      }
    };
    fetchCourse();
  }, [courseId]);

  const selectLesson = (lesson: Lesson) => {
    setCurrentLesson(lesson);
    setIsPlaying(false);
    setSelectedLesson(lesson);
  };

  const toggleModule = (moduleId: string) => {
    setModules(
      modules.map((module) =>
        module.id === moduleId
          ? { ...module, isExpanded: !module.isExpanded }
          : module
      )
    );
  };

  const markLessonComplete = () => {
    if (!currentLesson) return;
    setModules(
      modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) =>
          lesson.id === currentLesson.id
            ? { ...lesson, completed: !lesson.completed }
            : lesson
        ),
      }))
    );
    setCurrentLesson({
      ...currentLesson,
      completed: !currentLesson.completed,
    });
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

  const addComment = (comment: string) => {
    if (comment.trim() && currentLesson) {
      const currentComments = videoComments[currentLesson.id] || [];
      const newComment = {
        id: Date.now(),
        author: "د. أحمد محمد",
        content: comment,
        timestamp: "الآن",
        avatar: "/placeholder-user.jpg",
        replies: [],
      };

      setVideoComments({
        ...videoComments,
        [currentLesson.id]: [newComment, ...currentComments],
      });
    }
  };

  const addReply = (commentId: number, reply: string) => {
    if (reply.trim() && currentLesson) {
      const currentComments = videoComments[currentLesson.id] || [];
      const newReply = {
        id: Date.now(),
        author: "د. أحمد محمد",
        content: reply,
        timestamp: "الآن",
        avatar: "/placeholder-user.jpg",
      };

      const updatedComments = currentComments.map((comment) =>
        comment.id === commentId
          ? { ...comment, replies: [...(comment.replies || []), newReply] }
          : comment
      );

      setVideoComments({
        ...videoComments,
        [currentLesson.id]: updatedComments,
      });
    }
  };

  const handleNextLesson = () => {
    const next = getNextLesson();
    if (next) selectLesson(next);
  };

  const handlePreviousLesson = () => {
    const prev = getPreviousLesson();
    if (prev) selectLesson(prev);
  };

  if (!course) return null;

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

      <div className="flex h-[calc(100vh-120px)]">
        <VideoSidebar
          modules={modules}
          currentLesson={currentLesson}
          sidebarCollapsed={sidebarCollapsed}
          videoComments={videoComments}
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          onSelectLesson={selectLesson}
          onToggleModule={toggleModule}
        />

        <div className="flex-1 flex flex-col">
          <VideoPlayer
            currentLesson={currentLesson}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
            onNextLesson={handleNextLesson}
            onPreviousLesson={handlePreviousLesson}
          />

          <VideoContent
            currentLesson={currentLesson}
            videoComments={videoComments}
            onMarkComplete={markLessonComplete}
            onAddComment={addComment}
            onAddReply={addReply}
          />

          <div className="p-6">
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
