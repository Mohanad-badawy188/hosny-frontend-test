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
} from "lucide-react";
import { Course } from "@/types/course";

interface CourseTabsProps {
  course: Course;
}

export default function CourseTabs({ course }: CourseTabsProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [expandedModules, setExpandedModules] = useState<Set<string>>(
    new Set()
  );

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

  return (
    <div>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList
          className="grid w-full grid-cols-3 bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 border border-[#c44c6b]/20 rounded-lg p-1"
          dir="rtl"
        >
          <TabsTrigger
            value="overview"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-[#c44c6b] text-right"
          >
            نظرة عامة
          </TabsTrigger>
          <TabsTrigger
            value="curriculum"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-[#c44c6b] text-right"
          >
            المنهج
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
          {/* Course Rating */}
          <Card className="shadow-lg border-gray-200 bg-white">
            <CardHeader dir="rtl">
              <CardTitle className="text-xl text-gray-900 text-right">
                تقييم الدورة
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6" dir="rtl">
              <div className="flex items-center justify-center space-x-4 space-x-reverse">
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    {course.rating}
                  </div>
                  <div className="flex items-center justify-center space-x-1 space-x-reverse mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-amber-400 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 text-center">
                    {course.ratingCount} تقييم
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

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

          {/* Course Description */}
          <Card className="shadow-lg border-gray-200 bg-white">
            <CardHeader dir="rtl">
              <CardTitle className="text-xl text-gray-900 text-right">
                وصف الدورة
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6" dir="rtl">
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line text-right">
                  {showFullDescription
                    ? course.description
                    : course.description?.substring(0, 500) + "..."}
                </p>
                <Button
                  variant="ghost"
                  onClick={() => setShowFullDescription(!showFullDescription)}
                  className="mt-4 p-0 h-auto text-[#c44c6b] hover:text-[#ad445f] transition-colors duration-300 text-right"
                >
                  {showFullDescription ? "عرض أقل" : "عرض المزيد"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Requirements */}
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

          {/* Target Audience */}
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
        </TabsContent>

        {/* Curriculum Tab */}
        <TabsContent value="curriculum" className="mt-8">
          <Card className="shadow-lg border-gray-200 bg-white">
            <CardHeader
              className="bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 border-b border-[#c44c6b]/20"
              dir="rtl"
            >
              <div className="flex items-center justify-between">
                <div className="text-right">
                  <CardTitle className="text-xl text-gray-900">
                    محتوى الدورة
                  </CardTitle>
                  <p className="text-gray-600">
                    {course.modules.length} وحدات • {course.lessonsCount} درس •{" "}
                    {course.duration} من المحتوى
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4" dir="rtl">
              {course.modules.map((module, index) => (
                <div
                  key={module.id}
                  className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-all duration-300"
                  dir="rtl"
                >
                  <div
                    className="p-4 bg-gray-50 border-b border-gray-200"
                    dir="rtl"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className="flex items-center space-x-3 space-x-reverse flex-1 cursor-pointer"
                        onClick={() => toggleModule(module.id)}
                        dir="rtl"
                      >
                        <div className="w-8 h-8 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white rounded-full flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 leading-relaxed text-lg">
                            {module.title}
                          </h4>
                          <p className="text-sm text-gray-600 leading-relaxed mt-1">
                            {module.lessons.length} دروس
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleModule(module.id)}
                        className="p-2 hover:bg-gray-100 transition-colors duration-200"
                      >
                        {expandedModules.has(module.id) ? (
                          <ChevronUp className="w-5 h-5 text-gray-600" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-600" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Module Description */}
                  <div className="p-4 border-b border-gray-100">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {module.description}
                    </p>
                  </div>

                  {/* Lessons Section */}
                  {expandedModules.has(module.id) && (
                    <div className="bg-gray-50">
                      <div className="p-4 space-y-3">
                        {module.lessons.map((lesson, lessonIndex) => (
                          <div
                            key={lesson.id}
                            className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 hover:border-[#c44c6b]/30 transition-all duration-200"
                            dir="rtl"
                          >
                            <div className="flex items-center space-x-3 space-x-reverse flex-1">
                              <div className="w-6 h-6 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center text-xs font-medium">
                                {lessonIndex + 1}
                              </div>
                              <div className="flex-1">
                                <h5 className="font-medium text-gray-900 text-sm leading-relaxed">
                                  {lesson.title}
                                </h5>
                                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                                  {lesson.description}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2 space-x-reverse">
                              <div className="flex items-center space-x-1 space-x-reverse text-xs text-gray-500">
                                <Clock className="w-3 h-3" />
                                <span>
                                  {formatDuration(
                                    Math.round(lesson.duration * 60)
                                  )}
                                </span>
                              </div>
                              <Lock className="w-4 h-4 text-gray-400" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* FAQ Tab */}
        <TabsContent value="faq" className="mt-8">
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
                  question: "هل يمكنني الوصول للدورة مدى الحياة؟",
                  answer:
                    "نعم، بمجرد شرائك للدورة ستحصل على وصول مدى الحياة لجميع المحتويات والتحديثات المستقبلية.",
                },
                {
                  question: "هل هناك شهادة إتمام؟",
                  answer:
                    "نعم، ستحصل على شهادة إتمام معتمدة بمجرد إنهائك لجميع دروس الدورة بنجاح.",
                },
                {
                  question: "ما هي سياسة الاسترداد؟",
                  answer:
                    "نوفر ضمان استرداد المال لمدة 30 يوم من تاريخ الشراء إذا لم تكن راضياً عن المحتوى.",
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
        </TabsContent>
      </Tabs>
    </div>
  );
}
