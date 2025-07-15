"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter, useParams } from "next/navigation"
import {
  ArrowRight,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Maximize,
  Settings,
  BookOpen,
  CheckCircle,
  Circle,
  Clock,
  Download,
  Bookmark,
  MessageSquare,
  Share2,
  ChevronDown,
  ChevronUp,
  FileText,
  Video,
  MoreVertical,
  LogOut,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from "next/image"

interface Lesson {
  id: number
  title: string
  description: string
  duration: string
  type: "video" | "text" | "quiz"
  completed: boolean
  videoUrl?: string
  thumbnail: string
  videoNumber: number
  date: string
}

interface Module {
  id: number
  title: string
  description: string
  lessons: Lesson[]
  isExpanded: boolean
  completed: boolean
  progress: number
}

export default function TeacherVideoPage() {
  const router = useRouter()
  const params = useParams()
  const courseId = params.id
  const videoId = parseInt(params.videoId as string)
  const videoRef = useRef<HTMLVideoElement>(null)

  const [course] = useState({
    id: 1,
    title: "تطوير الحاسبات المتقدم",
    subtitle: "دورة شاملة في تطوير الحاسبات والبرمجة المتقدمة",
    instructor: "د. أحمد محمد",
    rating: 4.8,
    students: 1247,
    duration: "8 ساعات",
    progress: 35,
    certificate: true,
    image: "/placeholder.svg?height=400&width=800",
  })

  const [modules, setModules] = useState<Module[]>([
    {
      id: 1,
      title: "المستوى الأول: أساسيات البرمجة",
      description: "تعلم الأساسيات والمفاهيم الأولية للبرمجة",
      isExpanded: true,
      completed: true,
      progress: 100,
      lessons: [
        {
          id: 1,
          title: "مقدمة في البرمجة",
          description: "نظرة عامة على عالم البرمجة وأهميتها في العصر الحديث",
          duration: "15:30",
          type: "video",
          completed: true,
          thumbnail: "/placeholder.svg?height=200&width=300&text=مقدمة+في+البرمجة",
          videoUrl: "/placeholder-video.mp4",
          videoNumber: 1,
          date: "2024-01-10",
        },
        {
          id: 2,
          title: "أنواع البيانات والمتغيرات",
          description: "تعلم كيفية التعامل مع أنواع البيانات المختلفة وإنشاء المتغيرات",
          duration: "22:15",
          type: "video",
          completed: true,
          thumbnail: "/placeholder.svg?height=200&width=300&text=أنواع+البيانات",
          videoUrl: "/placeholder-video.mp4",
          videoNumber: 2,
          date: "2024-01-12",
        },
      ],
    },
    {
      id: 2,
      title: "المستوى الثاني: هياكل البيانات",
      description: "استكشاف هياكل البيانات الأساسية والمتقدمة",
      isExpanded: true,
      completed: false,
      progress: 50,
      lessons: [
        {
          id: 3,
          title: "المصفوفات والقوائم",
          description: "فهم وتطبيق المصفوفات والقوائم في البرمجة",
          duration: "18:45",
          type: "video",
          completed: false,
          thumbnail: "/placeholder.svg?height=200&width=300&text=المصفوفات",
          videoUrl: "/placeholder-video.mp4",
          videoNumber: 1,
          date: "2024-01-15",
        },
        {
          id: 4,
          title: "الخوارزميات الأساسية",
          description: "تعلم الخوارزميات الأساسية وتطبيقها",
          duration: "25:10",
          type: "video",
          completed: false,
          thumbnail: "/placeholder.svg?height=200&width=300&text=الخوارزميات",
          videoUrl: "/placeholder-video.mp4",
          videoNumber: 2,
          date: "2024-01-18",
        },
      ],
    },
  ])

  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [showNotes, setShowNotes] = useState(false)
  const [notes, setNotes] = useState("")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  
  // Discussion state - comments per video
  const [videoComments, setVideoComments] = useState<{[videoId: number]: any[]}>({
    1: [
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
            content: "شكراً لك أحمد! سأقوم بإضافة درس مفصل عن الخوارزميات في الأسبوع القادم.",
            timestamp: "منذ ساعة",
            avatar: "/placeholder-user.jpg"
          }
        ]
      },
      {
        id: 2,
        author: "فاطمة محمد",
        content: "درس مفيد جداً، شكراً لك دكتور!",
        timestamp: "منذ 4 ساعات",
        avatar: "/placeholder-user.jpg",
        replies: []
      },
      {
        id: 3,
        author: "علي حسن",
        content: "هل يمكن إضافة أمثلة عملية أكثر؟",
        timestamp: "منذ 6 ساعات",
        avatar: "/placeholder-user.jpg",
        replies: []
      }
    ],
    2: [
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
            content: "بالطبع! سأقوم بإضافة درس مفصل عن أنواع البيانات في الأسبوع القادم.",
            timestamp: "منذ ساعة",
            avatar: "/placeholder-user.jpg"
          }
        ]
      },
      {
        id: 2,
        author: "نورا سعيد",
        content: "الشرح واضح ومفيد جداً",
        timestamp: "منذ 5 ساعات",
        avatar: "/placeholder-user.jpg",
        replies: []
      }
    ],
    3: [
      {
        id: 1,
        author: "سارة علي",
        content: "ممتاز! المصفوفات أصبحت واضحة الآن",
        timestamp: "منذ يوم",
        avatar: "/placeholder-user.jpg",
        replies: []
      },
      {
        id: 2,
        author: "خالد محمد",
        content: "هل يمكن شرح القوائم المرتبطة؟",
        timestamp: "منذ 12 ساعة",
        avatar: "/placeholder-user.jpg",
        replies: []
      }
    ],
    4: [
      {
        id: 1,
        author: "ريم أحمد",
        content: "الخوارزميات أصبحت واضحة جداً، شكراً!",
        timestamp: "منذ يومين",
        avatar: "/placeholder-user.jpg",
        replies: []
      }
    ]
  })
  const [newComment, setNewComment] = useState("")
  const [replyText, setReplyText] = useState("")
  const [replyingTo, setReplyingTo] = useState<number | null>(null)

  // Find the current lesson based on videoId
  useEffect(() => {
    const allLessons = modules.flatMap(module => module.lessons)
    const foundLesson = allLessons.find(lesson => lesson.id === videoId)
    if (foundLesson) {
      setCurrentLesson(foundLesson)
    } else {
      // Handle lesson not found
      router.push(`/teacher/course/${courseId}`)
    }
  }, [videoId, modules, router, courseId])

  const toggleModule = (moduleId: number) => {
    setModules(
      modules.map((module) => (module.id === moduleId ? { ...module, isExpanded: !module.isExpanded } : module)),
    )
  }

  const selectLesson = (lesson: Lesson) => {
    setCurrentLesson(lesson)
    setIsPlaying(false)
    router.push(`/teacher/course/${courseId}/video/${lesson.id}`)
  }

  const markLessonComplete = (lessonId: number) => {
    setModules(
      modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) => (lesson.id === lessonId ? { ...lesson, completed: true } : lesson)),
      })),
    )
  }

  const getNextLesson = () => {
    const allLessons = modules.flatMap((module) => module.lessons)
    const currentIndex = allLessons.findIndex((lesson) => lesson.id === currentLesson?.id)
    return currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null
  }

  const getPreviousLesson = () => {
    const allLessons = modules.flatMap((module) => module.lessons)
    const currentIndex = allLessons.findIndex((lesson) => lesson.id === currentLesson?.id)
    return currentIndex > 0 ? allLessons[currentIndex - 1] : null
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const addComment = () => {
    if (newComment.trim() && currentLesson) {
      const currentComments = videoComments[currentLesson.id] || []
      const comment = {
        id: Date.now(),
        author: "د. أحمد محمد",
        content: newComment,
        timestamp: "الآن",
        avatar: "/placeholder-user.jpg",
        replies: []
      }
      
      setVideoComments({
        ...videoComments,
        [currentLesson.id]: [comment, ...currentComments]
      })
      setNewComment("")
    }
  }

  const addReply = (commentId: number) => {
    if (replyText.trim() && currentLesson) {
      const currentComments = videoComments[currentLesson.id] || []
      const reply = {
        id: Date.now(),
        author: "د. أحمد محمد",
        content: replyText,
        timestamp: "الآن",
        avatar: "/placeholder-user.jpg"
      }
      
      const updatedComments = currentComments.map(comment => 
        comment.id === commentId 
          ? { ...comment, replies: [...comment.replies, reply] }
          : comment
      )
      
      setVideoComments({
        ...videoComments,
        [currentLesson.id]: updatedComments
      })
      setReplyText("")
      setReplyingTo(null)
    }
  }

  const totalLessons = modules.reduce((total, module) => total + module.lessons.length, 0)
  const completedLessons = modules.reduce(
    (total, module) => total + module.lessons.filter((lesson) => lesson.completed).length,
    0,
  )

  if (!currentLesson) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري تحميل الدرس...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50" dir="rtl">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden">
                <img 
                  src="/logoo.png" 
                  alt="Logo" 
                  className="w-full h-full object-cover scale-150"
                />
              </div>
              <div className="mr-4">
                <h1 className="text-2xl font-bold text-gray-900">
                  {course.title}
                </h1>
                <p className="text-sm text-gray-600">بواسطة {course.instructor}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-center mr-4">
                <div className="text-sm font-medium text-gray-900">{course.progress}%</div>
                <div className="text-xs text-gray-600">مكتمل</div>
              </div>
              <Progress value={course.progress} className="w-24" indicatorClassName="bg-gradient-to-r from-[#c44c6b] to-[#ad445f]" rtl={true} />
              <Button
                variant="outline"
                className="text-gray-600 border-gray-600 hover:bg-gray-50"
                onClick={() => router.push(`/teacher/course/${courseId}`)}
              >
                <ArrowRight className="w-4 h-4 mr-2" />
                العودة للدورة
              </Button>
              <Button
                variant="outline"
                className="text-red-600 border-red-600 hover:bg-red-50"
                onClick={() => router.push("/teacher/dashboard")}
              >
                <LogOut className="w-4 h-4 mr-2" />
                تسجيل الخروج
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-120px)]">
        {/* Sidebar */}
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
                    {completedLessons} من {totalLessons} دروس
                  </p>
                </div>
              )}
              <Button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                variant="ghost"
                size="sm"
                className="hover:bg-gray-100"
              >
                {sidebarCollapsed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          {/* Modules List */}
          {!sidebarCollapsed && (
            <div className="flex-1 overflow-y-auto">
              <div className="p-2 space-y-2">
                {modules.map((module, moduleIndex) => (
                  <div key={module.id} className="border border-gray-200 rounded-lg overflow-hidden">
                    {/* Module Header */}
                    <button
                      onClick={() => toggleModule(module.id)}
                      className="w-full p-4 text-right hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3 space-x-reverse">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                              module.completed ? "bg-[#c44c6b]/10 text-[#c44c6b]" : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {moduleIndex + 1}
                          </div>
                          <div className="text-right">
                            <h4 className="font-semibold text-gray-900 text-sm line-clamp-1">{module.title}</h4>
                            <p className="text-xs text-gray-600">
                              {module.lessons.filter((l) => l.completed).length} من {module.lessons.length} دروس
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
                            onClick={() => selectLesson(lesson)}
                            className={`w-full p-3 text-right hover:bg-white transition-colors border-b border-gray-200 last:border-b-0 ${
                              currentLesson.id === lesson.id ? "bg-white shadow-sm" : ""
                            }`}
                          >
                            <div className="flex items-center space-x-3 space-x-reverse">
                              <div className="flex-shrink-0">
                                {lesson.completed ? (
                                  <CheckCircle className="w-5 h-5 text-[#c44c6b]" />
                                ) : currentLesson.id === lesson.id ? (
                                  <Play className="w-5 h-5 text-[#c44c6b]" />
                                ) : (
                                  <Circle className="w-5 h-5 text-gray-400" />
                                )}
                              </div>
                              <div className="flex-1 text-right">
                                <h5
                                  className={`text-sm font-medium line-clamp-1 ${
                                    currentLesson.id === lesson.id ? "text-[#c44c6b]" : "text-gray-700"
                                  }`}
                                >
                                  {lesson.title}
                                </h5>
                                <div className="flex items-center justify-between mt-1">
                                  <div className="flex items-center space-x-1 space-x-reverse text-xs text-gray-500">
                                    <Video className="w-3 h-3" />
                                    <span>{lesson.duration}</span>
                                  </div>
                                  {lesson.type === "video" && (
                                    <div className="w-8 h-6 bg-gray-200 rounded overflow-hidden">
                                      <img
                                        src={lesson.thumbnail || "/placeholder.svg"}
                                        alt=""
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                  )}
                                </div>
                                {/* Comment counter */}
                                {(videoComments[lesson.id] || []).length > 0 && (
                                  <div className="flex items-center justify-end mt-1">
                                    <div className="bg-red-500 text-white text-xs px-1 rounded-full min-w-[16px] h-4 flex items-center justify-center">
                                      {(videoComments[lesson.id] || []).length}
                                    </div>
                                    <span className="text-xs text-gray-500 mr-1">تعليق</span>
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

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Video Player */}
          <div className="bg-black relative">
            <div className="aspect-video relative">
              {currentLesson.type === "video" ? (
                <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                  <img
                    src={currentLesson.thumbnail || "/placeholder.svg"}
                    alt={currentLesson.title}
                    className="w-full h-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button
                      onClick={() => setIsPlaying(!isPlaying)}
                      size="lg"
                      className="w-20 h-20 rounded-full bg-white/90 hover:bg-white text-gray-900"
                    >
                      {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 mr-1" />}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <FileText className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{currentLesson.title}</h3>
                    <p className="text-gray-600">{currentLesson.description}</p>
                  </div>
                </div>
              )}

              {/* Video Controls */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                    <Maximize className="w-4 h-4" />
                  </Button>

                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                    <Settings className="w-4 h-4" />
                  </Button>

                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                    <Volume2 className="w-4 h-4" />
                  </Button>

                  <span className="text-white text-sm">5:30 / {currentLesson.duration}</span>

                  <div className="flex-1">
                    <Progress value={30} className="h-1" />
                  </div>

                  <Button
                    onClick={() => {
                      const next = getNextLesson()
                      if (next) selectLesson(next)
                    }}
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20"
                    disabled={!getNextLesson()}
                  >
                    <SkipForward className="w-4 h-4" />
                  </Button>

                  <Button
                    onClick={() => setIsPlaying(!isPlaying)}
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </Button>

                  <Button
                    onClick={() => {
                      const prev = getPreviousLesson()
                      if (prev) selectLesson(prev)
                    }}
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20"
                    disabled={!getPreviousLesson()}
                  >
                    <SkipBack className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 bg-white shadow-lg">
            <div className="p-6">
              {/* Lesson Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Button
                    onClick={() => markLessonComplete(currentLesson.id)}
                    variant={currentLesson.completed ? "default" : "outline"}
                    size="sm"
                    className={
                      currentLesson.completed ? "bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white" : "border-gray-300"
                    }
                  >
                    {currentLesson.completed ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-1" />
                        مكتمل
                      </>
                    ) : (
                      <>
                        <Circle className="w-4 h-4 mr-1" />
                        تم الإنهاء
                      </>
                    )}
                  </Button>
                  <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
                    <Bookmark className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex-1 text-right">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentLesson.title}</h2>
                  <p className="text-gray-600 mb-4">{currentLesson.description}</p>
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{currentLesson.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
                      <Video className="w-4 h-4" />
                      <span>فيديو عالي الجودة</span>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
                      <MessageSquare className="w-4 h-4" />
                      <span>{(videoComments[currentLesson.id] || []).length} تعليق</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="flex flex-row-reverse w-full bg-gray-100">
                  <TabsTrigger value="overview" className="flex-1 data-[state=active]:bg-white data-[state=active]:text-[#c44c6b]">
                    نظرة عامة
                  </TabsTrigger>
                  <TabsTrigger value="notes" className="flex-1 data-[state=active]:bg-white data-[state=active]:text-[#c44c6b]">
                    ملاحظاتي
                  </TabsTrigger>
                  <TabsTrigger value="resources" className="flex-1 data-[state=active]:bg-white data-[state=active]:text-[#c44c6b]">
                    المواد
                  </TabsTrigger>
                  <TabsTrigger value="discussion" className="flex-1 data-[state=active]:bg-white data-[state=active]:text-[#c44c6b]">
                    النقاش
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-6">
                  <div className="space-y-6">
                    <Card className="border-gray-200 shadow-lg">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 text-right">ما ستتعلمه في هذا الدرس</h3>
                        <ul className="space-y-2 text-gray-700 text-right">
                          <li className="flex items-start space-x-2 space-x-reverse flex-row-reverse">
                            <CheckCircle className="w-5 h-5 text-[#c44c6b] mt-0.5 flex-shrink-0" />
                            <span>فهم المفاهيم الأساسية للبرمجة</span>
                          </li>
                          <li className="flex items-start space-x-2 space-x-reverse flex-row-reverse">
                            <CheckCircle className="w-5 h-5 text-[#c44c6b] mt-0.5 flex-shrink-0" />
                            <span>تطبيق أفضل الممارسات في الكود</span>
                          </li>
                          <li className="flex items-start space-x-2 space-x-reverse flex-row-reverse">
                            <CheckCircle className="w-5 h-5 text-[#c44c6b] mt-0.5 flex-shrink-0" />
                            <span>حل المشاكل البرمجية بكفاءة</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="notes" className="mt-6">
                  <Card className="border-gray-200 shadow-lg">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 text-right">ملاحظاتي</h3>
                      <Textarea
                        placeholder="اكتب ملاحظاتك هنا..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={8}
                        className="border-gray-300 text-right"
                      />
                      <div className="flex justify-end mt-4">
                        <Button className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white">حفظ الملاحظات</Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="resources" className="mt-6">
                  <div className="space-y-4">
                    <Card className="border-gray-200 shadow-lg">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
                            <Download className="w-4 h-4 mr-1" />
                            تحميل
                          </Button>
                          <div className="flex items-center space-x-3 space-x-reverse">
                            <FileText className="w-8 h-8 text-gray-600" />
                            <div className="text-right">
                              <h4 className="font-semibold text-gray-900">ملف الكود المصدري</h4>
                              <p className="text-sm text-gray-600">أمثلة الكود المستخدمة في الدرس</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-gray-200 shadow-lg">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
                            <Download className="w-4 h-4 mr-1" />
                            تحميل
                          </Button>
                          <div className="flex items-center space-x-3 space-x-reverse">
                            <BookOpen className="w-8 h-8 text-gray-600" />
                            <div className="text-right">
                              <h4 className="font-semibold text-gray-900">مرجع سريع</h4>
                              <p className="text-sm text-gray-600">ملخص المفاهيم الأساسية</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="discussion" className="mt-6">
                  <Card className="border-gray-200 shadow-lg">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 text-right">مناقشة الدرس</h3>
                      
                      {/* Add new comment */}
                      <div className="mb-6">
                        <Textarea 
                          placeholder="اكتب تعليقك أو سؤالك..." 
                          rows={3} 
                          className="border-gray-300 text-right"
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                        />
                        <div className="flex justify-end mt-3">
                          <Button 
                            onClick={addComment}
                            className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
                          >
                            <MessageSquare className="w-4 h-4 mr-1" />
                            إرسال التعليق
                          </Button>
                        </div>
                      </div>

                      {/* Comments list */}
                      <div className="space-y-4">
                        {(videoComments[currentLesson.id] || []).length === 0 ? (
                          <div className="text-center py-8 text-gray-500">
                            <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                            <p>لا توجد تعليقات بعد</p>
                            <p className="text-sm">كن أول من يعلق على هذا الدرس</p>
                          </div>
                        ) : (
                          (videoComments[currentLesson.id] || []).map((comment) => (
                            <div key={comment.id} className="space-y-3">
                              {/* Main comment */}
                              <div className="p-4 bg-gray-50 rounded-lg">
                                <div className="flex items-start space-x-3 space-x-reverse">
                                  <div className="w-8 h-8 bg-gray-300 rounded-full flex-shrink-0"></div>
                                  <div className="flex-1 text-right">
                                    <div className="flex items-center space-x-2 space-x-reverse mb-1">
                                      <span className="text-sm text-gray-600">{comment.timestamp}</span>
                                      <span className="font-semibold text-gray-900">{comment.author}</span>
                                    </div>
                                    <p className="text-gray-700">{comment.content}</p>
                                    <div className="flex justify-end mt-2">
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                                        className="text-[#c44c6b] hover:text-[#ad445f]"
                                      >
                                        رد
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Reply input */}
                              {replyingTo === comment.id && (
                                <div className="mr-8 p-3 bg-white border border-gray-200 rounded-lg">
                                  <Textarea
                                    placeholder="اكتب ردك..."
                                    rows={2}
                                    className="border-gray-300 text-right mb-2"
                                    value={replyText}
                                    onChange={(e) => setReplyText(e.target.value)}
                                  />
                                  <div className="flex justify-end space-x-2 space-x-reverse">
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => {
                                        setReplyingTo(null)
                                        setReplyText("")
                                      }}
                                      className="border-gray-300"
                                    >
                                      إلغاء
                                    </Button>
                                    <Button
                                      size="sm"
                                      onClick={() => addReply(comment.id)}
                                      className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
                                    >
                                      إرسال الرد
                                    </Button>
                                  </div>
                                </div>
                              )}

                              {/* Replies */}
                              {comment.replies.map((reply) => (
                                <div key={reply.id} className="mr-8 p-3 bg-white border border-gray-200 rounded-lg">
                                  <div className="flex items-start space-x-3 space-x-reverse">
                                    <div className="w-6 h-6 bg-gray-300 rounded-full flex-shrink-0"></div>
                                    <div className="flex-1 text-right">
                                      <div className="flex items-center space-x-2 space-x-reverse mb-1">
                                        <span className="text-sm text-gray-600">{reply.timestamp}</span>
                                        <span className="font-semibold text-gray-900">{reply.author}</span>
                                      </div>
                                      <p className="text-gray-700">{reply.content}</p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ))
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              {/* Navigation */}
              <div className="flex items-center justify-between flex-row-reverse mt-8 pt-6 border-t border-gray-200">
                <Button
                  onClick={() => {
                    const next = getNextLesson()
                    if (next) selectLesson(next)
                  }}
                  disabled={!getNextLesson()}
                  className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
                >
                  الدرس التالي
                  <ArrowRight className="w-4 h-4 mr-1 rotate-180" />
                </Button>

                <div className="text-center">
                  <div className="text-sm text-gray-600 text-right">
                    الدرس {modules.flatMap((m) => m.lessons).findIndex((l) => l.id === currentLesson.id) + 1} من{" "}
                    {totalLessons}
                  </div>
                </div>

                <Button
                  onClick={() => {
                    const prev = getPreviousLesson()
                    if (prev) selectLesson(prev)
                  }}
                  variant="outline"
                  disabled={!getPreviousLesson()}
                  className="border-gray-300"
                >
                  <ArrowRight className="w-4 h-4 mr-1" />
                  الدرس السابق
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 