"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { 
  ArrowRight, 
  CheckCircle, 
  XCircle, 
  Star, 
  Users, 
  BookOpen, 
  Play, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare,
  Circle,
  Video,
  FileText,
  Download,
  Pause,
  Maximize,
  Settings,
  Volume2,
  SkipForward,
  LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";

interface Module {
  id: number;
  title: string;
  description: string;
  lessons: Lesson[];
  isExpanded: boolean;
  completed: boolean;
  progress: number;
}

interface Lesson {
  id: number;
  title: string;
  description: string;
  duration: string;
  type: "video" | "text" | "quiz";
  completed: boolean;
  videoUrl?: string;
  thumbnail: string;
  date: string;
}

interface Course {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  duration: string;
  lessons: number;
  rating: number;
  students: number;
  price: number;
  status: "منشور-مؤكد" | "منشور-غير مؤكد" | "مسودة" | "مرفوض";
  image: string;
  tags: string[];
  banner: string;
  description: string;
  level: string;
  instructor: string;
}

export default function AdminCoursePage() {
  const router = useRouter();
  const params = useParams();
  const courseId = parseInt(params.id as string);

  // Mock course data
  const [course, setCourse] = useState<Course | null>(null);
  const [modules, setModules] = useState<Module[]>([]);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [notes, setNotes] = useState("");
  const [newComment, setNewComment] = useState("");
  const [replyText, setReplyText] = useState("");
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [comments, setComments] = useState([
    {
      id: 1,
      author: "أحمد علي",
      content: "شرح ممتاز! هل يمكن توضيح المزيد حول الخوارزميات؟",
      timestamp: "منذ ساعتين",
      replies: [
        {
          id: 1,
          author: "د. أحمد محمد",
          content: "شكراً لك! سأقوم بإضافة شرح أكثر تفصيلاً في الدرس القادم.",
          timestamp: "منذ ساعة"
        }
      ]
    },
    {
      id: 2,
      author: "فاطمة أحمد",
      content: "هل يمكن رفع ملفات الكود المصدري؟",
      timestamp: "منذ 3 ساعات",
      replies: []
    }
  ]);

  useEffect(() => {
    // Simulate fetching course data
    const mockCourse: Course = {
      id: courseId,
      title: "تطوير الحاسبات المتقدم",
      subtitle: "دورة شاملة في تطوير الحاسبات والبرمجة المتقدمة",
      category: "تطوير البرمجيات",
      duration: "8 ساعات",
      lessons: 12,
      rating: 4.8,
      students: 45,
      price: 13500,
      status: "منشور-غير مؤكد",
      image: "/placeholder.svg?height=400&width=800",
      tags: ["العربية", "متقدم", "تطوير البرمجيات"],
      banner: "/placeholder.svg?height=300&width=1200",
      description: "دورة شاملة في تطوير الحاسبات والبرمجة المتقدمة مع التركيز على أفضل الممارسات والتقنيات الحديثة",
      level: "متقدم",
      instructor: "د. أحمد محمد"
    };

    const mockModules: Module[] = [
      {
        id: 1,
        title: "المستوى الأول: أساسيات البرمجة",
        description: "تعلم الأساسيات والمفاهيم الأولية للبرمجة",
        isExpanded: true,
        completed: false,
        progress: 50,
        lessons: [
          {
            id: 1,
            title: "مقدمة في البرمجة",
            description: "نظرة عامة على عالم البرمجة وأهميتها في العصر الحديث",
            duration: "15:30",
            type: "video",
            completed: true,
            thumbnail: "/placeholder.svg?height=200&width=300&text=Video1",
            date: "2024-01-10",
          },
          {
            id: 2,
            title: "أنواع البيانات والمتغيرات",
            description: "تعلم كيفية التعامل مع أنواع البيانات المختلفة وإنشاء المتغيرات",
            duration: "22:15",
            type: "video",
            completed: false,
            thumbnail: "/placeholder.svg?height=200&width=300&text=Video2",
            date: "2024-01-12",
          },
        ],
      },
      {
        id: 2,
        title: "المستوى الثاني: هياكل البيانات",
        description: "استكشاف هياكل البيانات الأساسية والمتقدمة",
        isExpanded: false,
        completed: false,
        progress: 0,
        lessons: [
          {
            id: 3,
            title: "المصفوفات والقوائم",
            description: "فهم وتطبيق المصفوفات والقوائم في البرمجة",
            duration: "18:45",
            type: "video",
            completed: false,
            thumbnail: "/placeholder.svg?height=200&width=300&text=Video3",
            date: "2024-01-15",
          },
        ],
      },
    ];

    setCourse(mockCourse);
    setModules(mockModules);
    setCurrentLesson(mockModules[0].lessons[0]);
  }, [courseId]);

  const toggleModule = (moduleId: number) => {
    setModules(prev => prev.map(module => 
      module.id === moduleId ? { ...module, isExpanded: !module.isExpanded } : module
    ));
  };

  const selectLesson = (lesson: Lesson) => {
    setCurrentLesson(lesson);
  };

  const markLessonComplete = (lessonId: number) => {
    setModules(prev => prev.map(module => ({
      ...module,
      lessons: module.lessons.map(lesson => 
        lesson.id === lessonId ? { ...lesson, completed: !lesson.completed } : lesson
      )
    })));
  };

  const getNextLesson = () => {
    const allLessons = modules.flatMap(m => m.lessons);
    const currentIndex = allLessons.findIndex(l => l.id === currentLesson?.id);
    return currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;
  };

  const getPreviousLesson = () => {
    const allLessons = modules.flatMap(m => m.lessons);
    const currentIndex = allLessons.findIndex(l => l.id === currentLesson?.id);
    return currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  };

  const addComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: Date.now(),
        author: "المشرف",
        content: newComment,
        timestamp: "الآن",
        replies: []
      };
      setComments(prev => [comment, ...prev]);
      setNewComment("");
    }
  };

  const addReply = (commentId: number) => {
    if (replyText.trim()) {
      const reply = {
        id: Date.now(),
        author: "المشرف",
        content: replyText,
        timestamp: "الآن"
      };
      setComments(prev => prev.map(comment => 
        comment.id === commentId 
          ? { ...comment, replies: [...comment.replies, reply] }
          : comment
      ));
      setReplyText("");
      setReplyingTo(null);
    }
  };

  const confirmCourse = () => {
    if (course) {
      setCourse({ ...course, status: "منشور-مؤكد" });
      // Here you would typically make an API call to update the course status
      alert("تم تأكيد الدورة بنجاح!");
    }
  };

  const rejectCourse = () => {
    if (course) {
      setCourse({ ...course, status: "مرفوض" });
      // Here you would typically make an API call to update the course status
      alert("تم رفض الدورة!");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "مسودة":
        return "bg-gradient-to-r from-[#e9e9e8] to-[#d1d1d0]";
      case "منشور-غير مؤكد":
        return "bg-gradient-to-r from-[#a4a4ac] to-[#8a8a92]";
      case "منشور-مؤكد":
        return "bg-gradient-to-r from-[#c44c6b] to-[#ad445f]";
      case "مرفوض":
        return "bg-gradient-to-r from-red-500 to-red-600";
      default:
        return "bg-gray-500";
    }
  };

  if (!course) {
    return <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center font-medium dark:bg-none dark:bg-background dark:text-foreground" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري التحميل...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:bg-none dark:bg-background dark:text-foreground" dir="rtl">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden">
                <img src="/logoo.png" alt="Logo" className="w-full h-full object-cover scale-150" />
              </div>
              <div className="mr-4">
                <h1 className="text-2xl font-bold text-gray-900">عرض الدورة - لوحة تحكم المشرف</h1>
              </div>
            </div>
            <Button variant="outline" onClick={() => router.push("/admin/dashboard")}>
              <ArrowRight className="w-4 h-4 ml-2" />
              العودة للوحة التحكم
            </Button>
          </div>
        </div>
      </div>

      {/* Course Banner */}
      <div className="relative h-64 bg-gradient-to-r from-[#c44c6b] to-[#ad445f]">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-12">
          <div className="text-white">
            <div className="mb-4">
              <span className={`inline-block ${getStatusColor(course.status)} text-white rounded-full px-3 py-1 text-sm font-bold`}>
                {course.status}
              </span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">{course.title}</h1>
            <p className="text-xl text-white/90 max-w-3xl">{course.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Confirmation/Rejection Buttons - Only show for unconfirmed courses */}
        {course.status === "منشور-غير مؤكد" && (
          <div className="mb-8">
            <Card className="shadow-lg border-0 bg-gradient-to-r from-amber-50 to-orange-50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-amber-800 mb-2">الدورة في انتظار التأكيد</h3>
                    <p className="text-amber-700">يرجى مراجعة محتوى الدورة وتأكيدها أو رفضها</p>
                  </div>
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <Button 
                      onClick={confirmCourse}
                      className="bg-green-500 hover:bg-green-600 text-white"
                    >
                      <CheckCircle className="w-4 h-4 ml-2" />
                      تأكيد الدورة
                    </Button>
                    <Button 
                      onClick={rejectCourse}
                      variant="outline"
                      className="text-red-600 border-red-600 hover:bg-red-50"
                    >
                      <XCircle className="w-4 h-4 ml-2" />
                      رفض الدورة
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Course Info */}
        <Card className="mb-8 shadow-lg border-0">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-slate-900 mb-2">{course.duration}</div>
                <div className="text-slate-600">المدة</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900 mb-2">{course.lessons}</div>
                <div className="text-slate-600">درس</div>
              </div>
              <div>
                <div className="flex items-center justify-center mb-2">
                  <Star className="w-6 h-6 text-amber-400 ml-1" />
                  <span className="text-3xl font-bold text-slate-900">{course.rating}</span>
                </div>
                <div className="text-slate-600">تقييم</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900 mb-2">{course.students}</div>
                <div className="text-slate-600">طالب</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Course Statistics */}
        <div className="mb-8">
          <Card className="shadow-md border-0">
            <CardHeader>
              <h3 className="text-lg font-bold text-slate-900">إحصائيات الدورة</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">المدرس</span>
                <span className="font-bold">{course.instructor}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">التخصص</span>
                <span className="font-bold">{course.category}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">المستوى</span>
                <span className="font-bold">{course.level}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">السعر</span>
                <span className="font-bold text-green-600">{course.price} ريال</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Main Course Content with Sidebar */}
      <div className="flex min-h-[calc(100vh-120px)]">
        {/* Sidebar */}
        <div
          className={`${
            sidebarCollapsed ? "w-16" : "w-80"
          } bg-white border-l border-slate-300 transition-all duration-300 flex flex-col shadow-lg sticky top-0 h-screen`}
        >
          {/* Sidebar Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              {!sidebarCollapsed && (
                <div>
                  <h3 className="font-bold text-gray-900">محتوى الدورة</h3>
                  <p className="text-sm text-gray-600">
                    {modules.reduce((total, module) => total + module.lessons.filter(l => l.completed).length, 0)} من {modules.reduce((total, module) => total + module.lessons.length, 0)} دروس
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
                              currentLesson?.id === lesson.id ? "bg-white shadow-sm" : ""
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
                                    currentLesson?.id === lesson.id ? "text-[#c44c6b]" : "text-gray-700"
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
          <div className="bg-black relative flex-shrink-0">
            <div className="aspect-video relative">
              {currentLesson?.type === "video" ? (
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
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{currentLesson?.title}</h3>
                    <p className="text-gray-600">{currentLesson?.description}</p>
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

                  <span className="text-white text-sm">5:30 / 18:45</span>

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
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Lesson Content */}
          <div className="flex-1 bg-white">
            <div className="max-w-4xl mx-auto p-6">
              {/* Lesson Header */}
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{currentLesson?.title}</h1>
                <p className="text-gray-600">{currentLesson?.description}</p>
              </div>

              {/* Tabs */}
              <Tabs defaultValue="overview" className="w-full" dir="rtl">
                <TabsList className="grid w-full grid-cols-4 mb-6">
                  <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
                  <TabsTrigger value="notes">ملاحظاتي</TabsTrigger>
                  <TabsTrigger value="resources">الموارد</TabsTrigger>
                  <TabsTrigger value="discussion">المناقشة</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card className="border-gray-200 shadow-lg">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 text-right">ما ستتعلمه</h3>
                        <ul className="space-y-3 text-right">
                          <li className="flex items-start space-x-3 space-x-reverse">
                            <CheckCircle className="w-5 h-5 text-[#c44c6b] mt-0.5 flex-shrink-0" />
                            <span>فهم أساسيات البرمجة</span>
                          </li>
                          <li className="flex items-start space-x-3 space-x-reverse">
                            <CheckCircle className="w-5 h-5 text-[#c44c6b] mt-0.5 flex-shrink-0" />
                            <span>كتابة الكود الأول</span>
                          </li>
                          <li className="flex items-start space-x-3 space-x-reverse">
                            <CheckCircle className="w-5 h-5 text-[#c44c6b] mt-0.5 flex-shrink-0" />
                            <span>حل المشاكل البرمجية الشائعة</span>
                          </li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="border-gray-200 shadow-lg">
                      <CardContent className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 text-right">تقدمك في الدورة</h3>
                        <div className="space-y-4 text-right">
                          <div className="flex items-center justify-between flex-row-reverse">
                            <span className="text-gray-700">الدروس المكتملة</span>
                            <span className="font-bold text-gray-900">
                              {modules.reduce((total, module) => total + module.lessons.filter(l => l.completed).length, 0)} من {modules.reduce((total, module) => total + module.lessons.length, 0)}
                            </span>
                          </div>
                          <Progress value={(modules.reduce((total, module) => total + module.lessons.filter(l => l.completed).length, 0) / modules.reduce((total, module) => total + module.lessons.length, 0)) * 100} indicatorClassName="bg-gradient-to-r from-[#c44c6b] to-[#ad445f]" rtl={true} />
                          <div className="flex items-center justify-between flex-row-reverse text-sm text-gray-600">
                            <span>الوقت المتبقي المقدر</span>
                            <span>3 ساعات و 25 دقيقة</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="notes" className="mt-6">
                  <Card className="border-gray-200 shadow-lg">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 text-right">ملاحظاتي الشخصية</h3>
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
                        {comments.map((comment) => (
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
                        ))}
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
                    الدرس {modules.flatMap((m) => m.lessons).findIndex((l) => l.id === currentLesson?.id) + 1} من{" "}
                    {modules.reduce((total, module) => total + module.lessons.length, 0)}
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
  );
} 