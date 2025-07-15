"use client"

import { motion } from "framer-motion"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Play, Lock, CheckCircle, Clock, FileText, ArrowLeft, ArrowRight, BookOpen, Pause, SkipBack, SkipForward, Volume2, Maximize, Settings, MessageSquare, X, Download, Bookmark } from "lucide-react"
import { useParams } from "next/navigation"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function CoursePage() {
  const params = useParams()
  const [currentLesson, setCurrentLesson] = useState(0)
  const [showTest, setShowTest] = useState(false)
  const [showVideoViewer, setShowVideoViewer] = useState(false)
  const [currentVideoLesson, setCurrentVideoLesson] = useState<any>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Mock data - will be fetched from backend based on course ID
  const course = {
    id: params.id,
    title: "تطوير الحاسبات المتقدم",
    instructor: "د. أحمد محمد",
    description: "دورة شاملة في تطوير الحاسبات تغطي جميع الجوانب الأساسية والمتقدمة",
    totalLessons: 12,
    duration: "8 ساعات",
    image: "/placeholder.svg?height=300&width=500&text=Course",
  }

  const lessons = [
    {
      id: 1,
      title: "مقدمة في تطوير الحاسبات",
      duration: "15 دقيقة",
      type: "video",
      completed: true,
      unlocked: true,
      videoUrl: "/placeholder-video.mp4",
      description: "نظرة عامة على عالم البرمجة وأهميتها في العصر الحديث",
      thumbnail: "/placeholder.svg?height=200&width=300&text=مقدمة+في+البرمجة",
    },
    {
      id: 2,
      title: "أساسيات البرمجة",
      duration: "25 دقيقة",
      type: "video",
      completed: true,
      unlocked: true,
      videoUrl: "/placeholder-video.mp4",
      description: "تعلم كيفية التعامل مع أنواع البيانات المختلفة وإنشاء المتغيرات",
      thumbnail: "/placeholder.svg?height=200&width=300&text=أساسيات+البرمجة",
    },
    {
      id: 3,
      title: "اختبار المرحلة الأولى",
      duration: "10 دقائق",
      type: "test",
      completed: false,
      unlocked: true,
      questions: [
        {
          question: "ما هو تعريف البرمجة؟",
          options: ["كتابة الكود", "حل المشاكل", "تطوير البرامج", "جميع ما سبق"],
          correct: 3,
        },
        {
          question: "أي من هذه لغات البرمجة؟",
          options: ["Python", "HTML", "CSS", "جميع ما سبق"],
          correct: 0,
        },
      ],
    },
    {
      id: 4,
      title: "هياكل البيانات",
      duration: "30 دقيقة",
      type: "video",
      completed: false,
      unlocked: false,
      videoUrl: "/placeholder-video.mp4",
      description: "فهم وتطبيق المصفوفات والقوائم في البرمجة",
      thumbnail: "/placeholder.svg?height=200&width=300&text=هياكل+البيانات",
    },
    {
      id: 5,
      title: "الخوارزميات الأساسية",
      duration: "35 دقيقة",
      type: "video",
      completed: false,
      unlocked: false,
      videoUrl: "/placeholder-video.mp4",
      description: "تعلم الخوارزميات الأساسية وتطبيقها",
      thumbnail: "/placeholder.svg?height=200&width=300&text=الخوارزميات",
    },
  ]

  const currentLessonData = lessons[currentLesson]

  // Video viewer state
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [notes, setNotes] = useState("")
  
  // Discussion state
  const [comments, setComments] = useState([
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
    }
  ])
  const [newComment, setNewComment] = useState("")
  const [replyText, setReplyText] = useState("")
  const [replyingTo, setReplyingTo] = useState<number | null>(null)

  const handleLessonComplete = () => {
    // Mark lesson as completed and unlock next lesson
    // TODO: Send to backend
    console.log("Lesson completed:", currentLessonData.id)
  }

  const openVideoViewer = (lesson: any) => {
    setCurrentVideoLesson(lesson)
    setShowVideoViewer(true)
    setIsPlaying(false)
    setCurrentTime(0)
  }

  const closeVideoViewer = () => {
    setShowVideoViewer(false)
    setCurrentVideoLesson(null)
    setIsPlaying(false)
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const addComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        author: "د. أحمد محمد",
        content: newComment,
        timestamp: "الآن",
        avatar: "/placeholder-user.jpg",
        replies: []
      }
      setComments([comment, ...comments])
      setNewComment("")
    }
  }

  const addReply = (commentId: number) => {
    if (replyText.trim()) {
      const reply = {
        id: Date.now(),
        author: "د. أحمد محمد",
        content: replyText,
        timestamp: "الآن",
        avatar: "/placeholder-user.jpg"
      }
      
      setComments(comments.map(comment => 
        comment.id === commentId 
          ? { ...comment, replies: [...comment.replies, reply] }
          : comment
      ))
      setReplyText("")
      setReplyingTo(null)
    }
  }

  const TestComponent = ({ lesson }: { lesson: any }) => {
    const [answers, setAnswers] = useState<number[]>([])
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = () => {
      setSubmitted(true)
      // TODO: Send answers to backend
      console.log("Test answers:", answers)
    }

    return (
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">{lesson.title}</h3>

        {lesson.questions.map((q: any, index: number) => (
          <Card key={index} className="border-0 shadow-lg">
            <CardContent className="p-6">
              <h4 className="text-lg font-bold text-gray-800 mb-4">
                السؤال {index + 1}: {q.question}
              </h4>

              <div className="space-y-3">
                {q.options.map((option: string, optionIndex: number) => (
                  <label
                    key={optionIndex}
                    className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                      answers[index] === optionIndex
                        ? "border-pink-500 bg-pink-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={optionIndex}
                      onChange={() => {
                        const newAnswers = [...answers]
                        newAnswers[index] = optionIndex
                        setAnswers(newAnswers)
                      }}
                      className="ml-3 text-pink-600 focus:ring-pink-500"
                      disabled={submitted}
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>

              {submitted && (
                <div
                  className={`mt-4 p-3 rounded-lg ${
                    answers[index] === q.correct ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                  }`}
                >
                  {answers[index] === q.correct
                    ? "إجابة صحيحة!"
                    : `إجابة خاطئة. الإجابة الصحيحة: ${q.options[q.correct]}`}
                </div>
              )}
            </CardContent>
          </Card>
        ))}

        {!submitted && (
          <Button
            onClick={handleSubmit}
            disabled={answers.length !== lesson.questions.length}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
          >
            إرسال الإجابات
          </Button>
        )}

        {submitted && (
          <Button
            onClick={() => {
              handleLessonComplete()
              setShowTest(false)
            }}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
          >
            متابعة إلى الدرس التالي
          </Button>
        )}
      </div>
    )
  }

  // Video Viewer Component
  const VideoViewer = () => {
    if (!currentVideoLesson) return null

    return (
      <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" dir="rtl">
        <div className="bg-white rounded-lg w-full max-w-7xl h-full max-h-[90vh] flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-4 space-x-reverse">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{currentVideoLesson.title}</h2>
                <p className="text-sm text-gray-600">{course.instructor}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={closeVideoViewer}
              className="hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* Video Player */}
            <div className="flex-1 flex flex-col">
              <div className="bg-black relative">
                <div className="aspect-video relative">
                  <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                    <img
                      src={currentVideoLesson.thumbnail || "/placeholder.svg"}
                      alt={currentVideoLesson.title}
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

                      <span className="text-white text-sm">5:30 / {currentVideoLesson.duration}</span>

                      <div className="flex-1">
                        <Progress value={30} className="h-1" />
                      </div>

                      <Button
                        onClick={() => setIsPlaying(!isPlaying)}
                        variant="ghost"
                        size="sm"
                        className="text-white hover:bg-white/20"
                      >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Area */}
              <div className="flex-1 bg-white overflow-y-auto">
                <div className="p-6">
                  {/* Lesson Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
                        <Bookmark className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex-1 text-right">
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentVideoLesson.title}</h2>
                      <p className="text-gray-600 mb-4">{currentVideoLesson.description}</p>
                      <div className="flex items-center space-x-4 space-x-reverse">
                        <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span>{currentVideoLesson.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
                          <Play className="w-4 h-4" />
                          <span>فيديو عالي الجودة</span>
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/80 backdrop-blur-sm shadow-lg border-b border-purple-100"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 ml-2" />
                العودة للوحة التحكم
              </Button>
              <div>
                <h1 className="text-xl font-bold text-gray-800">{course.title}</h1>
                <p className="text-gray-600">{course.instructor}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                الدرس {currentLesson + 1} من {course.totalLessons}
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Lessons Sidebar */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
            <Card className="border-0 shadow-lg sticky top-8">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <BookOpen className="w-5 h-5 ml-2" />
                  محتوى الدورة
                </h3>

                <div className="space-y-2">
                  {lessons.map((lesson, index) => (
                    <motion.div
                      key={lesson.id}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => {
                        if (lesson.unlocked) {
                          if (lesson.type === "video") {
                            openVideoViewer(lesson)
                          } else {
                            setCurrentLesson(index)
                          }
                        }
                      }}
                      className={`p-3 rounded-lg cursor-pointer transition-all duration-300 ${
                        currentLesson === index
                          ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white"
                          : lesson.unlocked
                            ? "bg-gray-50 hover:bg-gray-100"
                            : "bg-gray-100 opacity-50 cursor-not-allowed"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          {lesson.completed ? (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          ) : lesson.unlocked ? (
                            lesson.type === "test" ? (
                              <FileText className="w-5 h-5" />
                            ) : (
                              <Play className="w-5 h-5" />
                            )
                          ) : (
                            <Lock className="w-5 h-5" />
                          )}
                          <div>
                            <p className="font-medium text-sm">{lesson.title}</p>
                            <p className="text-xs opacity-75 flex items-center">
                              <Clock className="w-3 h-3 ml-1" />
                              {lesson.duration}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Main Content */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-3">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                {currentLessonData.type === "test" ? (
                  <TestComponent lesson={currentLessonData} />
                ) : (
                  <div className="space-y-6">
                    {/* Video Player */}
                    <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center text-white">
                          <Play className="w-16 h-16 mx-auto mb-4 opacity-80" />
                          <p className="text-lg">مشغل الفيديو</p>
                          <p className="text-sm opacity-75">سيتم تشغيل الفيديو هنا</p>
                        </div>
                      </div>
                    </div>

                    {/* Lesson Info */}
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">{currentLessonData.title}</h2>
                      <div className="flex items-center space-x-4 text-gray-600">
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 ml-1" />
                          {currentLessonData.duration}
                        </span>
                        <span className="flex items-center">
                          <Play className="w-4 h-4 ml-1" />
                          فيديو
                        </span>
                      </div>
                    </div>

                    {/* Lesson Description */}
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="font-bold text-gray-800 mb-2">وصف الدرس</h3>
                      <p className="text-gray-600 leading-relaxed">
                        في هذا الدرس سنتعلم الأساسيات المهمة في {currentLessonData.title}. سنغطي المفاهيم الأساسية
                        والتطبيقات العملية مع أمثلة واضحة ومفصلة.
                      </p>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-between pt-6 border-t">
                      <Button
                        variant="outline"
                        disabled={currentLesson === 0}
                        onClick={() => setCurrentLesson(currentLesson - 1)}
                      >
                        <ArrowRight className="w-4 h-4 ml-2" />
                        الدرس السابق
                      </Button>

                      <Button
                        onClick={handleLessonComplete}
                        className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                      >
                        {currentLessonData.completed ? "مراجعة مكتملة" : "إكمال الدرس"}
                        <CheckCircle className="w-4 h-4 mr-2" />
                      </Button>

                      <Button
                        variant="outline"
                        disabled={currentLesson === lessons.length - 1 || !lessons[currentLesson + 1]?.unlocked}
                        onClick={() => setCurrentLesson(currentLesson + 1)}
                      >
                        الدرس التالي
                        <ArrowLeft className="w-4 h-4 mr-2" />
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Video Viewer Modal */}
      {showVideoViewer && <VideoViewer />}
    </div>
  )
}
