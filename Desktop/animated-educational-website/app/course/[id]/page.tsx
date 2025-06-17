"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Play, Lock, CheckCircle, Clock, FileText, ArrowLeft, ArrowRight, BookOpen } from "lucide-react"
import { useParams } from "next/navigation"

export default function CoursePage() {
  const params = useParams()
  const [currentLesson, setCurrentLesson] = useState(0)
  const [showTest, setShowTest] = useState(false)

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
    },
    {
      id: 2,
      title: "أساسيات البرمجة",
      duration: "25 دقيقة",
      type: "video",
      completed: true,
      unlocked: true,
      videoUrl: "/placeholder-video.mp4",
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
    },
    {
      id: 5,
      title: "الخوارزميات الأساسية",
      duration: "35 دقيقة",
      type: "video",
      completed: false,
      unlocked: false,
      videoUrl: "/placeholder-video.mp4",
    },
  ]

  const currentLessonData = lessons[currentLesson]

  const handleLessonComplete = () => {
    // Mark lesson as completed and unlock next lesson
    // TODO: Send to backend
    console.log("Lesson completed:", currentLessonData.id)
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
                      onClick={() => lesson.unlocked && setCurrentLesson(index)}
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
    </div>
  )
}
