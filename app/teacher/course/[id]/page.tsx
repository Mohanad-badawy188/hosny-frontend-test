"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  ArrowRight,
  Edit3,
  Star,
  Users,
  BookOpen,
  Play,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  Eye,
  Upload,
  X,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Image from "next/image";

interface Module {
  id: number;
  title: string;
  description: string;
  lessons: Lesson[];
  isExpanded: boolean;
}

interface Lesson {
  id: number;
  title: string;
  description: string;
  videoNumber: number;
  type: "video" | "text" | "quiz";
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
  status: "منشور-مؤكد" | "منشور-غير مؤكد" | "مسودة";
  image: string;
  tags: string[];
  banner: string;
  description: string;
  level: string;
}

export default function CoursePage() {
  const router = useRouter();
  const params = useParams();
  const courseId = parseInt(params.id as string);

  // Comprehensive course data that matches the dashboard
  const [allCourses, setAllCourses] = useState<Course[]>([
    {
      id: 1,
      title: "تطوير الحاسبات المتقدم",
      subtitle:
        "دورة شاملة في تطوير الحاسبات والبرمجة المتقدمة مع التركيز على أفضل الممارسات والتقنيات الحديثة",
      category: "تطوير البرمجيات",
      duration: "8 ساعات",
      lessons: 12,
      rating: 4.8,
      students: 45,
      price: 13500,
      status: "منشور-مؤكد",
      image: "/placeholder.svg?height=400&width=800",
      tags: ["العربية", "متقدم", "تطوير البرمجيات"],
      banner: "/placeholder.svg?height=300&width=1200",
      description:
        "دورة شاملة في تطوير الحاسبات والبرمجة المتقدمة مع التركيز على أفضل الممارسات والتقنيات الحديثة",
      level: "متقدم",
    },
    {
      id: 2,
      title: "أساسيات البرمجة",
      subtitle: "تعلم أساسيات البرمجة من الصفر حتى الاحتراف",
      category: "تطوير البرمجيات",
      duration: "6 ساعات",
      lessons: 8,
      rating: 4.9,
      students: 32,
      price: 9600,
      status: "منشور-غير مؤكد",
      image: "/placeholder.svg?height=400&width=800",
      tags: ["العربية", "مبتدئ", "أساسيات"],
      banner: "/placeholder.svg?height=300&width=1200",
      description: "تعلم أساسيات البرمجة من الصفر حتى الاحتراف",
      level: "مبتدئ",
    },
    {
      id: 3,
      title: "الرياضيات التطبيقية",
      subtitle: "تطبيق الرياضيات في حل المشاكل العملية",
      category: "الرياضيات",
      duration: "4 ساعات",
      lessons: 5,
      rating: 0,
      students: 0,
      price: 5000,
      status: "مسودة",
      image: "/placeholder.svg?height=400&width=800",
      tags: ["العربية", "متوسط", "رياضيات"],
      banner: "/placeholder.svg?height=300&width=1200",
      description: "تطبيق الرياضيات في حل المشاكل العملية",
      level: "متوسط",
    },
  ]);

  // Load courses from localStorage on component mount
  useEffect(() => {
    const storedCourses = JSON.parse(
      localStorage.getItem("teacherCourses") || "[]"
    );
    if (storedCourses.length > 0) {
      setAllCourses((prevCourses) => {
        // Merge stored courses with default courses, avoiding duplicates
        const existingIds = new Set(prevCourses.map((c) => c.id));
        const newCourses = storedCourses.filter(
          (c: any) => !existingIds.has(c.id)
        );
        return [...newCourses, ...prevCourses];
      });
    }
  }, []);

  // Find the specific course based on ID
  const [course, setCourse] = useState<Course | null>(null);

  useEffect(() => {
    const foundCourse = allCourses.find((c) => c.id === courseId);
    if (foundCourse) {
      setCourse(foundCourse);
    } else {
      // Handle course not found
      // console.error(`Course with ID ${courseId} not found`)
      // router.push("/teacher/dashboard")
    }
  }, [courseId, allCourses, router]);

  // Default modules for each course (you can expand this based on course ID)
  const getDefaultModules = (courseId: number): Module[] => {
    switch (courseId) {
      case 1:
        return [
          {
            id: 1,
            title: "المستوى الأول: أساسيات البرمجة",
            description: "تعلم الأساسيات والمفاهيم الأولية للبرمجة",
            isExpanded: true,
            lessons: [
              {
                id: 1,
                title: "مقدمة في البرمجة",
                description:
                  "نظرة عامة على عالم البرمجة وأهميتها في العصر الحديث",
                videoNumber: 1,
                type: "video",
                date: "2024-01-10",
              },
              {
                id: 2,
                title: "أنواع البيانات والمتغيرات",
                description:
                  "تعلم كيفية التعامل مع أنواع البيانات المختلفة وإنشاء المتغيرات",
                videoNumber: 2,
                type: "video",
                date: "2024-01-12",
              },
            ],
          },
          {
            id: 2,
            title: "المستوى الثاني: هياكل البيانات",
            description: "استكشاف هياكل البيانات الأساسية والمتقدمة",
            isExpanded: false,
            lessons: [
              {
                id: 3,
                title: "المصفوفات والقوائم",
                description: "فهم وتطبيق المصفوفات والقوائم في البرمجة",
                videoNumber: 1,
                type: "video",
                date: "2024-01-15",
              },
            ],
          },
        ];
      case 2:
        return [
          {
            id: 1,
            title: "المستوى الأول: مقدمة في البرمجة",
            description: "أساسيات البرمجة للمبتدئين",
            isExpanded: true,
            lessons: [
              {
                id: 1,
                title: "ما هي البرمجة؟",
                description: "تعريف البرمجة وأهميتها في العصر الحديث",
                videoNumber: 1,
                type: "video",
                date: "2024-01-10",
              },
            ],
          },
        ];
      case 3:
        return [
          {
            id: 1,
            title: "المستوى الأول: أساسيات الرياضيات",
            description: "مراجعة أساسيات الرياضيات",
            isExpanded: true,
            lessons: [],
          },
        ];
      default:
        return [];
    }
  };

  const [modules, setModules] = useState<Module[]>([]);

  useEffect(() => {
    if (courseId) {
      setModules(getDefaultModules(courseId));
    }
  }, [courseId]);

  const [showAddModule, setShowAddModule] = useState(false);
  const [showAddVideo, setShowAddVideo] = useState<number | null>(null);
  const [showEditVideo, setShowEditVideo] = useState<{
    moduleId: number;
    videoId: number;
  } | null>(null);
  const [showEditCourse, setShowEditCourse] = useState(false);
  const [newModule, setNewModule] = useState({ title: "", description: "" });
  const [newVideo, setNewVideo] = useState({
    title: "",
    description: "",
    videoNumber: "",
  });
  const [editVideo, setEditVideo] = useState({
    title: "",
    description: "",
    videoNumber: "",
  });
  const [editCourse, setEditCourse] = useState({
    title: "",
    subtitle: "",
    category: "",
    duration: "",
    price: "",
    tags: "",
    status: "منشور-مؤكد",
  });
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string>("");

  // Discussion state - comments per video
  const [videoComments, setVideoComments] = useState<{
    [videoId: number]: any[];
  }>({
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
    3: [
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
  });
  const [newComment, setNewComment] = useState("");
  const [replyText, setReplyText] = useState("");
  const [replyingTo, setReplyingTo] = useState<number | null>(null);

  // Show loading state while course is being loaded
  if (!course) {
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center"
        dir="rtl"
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري تحميل الدورة...</p>
        </div>
      </div>
    );
  }

  const toggleModule = (moduleId: number) => {
    setModules(
      modules.map((module) =>
        module.id === moduleId
          ? { ...module, isExpanded: !module.isExpanded }
          : module
      )
    );
  };

  const addModule = () => {
    if (newModule.title && newModule.description) {
      const module: Module = {
        id: Date.now(),
        title: newModule.title,
        description: newModule.description,
        lessons: [],
        isExpanded: true,
      };
      setModules([...modules, module]);
      setNewModule({ title: "", description: "" });
      setShowAddModule(false);
    }
  };

  const addVideo = (moduleId: number) => {
    if (newVideo.title && newVideo.description && videoFile) {
      const video: Lesson = {
        id: Date.now(),
        title: newVideo.title,
        description: newVideo.description,
        videoNumber: parseInt(newVideo.videoNumber) || 1,
        type: "video",
        date: new Date().toISOString().split("T")[0],
      };

      setModules(
        modules.map((module) =>
          module.id === moduleId
            ? { ...module, lessons: [...module.lessons, video] }
            : module
        )
      );

      resetVideoForm();
    }
  };

  const saveEditVideo = (moduleId: number, videoId: number) => {
    if (editVideo.title && editVideo.description) {
      setModules(
        modules.map((module) =>
          module.id === moduleId
            ? {
                ...module,
                lessons: module.lessons.map((lesson) =>
                  lesson.id === videoId
                    ? {
                        ...lesson,
                        title: editVideo.title,
                        description: editVideo.description,
                        videoNumber:
                          parseInt(editVideo.videoNumber) || lesson.videoNumber,
                      }
                    : lesson
                ),
              }
            : module
        )
      );
      setShowEditVideo(null);
      setEditVideo({ title: "", description: "", videoNumber: "" });
    }
  };

  const openEditVideo = (moduleId: number, videoId: number) => {
    const module = modules.find((m) => m.id === moduleId);
    const video = module?.lessons.find((l) => l.id === videoId);
    if (video) {
      setEditVideo({
        title: video.title,
        description: video.description,
        videoNumber: video.videoNumber.toString(),
      });
      setShowEditVideo({ moduleId, videoId });
    }
  };

  const deleteModule = (moduleId: number) => {
    setModules(modules.filter((module) => module.id !== moduleId));
  };

  const deleteVideo = (moduleId: number, videoId: number) => {
    setModules(
      modules.map((module) =>
        module.id === moduleId
          ? {
              ...module,
              lessons: module.lessons.filter((lesson) => lesson.id !== videoId),
            }
          : module
      )
    );
  };

  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith("video/")) {
      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setVideoPreview(url);
    }
  };

  const handleVideoDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith("video/")) {
      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setVideoPreview(url);
    }
  };

  const handleVideoDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  const resetVideoForm = () => {
    setNewVideo({ title: "", description: "", videoNumber: "" });
    setVideoFile(null);
    setVideoPreview("");
    setShowAddVideo(null);
  };

  const resetEditVideoForm = () => {
    setEditVideo({ title: "", description: "", videoNumber: "" });
    setShowEditVideo(null);
  };

  const openEditCourse = () => {
    if (course) {
      setEditCourse({
        title: course.title,
        subtitle: course.subtitle,
        category: course.category,
        duration: course.duration,
        price: course.price.toString(),
        tags: course.tags.join(", "),
        status: course.status,
      });
      setShowEditCourse(true);
    }
  };

  const saveEditCourse = () => {
    if (
      course &&
      editCourse.title &&
      editCourse.subtitle &&
      editCourse.category &&
      editCourse.duration &&
      editCourse.price
    ) {
      const updatedCourse = {
        ...course,
        title: editCourse.title,
        subtitle: editCourse.subtitle,
        category: editCourse.category,
        duration: editCourse.duration,
        price: parseInt(editCourse.price),
        tags: editCourse.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0),
        status: editCourse.status as "منشور-مؤكد" | "منشور-غير مؤكد" | "مسودة",
      };

      setCourse(updatedCourse);

      // Update in allCourses array
      setAllCourses((prevCourses) =>
        prevCourses.map((c) => (c.id === course.id ? updatedCourse : c))
      );

      // Update in localStorage
      const storedCourses = JSON.parse(
        localStorage.getItem("teacherCourses") || "[]"
      );
      const updatedStoredCourses = storedCourses.map((c: any) =>
        c.id === course.id ? updatedCourse : c
      );
      localStorage.setItem(
        "teacherCourses",
        JSON.stringify(updatedStoredCourses)
      );

      setShowEditCourse(false);
    }
  };

  const resetEditCourseForm = () => {
    setEditCourse({
      title: "",
      subtitle: "",
      category: "",
      duration: "",
      price: "",
      tags: "",
      status: "منشور-مؤكد",
    });
    setShowEditCourse(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "مسودة":
        return "bg-gradient-to-r from-[#e9e9e8] to-[#d1d1d0]";
      case "منشور-غير مؤكد":
        return "bg-gradient-to-r from-[#a4a4ac] to-[#8a8a92]";
      case "منشور-مؤكد":
        return "bg-gradient-to-r from-[#c44c6b] to-[#ad445f]";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50"
      dir="rtl"
    >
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
                  إدارة الدورة
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                onClick={openEditCourse}
                className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] text-white"
              >
                <Edit3 className="w-4 h-4 ml-2" />
                تعديل الدورة
              </Button>
              <Button
                variant="outline"
                className="text-red-600 border-red-600 hover:bg-red-50"
                onClick={() => router.push("/teacher/dashboard")}
              >
                <ArrowRight className="w-4 h-4 ml-2" />
                العودة للوحة التحكم
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Course Banner */}
      <div className="relative h-80 overflow-hidden">
        <img
          src={course.banner || "/placeholder.svg"}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-4">
              {course.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm border border-white/30"
                >
                  {tag}
                </span>
              ))}
              <span
                className={`px-3 py-1 ${getStatusColor(
                  course.status
                )} text-white rounded-full text-sm border border-white/30`}
              >
                {course.status}
              </span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">
              {course.title}
            </h1>
            <p className="text-xl text-white/90 max-w-3xl">{course.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Course Info */}
        <Card className="mb-8 shadow-lg border-0">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-slate-900 mb-2">
                  {course.duration}
                </div>
                <div className="text-slate-600">المدة</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900 mb-2">
                  {course.lessons}
                </div>
                <div className="text-slate-600">درس</div>
              </div>
              <div>
                <div className="flex items-center justify-center mb-2">
                  <Star className="w-6 h-6 text-amber-400 ml-1" />
                  <span className="text-3xl font-bold text-slate-900">
                    {course.rating}
                  </span>
                </div>
                <div className="text-slate-600">تقييم</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900 mb-2">
                  {course.students}
                </div>
                <div className="text-slate-600">طالب</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Course Statistics */}
        <div className="mb-8">
          <Card className="shadow-md border-0">
            <CardHeader>
              <h3 className="text-lg font-bold text-slate-900">
                إحصائيات الدورة
              </h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">إجمالي المشاهدات</span>
                <span className="font-bold">1,234</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">معدل الإكمال</span>
                <span className="font-bold text-emerald-600">78%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">الأرباح الشهرية</span>
                <span className="font-bold text-red-600">13,500 ريال</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Course Content Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              المستويات والمحتوى
            </h2>
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="flex items-center space-x-4 space-x-reverse text-slate-600">
                <span>{modules.length} مستوى</span>
                <span>•</span>
                <span>
                  {modules.reduce(
                    (total, module) => total + module.lessons.length,
                    0
                  )}{" "}
                  فيديو
                </span>
              </div>
              <Button
                onClick={() => setShowAddModule(true)}
                className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] text-white"
              >
                <Plus className="w-4 h-4 ml-2" />
                إضافة مستوى جديد
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {modules.map((module, moduleIndex) => (
              <Card
                key={module.id}
                className="shadow-md hover:shadow-lg transition-shadow border-0"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="w-10 h-10 bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {moduleIndex + 1}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">
                          {module.title}
                        </h3>
                        <p className="text-slate-600 text-sm">
                          {module.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Button
                        onClick={() => setShowAddVideo(module.id)}
                        size="sm"
                        variant="outline"
                        className="hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-600"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        إضافة فيديو
                      </Button>
                      <Button
                        onClick={() => toggleModule(module.id)}
                        variant="ghost"
                        size="sm"
                        className="hover:bg-slate-100"
                      >
                        {module.isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        onClick={() => deleteModule(module.id)}
                        variant="ghost"
                        size="sm"
                        className="hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                {module.isExpanded && (
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      {module.lessons
                        .sort((a, b) => a.videoNumber - b.videoNumber)
                        .map((lesson, lessonIndex) => (
                          <div
                            key={lesson.id}
                            className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                          >
                            <div className="flex items-center space-x-3 space-x-reverse">
                              <div className="flex items-center space-x-2 space-x-reverse">
                                <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-slate-600 font-bold text-sm">
                                  {lessonIndex + 1}
                                </div>
                                <div
                                  className="w-12 h-12 bg-slate-200 rounded-lg flex items-center justify-center relative overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                                  onClick={() =>
                                    router.push(
                                      `/teacher/course/${courseId}/video/${lesson.id}`
                                    )
                                  }
                                >
                                  <img
                                    src="/placeholder.svg?height=48&width=48"
                                    alt="فيديو"
                                    className="w-full h-full object-cover"
                                  />
                                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                    <Play className="w-4 h-4 text-white" />
                                  </div>
                                  <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1 rounded">
                                    {lesson.videoNumber}
                                  </div>
                                  {/* Comment counter */}
                                  {(videoComments[lesson.id] || []).length >
                                    0 && (
                                    <div className="absolute top-1 left-1 bg-red-500 text-white text-xs px-1 rounded-full min-w-[16px] h-4 flex items-center justify-center">
                                      {(videoComments[lesson.id] || []).length}
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900">
                                  {lesson.title}
                                </h4>
                                <p className="text-sm text-slate-600">
                                  {lesson.description}
                                </p>
                                <p className="text-xs text-slate-500 mt-1">
                                  {lesson.date}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2 space-x-reverse">
                              <Button
                                onClick={() =>
                                  openEditVideo(module.id, lesson.id)
                                }
                                variant="ghost"
                                size="sm"
                                className="hover:bg-blue-50 hover:text-blue-600"
                              >
                                <Edit3 className="w-4 h-4" />
                              </Button>
                              <Button
                                onClick={() =>
                                  deleteVideo(module.id, lesson.id)
                                }
                                variant="ghost"
                                size="sm"
                                className="hover:bg-red-50 hover:text-red-600"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Add Module Modal */}
      {showAddModule && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div
            className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            dir="rtl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">
                إضافة مستوى جديد
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAddModule(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <Label
                  htmlFor="module-title"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  عنوان المستوى *
                </Label>
                <Input
                  id="module-title"
                  placeholder="مثال: المستوى الثالث: البرمجة المتقدمة"
                  value={newModule.title}
                  onChange={(e) =>
                    setNewModule({ ...newModule, title: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <Label
                  htmlFor="module-description"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  وصف المستوى *
                </Label>
                <Textarea
                  id="module-description"
                  placeholder="وصف مختصر لمحتوى هذا المستوى"
                  value={newModule.description}
                  onChange={(e) =>
                    setNewModule({ ...newModule, description: e.target.value })
                  }
                  rows={3}
                  required
                />
              </div>

              <div className="flex items-center space-x-3 space-x-reverse pt-4">
                <Button
                  onClick={addModule}
                  disabled={!newModule.title || !newModule.description}
                  className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] disabled:opacity-50"
                >
                  إضافة المستوى
                </Button>
                <Button
                  onClick={() => setShowAddModule(false)}
                  variant="outline"
                >
                  إلغاء
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Video Modal */}
      {showAddVideo && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div
            className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            dir="rtl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">
                إضافة فيديو جديد
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={resetVideoForm}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-6">
              {/* Video Details Form */}
              <div className="space-y-4">
                <div>
                  <Label
                    htmlFor="video-title"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    عنوان الفيديو *
                  </Label>
                  <Input
                    id="video-title"
                    placeholder="أدخل عنوان الفيديو"
                    value={newVideo.title}
                    onChange={(e) =>
                      setNewVideo({ ...newVideo, title: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="video-description"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    وصف الفيديو *
                  </Label>
                  <Textarea
                    id="video-description"
                    placeholder="أدخل وصف مفصل للفيديو"
                    value={newVideo.description}
                    onChange={(e) =>
                      setNewVideo({ ...newVideo, description: e.target.value })
                    }
                    rows={3}
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="video-number"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    رقم الفيديو
                  </Label>
                  <Input
                    id="video-number"
                    type="number"
                    placeholder="مثال: 1"
                    value={newVideo.videoNumber}
                    onChange={(e) =>
                      setNewVideo({ ...newVideo, videoNumber: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Video Upload Section */}
              <div>
                <Label className="block text-sm font-medium text-gray-700 mb-2">
                  رفع الفيديو *
                </Label>
                <div
                  className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-300 ${
                    videoPreview
                      ? "border-green-300 bg-green-50"
                      : "border-gray-300 hover:border-pink-500"
                  }`}
                  onDrop={handleVideoDrop}
                  onDragOver={handleVideoDragOver}
                >
                  {videoPreview ? (
                    <div className="space-y-4">
                      <video
                        src={videoPreview}
                        controls
                        className="w-full max-h-64 mx-auto rounded-lg"
                      />
                      <div className="flex items-center justify-center space-x-2 space-x-reverse">
                        <Button
                          onClick={() => {
                            setVideoFile(null);
                            setVideoPreview("");
                          }}
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4 ml-1" />
                          إزالة الفيديو
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] rounded-full flex items-center justify-center mx-auto">
                        <Play className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-gray-900 mb-2">
                          اسحب وأفلت الفيديو هنا
                        </p>
                        <p className="text-gray-600 mb-4">
                          أو انقر لاختيار ملف من جهازك
                        </p>
                        <Button
                          onClick={() =>
                            document.getElementById("video-upload")?.click()
                          }
                          variant="outline"
                          className="bg-white hover:bg-gray-50"
                        >
                          <Upload className="w-4 h-4 ml-2" />
                          اختيار ملف
                        </Button>
                      </div>
                    </div>
                  )}
                  <input
                    id="video-upload"
                    type="file"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 space-x-reverse pt-4">
                <Button
                  onClick={() => addVideo(showAddVideo)}
                  disabled={
                    !newVideo.title || !newVideo.description || !videoFile
                  }
                  className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] disabled:opacity-50"
                >
                  إضافة الفيديو
                </Button>
                <Button onClick={resetVideoForm} variant="outline">
                  إلغاء
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Video Modal */}
      {showEditVideo && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div
            className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            dir="rtl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">
                تعديل الفيديو
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={resetEditVideoForm}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label
                    htmlFor="edit-video-title"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    عنوان الفيديو *
                  </Label>
                  <Input
                    id="edit-video-title"
                    placeholder="أدخل عنوان الفيديو"
                    value={editVideo.title}
                    onChange={(e) =>
                      setEditVideo({ ...editVideo, title: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="edit-video-description"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    وصف الفيديو *
                  </Label>
                  <Textarea
                    id="edit-video-description"
                    placeholder="أدخل وصف مفصل للفيديو"
                    value={editVideo.description}
                    onChange={(e) =>
                      setEditVideo({
                        ...editVideo,
                        description: e.target.value,
                      })
                    }
                    rows={3}
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="edit-video-number"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    رقم الفيديو
                  </Label>
                  <Input
                    id="edit-video-number"
                    type="number"
                    placeholder="مثال: 1"
                    value={editVideo.videoNumber}
                    onChange={(e) =>
                      setEditVideo({
                        ...editVideo,
                        videoNumber: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 space-x-reverse pt-4">
                <Button
                  onClick={() =>
                    saveEditVideo(showEditVideo.moduleId, showEditVideo.videoId)
                  }
                  disabled={!editVideo.title || !editVideo.description}
                  className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] disabled:opacity-50"
                >
                  حفظ التعديلات
                </Button>
                <Button onClick={resetEditVideoForm} variant="outline">
                  إلغاء
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Course Modal */}
      {showEditCourse && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div
            className="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            dir="rtl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">
                تعديل معلومات الدورة
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={resetEditCourseForm}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label
                    htmlFor="course-title"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    عنوان الدورة *
                  </Label>
                  <Input
                    id="course-title"
                    placeholder="أدخل عنوان الدورة"
                    value={editCourse.title}
                    onChange={(e) =>
                      setEditCourse({ ...editCourse, title: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="course-category"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    التصنيف *
                  </Label>
                  <Input
                    id="course-category"
                    placeholder="مثال: تطوير البرمجيات"
                    value={editCourse.category}
                    onChange={(e) =>
                      setEditCourse({ ...editCourse, category: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="course-duration"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    مدة الدورة *
                  </Label>
                  <Input
                    id="course-duration"
                    placeholder="مثال: 8 ساعات"
                    value={editCourse.duration}
                    onChange={(e) =>
                      setEditCourse({ ...editCourse, duration: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="course-price"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    السعر (ريال) *
                  </Label>
                  <Input
                    id="course-price"
                    type="number"
                    placeholder="مثال: 13500"
                    value={editCourse.price}
                    onChange={(e) =>
                      setEditCourse({ ...editCourse, price: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="course-status"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    حالة الدورة
                  </Label>
                  <select
                    id="course-status"
                    value={editCourse.status}
                    onChange={(e) =>
                      setEditCourse({ ...editCourse, status: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  >
                    <option value="منشور-مؤكد">منشور-مؤكد</option>
                    <option value="منشور-غير مؤكد">منشور-غير مؤكد</option>
                    <option value="مسودة">مسودة</option>
                  </select>
                </div>

                <div>
                  <Label
                    htmlFor="course-tags"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    العلامات (مفصولة بفواصل)
                  </Label>
                  <Input
                    id="course-tags"
                    placeholder="مثال: العربية, متقدم, تطوير البرمجيات"
                    value={editCourse.tags}
                    onChange={(e) =>
                      setEditCourse({ ...editCourse, tags: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <Label
                  htmlFor="course-subtitle"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  وصف الدورة *
                </Label>
                <Textarea
                  id="course-subtitle"
                  placeholder="أدخل وصف مفصل للدورة"
                  value={editCourse.subtitle}
                  onChange={(e) =>
                    setEditCourse({ ...editCourse, subtitle: e.target.value })
                  }
                  rows={4}
                  required
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 space-x-reverse pt-4">
                <Button
                  onClick={saveEditCourse}
                  disabled={
                    !editCourse.title ||
                    !editCourse.subtitle ||
                    !editCourse.category ||
                    !editCourse.duration ||
                    !editCourse.price
                  }
                  className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] disabled:opacity-50"
                >
                  حفظ التعديلات
                </Button>
                <Button onClick={resetEditCourseForm} variant="outline">
                  إلغاء
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
