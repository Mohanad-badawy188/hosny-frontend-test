"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Target,
  CheckCircle,
  Users,
  Play,
  Star,
  MoreHorizontal,
  ThumbsUp,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Clock,
  Lock,
  Eye,
  HelpCircle,
  FileText,
  File,
} from "lucide-react";
import { Course, Lesson } from "@/types/course";
import VideoPreviewModal from "./modals/VideoPreviewModal";
import QuizPreviewModal from "./modals/QuizPreviewModal";
import AttachmentPreviewModal from "./modals/AttachmentPreviewModal";
import { formatLessonDuration } from "../helpers/formatHours";

interface CourseTabsProps {
  course: Course;
}

export default function CourseTabs({ course }: CourseTabsProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [expandedModules, setExpandedModules] = useState<Set<string>>(
    new Set()
  );
  const [previewModal, setPreviewModal] = useState<{
    show: boolean;
    lesson: Lesson | null;
    type: "video" | "quiz" | "attachment" | null;
  }>({ show: false, lesson: null, type: null });

  const toggleModule = (moduleId: string) => {
    const newExpandedModules = new Set(expandedModules);
    if (newExpandedModules.has(moduleId)) {
      newExpandedModules.delete(moduleId);
    } else {
      newExpandedModules.add(moduleId);
    }
    setExpandedModules(newExpandedModules);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}س ${mins}د`;
    }
    return `${mins}د`;
  };

  const handlePreviewClick = (lesson: Lesson) => {
    if (lesson.isPreview) {
      let modalType: "video" | "quiz" | "attachment" | null = null;

      switch (lesson.type) {
        case "VIDEO":
          modalType = "video";
          break;
        case "QUIZ":
          modalType = "quiz";
          break;
        case "ATTACHMENT":
          modalType = "attachment";
          break;
        default:
          return;
      }

      setPreviewModal({ show: true, lesson, type: modalType });
    }
  };

  const closePreviewModal = () => {
    setPreviewModal({ show: false, lesson: null, type: null });
  };

  return (
    <div>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList
          className="grid w-full grid-cols-2 bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 border border-[#c44c6b]/20 rounded-lg p-1"
          dir="rtl"
        >
          <TabsTrigger
            value="overview"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-[#c44c6b] text-right"
          >
            نظرة عامة
          </TabsTrigger>
          <TabsTrigger
            value="faq"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-[#c44c6b] text-right"
          >
            الأسئلة
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="mt-8 space-y-8">
          {/* Course Description - First Section */}
          <Card className="shadow-lg border-gray-200 bg-white">
            <CardHeader dir="rtl" className="pb-2">
              <CardTitle className="text-xl text-gray-900 text-right">
                وصف الدورة
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-1" dir="rtl">
              <div className="prose prose-gray max-w-none">
                <p className={`text-gray-700 leading-relaxed whitespace-pre-line text-right ${
                  !showFullDescription ? "line-clamp-2" : ""
                }`}>
                  {course.description}
                </p>
                {course.description && course.description.length > 100 && (
                  <Button
                    variant="ghost"
                    onClick={() => setShowFullDescription(!showFullDescription)}
                    className="mt-4 p-0 h-auto text-[#c44c6b] hover:text-[#ad445f] transition-colors duration-300 text-right"
                  >
                    {showFullDescription ? "عرض أقل" : "عرض المزيد"}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Course Curriculum - Second Section */}
          {course.modules && course.modules.length > 0 && (
            <Card className="shadow-lg border-gray-200 bg-white">
              <CardHeader
                className="bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 border-b border-[#c44c6b]/20 py-3"
                dir="rtl"
              >
                <div className="flex items-center justify-between">
                  <div className="text-right">
                    <CardTitle className="text-lg text-gray-900">
                      محتوى الدورة
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 space-y-2" dir="rtl">
                {course.modules.map((module, index) => {
                  const hasFreePreview = module.lessons?.some(lesson => lesson.isPreview);
                  
                  return (
                  <div
                    key={module.id}
                    className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-sm transition-all duration-200"
                    dir="rtl"
                  >
                    <div
                      className="p-3 bg-gradient-to-r from-[#c44c6b]/5 to-[#ad445f]/5 border-b border-gray-200"
                      dir="rtl"
                    >
                      <div className="flex items-center justify-between gap-24">
                        <div
                          className="flex items-center space-x-2 space-x-reverse flex-1 cursor-pointer"
                          onClick={() => toggleModule(module.id)}
                          dir="rtl"
                        >
                          <div className="text-[#c44c6b] text-xs font-bold flex-shrink-0">
                            {index + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-gray-900 text-base leading-tight">
                              {module.title}
                            </h4>
                          </div>
                          {hasFreePreview && (
                            <span className="text-sm text-green-600 font-semibold flex-shrink-0">
                              تجربة مجانية
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <span className="text-sm text-gray-600 font-medium">
                            {module.lessons.length} درس
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleModule(module.id)}
                            className="p-1 h-7 w-7 hover:bg-gray-100 transition-colors duration-200 flex-shrink-0"
                          >
                            {expandedModules.has(module.id) ? (
                              <ChevronUp className="w-4 h-4 text-gray-600" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-gray-600" />
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Module Description */}
                    {module.description && (
                      <div className="px-3 py-2 border-b border-gray-100">
                        <p className="text-gray-600 text-xs leading-relaxed line-clamp-1">
                          {module.description}
                        </p>
                      </div>
                    )}

                    {/* Lessons Section */}
                    {expandedModules.has(module.id) && (
                      <div className="bg-white">
                        <div className="p-2 space-y-1.5">
                          {module.lessons.map((lesson, lessonIndex) => {
                            const isPreview = lesson.isPreview;
                            const isClickable =
                              isPreview &&
                              (lesson.type === "VIDEO" ||
                                lesson.type === "ATTACHMENT");

                            const getLessonIcon = () => {
                              if (isPreview && lesson.type !== "QUIZ") {
                                switch (lesson.type) {
                                  case "VIDEO":
                                    return (
                                      <Play className="w-4 h-4 text-emerald-600" />
                                    );
                                  case "ATTACHMENT":
                                    return (
                                      <FileText className="w-4 h-4 text-emerald-600" />
                                    );
                                  default:
                                    return (
                                      <Lock className="w-4 h-4 text-gray-400" />
                                    );
                                }
                              }
                              return <Lock className="w-4 h-4 text-gray-400" />;
                            };

                            const getPreviewText = () => {
                              switch (lesson.type) {
                                case "VIDEO":
                                  return "معاينة فيديو مجانية";
                                case "ATTACHMENT":
                                  return "معاينة مرفق مجاني";
                                default:
                                  return "معاينة مجانية";
                              }
                            };

                            return (
                              <div
                                key={lesson.id}
                                className={`flex items-center justify-between p-2.5 rounded-md border transition-all duration-200 ${
                                  isClickable
                                    ? "bg-gradient-to-r from-emerald-50/50 to-blue-50/50 border-emerald-200/50 hover:border-emerald-300 cursor-pointer"
                                    : "bg-white border-gray-200/50 hover:border-[#c44c6b]/30"
                                }`}
                                dir="rtl"
                                onClick={() => {
                                  if (lesson.type !== "QUIZ") {
                                    handlePreviewClick(lesson);
                                  }
                                }}
                              >
                                <div className="flex items-center space-x-2.5 space-x-reverse flex-1 min-w-0">
                                  <div
                                    className={`text-[10px] font-medium flex-shrink-0 ${
                                      isClickable
                                        ? "text-emerald-600"
                                        : "text-gray-600"
                                    }`}
                                  >
                                    {lessonIndex + 1}
                                  </div>
                                  <div className="flex items-center space-x-1.5 space-x-reverse flex-shrink-0">
                                    {getLessonIcon()}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center space-x-1.5 space-x-reverse">
                                      <h5 className="font-medium text-gray-900 text-base leading-tight truncate">
                                        {lesson.title}
                                      </h5>
                                      {isClickable && (
                                        <span className="text-[10px] text-emerald-600 font-medium flex-shrink-0">
                                          معاينة
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-1.5 space-x-reverse flex-shrink-0">
                                  {lesson.duration && (
                                    <div className="flex items-center space-x-1 space-x-reverse text-xs text-gray-500">
                                      <Clock className="w-3.5 h-3.5" />
                                      <span>
                                        {Math.round(lesson.duration / 60)} ساعة
                                      </span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                  );
                })}
              </CardContent>
            </Card>
          )}

          {/* What You'll Learn */}
          <Card className="shadow-lg border-gray-200 bg-white">
            <CardHeader
              className="bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 border-b border-[#c44c6b]/20"
              dir="rtl"
            >
              <CardTitle className="flex items-center space-x-2 space-x-reverse text-xl text-gray-900 text-right">
                <Target className="w-5 h-5 text-[#c44c6b]" />
                <span>ما ستتعلمه في هذه الدورة</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6" dir="rtl">
              <div className="grid md:grid-cols-2 gap-4">
                {course.learningPoints?.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 space-x-reverse p-3 rounded-lg hover:bg-gradient-to-r hover:from-[#c44c6b]/5 hover:to-[#ad445f]/5 transition-colors duration-300"
                    dir="rtl"
                  >
                    <CheckCircle className="w-5 h-5 text-[#c44c6b] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-right leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>


          {/* Requirements */}
          {course.requirements && course.requirements.length > 0 && (
            <Card className="shadow-lg border-gray-200 bg-white">
              <CardHeader dir="rtl">
                <CardTitle className="text-xl text-gray-900 text-right">
                  المتطلبات
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6" dir="rtl">
                <ul className="space-y-3">
                  {course.requirements?.map((requirement, index) => (
                    <li
                      key={index}
                      className="flex items-start space-x-3 space-x-reverse"
                      dir="rtl"
                    >
                      <div className="w-2 h-2 bg-[#c44c6b] rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700 text-right leading-relaxed">
                        {requirement}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Target Audience */}
          {course.targetAudience && course.targetAudience.length > 0 && (
            <Card className="shadow-lg border-gray-200 bg-white">
              <CardHeader dir="rtl">
                <CardTitle className="text-xl text-gray-900 text-right">
                  الجمهور المستهدف
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6" dir="rtl">
                <ul className="space-y-3">
                  {course.targetAudience?.map((audience, index) => (
                    <li
                      key={index}
                      className="flex items-start space-x-3 space-x-reverse"
                      dir="rtl"
                    >
                      <Users className="w-5 h-5 text-[#ad445f] mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-right leading-relaxed">
                        {audience}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* FAQ Tab */}
        <TabsContent value="faq" className="mt-8">
          {course.faqs && course.faqs.length > 0 && (
            <Card className="shadow-lg border-gray-200 bg-white">
              <CardHeader
                className="bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 border-b border-[#c44c6b]/20"
                dir="rtl"
              >
                <CardTitle className="text-xl text-gray-900 text-right">
                  الأسئلة الشائعة
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6" dir="rtl">
                {[
                  {
                    question: "هل هناك شهادة إتمام؟",
                    answer:
                      "نعم، ستحصل على شهادة إتمام معتمدة بمجرد إنهائك لجميع دروس الدورة بنجاح.",
                  },
                  {
                    question: "ما هي سياسة الاسترداد؟",
                    answer:
                      "نوفر ضمان استرداد المال لمدة 3 يوم من تاريخ الشراء إذا لم تكن راضياً عن المحتوى.",
                  },
                  ...(course.faqs || []),
                ].map((faq, index) => (
                  <div
                    key={index}
                    className="border-b border-gray-200 pb-4 last:border-b-0 text-right"
                    dir="rtl"
                  >
                    <h4 className="font-semibold text-gray-900 mb-2 text-right leading-relaxed">
                      {faq.question}
                    </h4>
                    <p className="text-gray-700 text-right leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Preview Modals */}
      {previewModal.type === "video" && (
        <VideoPreviewModal
          show={previewModal.show}
          onClose={closePreviewModal}
          lesson={previewModal.lesson}
        />
      )}

      {previewModal.type === "quiz" && (
        <QuizPreviewModal
          show={previewModal.show}
          onClose={closePreviewModal}
          lesson={previewModal.lesson}
        />
      )}

      {previewModal.type === "attachment" && (
        <AttachmentPreviewModal
          show={previewModal.show}
          onClose={closePreviewModal}
          lesson={previewModal.lesson}
        />
      )}
    </div>
  );
}
