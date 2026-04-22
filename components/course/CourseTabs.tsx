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
          className="grid w-full grid-cols-3 bg-gradient-to-br from-[#dbe1e3]/40 via-[#dbe1e3]/35 to-[#dbe1e3]/40 backdrop-blur-3xl border border-white/40 rounded-lg p-1 shadow-2xl ring-1 ring-white/20 dark:from-zinc-800/70 dark:via-zinc-800/60 dark:to-zinc-800/70 dark:border-white/10 dark:ring-white/10"
          dir="rtl"
        >
          <TabsTrigger
            value="overview"
            className="px-1.5 sm:px-3 text-xs sm:text-sm whitespace-normal leading-tight data-[state=active]:bg-white data-[state=active]:shadow-sm text-right text-[#873b6f] data-[state=active]:text-[#873b6f] dark:text-[#d4a5cf] dark:data-[state=active]:bg-card dark:data-[state=active]:text-[#e891a8]"
          >
            نظرة عامة
          </TabsTrigger>
          <TabsTrigger
            value="outcomes"
            className="px-1.5 sm:px-3 text-xs sm:text-sm whitespace-normal leading-tight data-[state=active]:bg-white data-[state=active]:shadow-sm text-right text-[#873b6f] data-[state=active]:text-[#873b6f] dark:text-[#d4a5cf] dark:data-[state=active]:bg-card dark:data-[state=active]:text-[#e891a8]"
          >
            مخرجات التعلم
          </TabsTrigger>
          <TabsTrigger
            value="faq"
            className="px-1.5 sm:px-3 text-xs sm:text-sm whitespace-normal leading-tight data-[state=active]:bg-white data-[state=active]:shadow-sm text-right text-[#873b6f] data-[state=active]:text-[#873b6f] dark:text-[#d4a5cf] dark:data-[state=active]:bg-card dark:data-[state=active]:text-[#e891a8]"
          >
            الأسئلة
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="mt-2 space-y-8">
          {/* Course Description - First Section */}
          <Card className="shadow-lg border-gray-200 bg-white dark:border-border dark:bg-card">
            <CardHeader dir="rtl" className="pb-1 pt-3">
              <CardTitle className="text-xl text-right" style={{ color: '#873b6f' }}>
                وصف الدورة
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-1 pb-4" dir="rtl">
              <div className="prose prose-gray max-w-none dark:prose-invert">
                <p className={`text-gray-700 leading-relaxed whitespace-pre-line text-right font-medium dark:text-zinc-200 ${
                  !showFullDescription ? "line-clamp-2" : ""
                }`} style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                  {course.description}
                </p>
                {course.description && course.description.length > 100 && (
                  <Button
                    variant="ghost"
                    onClick={() => setShowFullDescription(!showFullDescription)}
                    className="mt-2 px-1 py-0.5 h-auto transition-colors duration-300 text-right"
                    style={{ color: '#873b6f' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#6d2f5a';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#873b6f';
                    }}
                  >
                    {showFullDescription ? "عرض أقل" : "عرض المزيد"}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Course Curriculum - Second Section */}
          {course.modules && course.modules.length > 0 && (
            <Card className="shadow-lg border-gray-200 bg-white dark:border-border dark:bg-card">
              <CardHeader
                className="bg-gradient-to-br from-[#dbe1e3]/40 via-[#dbe1e3]/35 to-[#dbe1e3]/40 backdrop-blur-3xl border-b border-white/40 py-3 shadow-lg ring-1 ring-white/20 dark:from-zinc-800/70 dark:via-zinc-800/60 dark:to-zinc-800/70 dark:border-white/10 dark:ring-white/10"
                dir="rtl"
              >
                <div className="flex items-center justify-between">
                  <div className="text-right">
                    <CardTitle className="text-lg" style={{ color: '#873b6f' }}>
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
                    className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-sm transition-all duration-200 dark:border-border"
                    dir="rtl"
                  >
                    <div
                      className="p-3 bg-gradient-to-br from-[#dbe1e3]/35 via-[#dbe1e3]/30 to-[#dbe1e3]/35 backdrop-blur-2xl border-b border-white/30 dark:from-zinc-800/80 dark:via-zinc-800/70 dark:to-zinc-800/80 dark:border-b dark:border-white/10"
                      dir="rtl"
                    >
                      <div className="flex items-center justify-between gap-2 sm:gap-4 lg:gap-24">
                        <div
                          className="flex items-center space-x-2 space-x-reverse flex-1 cursor-pointer"
                          onClick={() => toggleModule(module.id)}
                          dir="rtl"
                        >
                          <div className="w-6 h-6 rounded-md bg-[#dbe1e3] flex items-center justify-center text-gray-900 text-xs font-bold flex-shrink-0 dark:bg-zinc-600 dark:text-zinc-100">
                            {index + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-gray-900 text-sm sm:text-base leading-tight dark:text-zinc-100">
                              {module.title}
                            </h4>
                          </div>
                          {hasFreePreview && (
                            <span className="text-xs sm:text-sm text-green-600 font-semibold flex-shrink-0">
                              تجربة مجانية
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <span className="text-sm text-gray-600 font-medium dark:text-white">
                            {module.lessons.length} دروس
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleModule(module.id)}
                            className="p-1 h-7 w-7 hover:bg-gray-100 transition-colors duration-200 flex-shrink-0 dark:hover:bg-zinc-800"
                          >
                            {expandedModules.has(module.id) ? (
                              <ChevronUp className="w-4 h-4 text-gray-600 dark:text-white" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-gray-600 dark:text-white" />
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Module Description */}
                    {module.description && (
                      <div className="px-3 py-2 border-b border-gray-100 dark:border-border">
                      <p className="text-gray-600 text-xs leading-relaxed line-clamp-1 font-medium dark:text-white" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                        {module.description}
                      </p>
                      </div>
                    )}

                    {/* Lessons Section */}
                    {expandedModules.has(module.id) && (
                      <div className="bg-white dark:bg-card">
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
                                      <Play className="w-4 h-4 text-yellow-600" />
                                    );
                                  case "ATTACHMENT":
                                    return (
                                      <FileText className="w-4 h-4 text-yellow-600" />
                                    );
                                  default:
                                    return (
                                      <Lock className="w-4 h-4 text-gray-400 dark:text-white" />
                                    );
                                }
                              }
                              return <Lock className="w-4 h-4 text-gray-400 dark:text-white" />;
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
                                    ? "bg-gradient-to-r from-yellow-50/60 to-amber-50/40 border-yellow-200/60 hover:border-yellow-300 cursor-pointer"
                                    : "bg-white border-gray-200/50 hover:border-gray-300 dark:bg-card dark:border-zinc-600/50 dark:hover:border-zinc-500"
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
                                    className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-medium flex-shrink-0 ${
                                      isClickable
                                        ? "bg-yellow-100 text-yellow-700"
                                        : "bg-[#dbe1e3] text-gray-900 dark:bg-zinc-600 dark:text-zinc-100"
                                    }`}
                                  >
                                    {lessonIndex + 1}
                                  </div>
                                  <div className="flex items-center space-x-1.5 space-x-reverse flex-shrink-0">
                                    {getLessonIcon()}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center space-x-1.5 space-x-reverse">
                                      <h5 className="font-medium text-gray-900 text-sm sm:text-base leading-tight truncate dark:text-zinc-100">
                                        {lesson.title}
                                      </h5>
                                      {isClickable && (
                                        <span className="text-[10px] text-yellow-700 font-medium flex-shrink-0">
                                          معاينة
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-1.5 space-x-reverse flex-shrink-0">
                                  {lesson.duration != null && lesson.duration >= 0 && (
                                    <div className="flex items-center space-x-1 space-x-reverse text-xs text-gray-500 dark:text-white">
                                      <Clock className="w-3.5 h-3.5" />
                                      <span>
                                        {Math.round(lesson.duration)} دقيقة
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
          <Card className="shadow-lg border-gray-200 bg-white dark:border-border dark:bg-card">
            <CardHeader
              className="bg-gradient-to-br from-[#dbe1e3]/40 via-[#dbe1e3]/35 to-[#dbe1e3]/40 backdrop-blur-3xl border-b border-white/40 shadow-lg ring-1 ring-white/20 dark:from-zinc-800/70 dark:via-zinc-800/60 dark:to-zinc-800/70 dark:border-white/10 dark:ring-white/10"
              dir="rtl"
            >
              <CardTitle className="flex items-center space-x-2 space-x-reverse text-xl text-right" style={{ color: '#873b6f' }}>
                <Target className="w-5 h-5 text-gray-700 dark:text-zinc-300" />
                <span>ما ستتعلمه في هذه الدورة</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6" dir="rtl">
              <div className="grid md:grid-cols-2 gap-4">
                {course.learningPoints?.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 space-x-reverse p-3 rounded-lg hover:bg-gradient-to-br hover:from-[#dbe1e3]/35 hover:via-[#dbe1e3]/30 hover:to-[#dbe1e3]/35 hover:backdrop-blur-2xl transition-all duration-300"
                    dir="rtl"
                  >
                    <CheckCircle className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0 dark:text-zinc-300" />
                  <span className="text-gray-700 text-right leading-relaxed font-medium dark:text-zinc-200" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                    {item}
                  </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>


          {/* Requirements */}
          {course.requirements && course.requirements.length > 0 && (
            <Card className="shadow-lg border-gray-200 bg-white dark:border-border dark:bg-card">
              <CardHeader dir="rtl">
                <CardTitle className="text-xl text-gray-900 text-right dark:text-zinc-100">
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
                      <div className="w-2 h-2 bg-gray-700 rounded-full mt-2 flex-shrink-0 dark:bg-zinc-300"></div>
                      <span className="text-gray-700 text-right leading-relaxed font-medium dark:text-zinc-200" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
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
            <Card className="shadow-lg border-gray-200 bg-white dark:border-border dark:bg-card">
              <CardHeader dir="rtl">
                <CardTitle className="text-xl text-right" style={{ color: '#873b6f' }}>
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
                      <Users className="w-5 h-5 text-gray-700 mt-0.5 flex-shrink-0 dark:text-zinc-300" />
                      <span className="text-gray-700 text-right leading-relaxed font-medium dark:text-zinc-200" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                        {audience}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Learning Outcomes Tab */}
        <TabsContent value="outcomes" className="mt-8">
          <Card className="shadow-lg border-gray-200 bg-white dark:border-border dark:bg-card">
            <CardHeader
              className="bg-gradient-to-br from-[#dbe1e3]/40 via-[#dbe1e3]/35 to-[#dbe1e3]/40 backdrop-blur-3xl border-b border-white/40 shadow-lg ring-1 ring-white/20 dark:from-zinc-800/70 dark:via-zinc-800/60 dark:to-zinc-800/70 dark:border-white/10 dark:ring-white/10"
              dir="rtl"
            >
              <CardTitle className="text-xl text-right" style={{ color: '#873b6f' }}>
                مخرجات التعلم
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6" dir="rtl">
              {course.learningPoints && course.learningPoints.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {course.learningPoints.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start space-x-3 space-x-reverse p-3 rounded-lg hover:bg-gradient-to-br hover:from-[#dbe1e3]/35 hover:via-[#dbe1e3]/30 hover:to-[#dbe1e3]/35 hover:backdrop-blur-2xl transition-colors duration-300"
                      dir="rtl"
                    >
                      <CheckCircle className="w-5 h-5 text-[#fbbf24] mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-right leading-relaxed font-medium dark:text-zinc-200" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 font-medium dark:text-zinc-400" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد مخرجات تعلم متاحة</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* FAQ Tab */}
        <TabsContent value="faq" className="mt-8">
          {course.faqs && course.faqs.length > 0 && (
            <Card className="shadow-lg border-gray-200 bg-white dark:border-border dark:bg-card">
              <CardHeader
                className="bg-gradient-to-br from-[#dbe1e3]/40 via-[#dbe1e3]/35 to-[#dbe1e3]/40 backdrop-blur-3xl border-b border-white/40 shadow-lg ring-1 ring-white/20 dark:from-zinc-800/70 dark:via-zinc-800/60 dark:to-zinc-800/70 dark:border-white/10 dark:ring-white/10"
                dir="rtl"
              >
                <CardTitle className="text-xl text-right" style={{ color: '#873b6f' }}>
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
                    className="border-b border-gray-200 pb-4 last:border-b-0 text-right dark:border-border"
                    dir="rtl"
                  >
                    <h4 className="font-semibold mb-2 text-right leading-relaxed" style={{ color: '#873b6f' }}>
                      {faq.question}
                    </h4>
                <p className="text-gray-700 text-right leading-relaxed font-medium dark:text-zinc-200" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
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
