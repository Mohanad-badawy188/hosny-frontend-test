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
} from "lucide-react";
import { Course } from "@/types/course";

interface CourseModule {
  id: number;
  title: string;
  lessons: number;
  duration: string;
  description: string;
  isPreview: boolean;
}

interface Review {
  id: number;
  user: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
}

interface CourseTabsProps {
  course: Course;
  modules: CourseModule[];
  reviews: Review[];
}

export default function CourseTabs({
  course,
  modules,
  reviews,
}: CourseTabsProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [showFullDescription, setShowFullDescription] = useState(false);

  return (
    <div className="mt-8">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList
          className="grid w-full grid-cols-4 bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 border border-[#c44c6b]/20 rounded-lg p-1"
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
            value="reviews"
            className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-[#c44c6b] text-right"
          >
            التقييمات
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
                {course.whatYouWillLearn?.map((item, index) => (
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
                    {modules.length} وحدات • {course.lessons} درس •{" "}
                    {course.duration} من المحتوى
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4" dir="rtl">
              {modules.map((module, index) => (
                <div
                  key={module.id}
                  className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-all duration-300"
                  dir="rtl"
                >
                  <div
                    className="p-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between"
                    dir="rtl"
                  >
                    <div
                      className="flex items-center space-x-3 space-x-reverse"
                      dir="rtl"
                    >
                      <div className="w-8 h-8 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 leading-relaxed text-lg">
                          {module.title}
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed mt-1">
                          {module.lessons} دروس • {module.duration}
                        </p>
                      </div>
                    </div>
                    {module.isPreview && (
                      <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
                        <Play className="w-3 h-3 ml-1" />
                        معاينة مجانية
                      </Badge>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {module.description}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reviews Tab */}
        <TabsContent value="reviews" className="mt-8 space-y-6">
          {/* Reviews Summary */}
          <Card className="shadow-lg border-gray-200 bg-white">
            <CardContent className="p-8" dir="rtl">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-center" dir="rtl">
                  <div className="text-5xl font-bold text-gray-900 mb-2">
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
                  <p className="text-gray-600 text-right">
                    {course.reviewsCount?.toLocaleString()} تقييم
                  </p>
                </div>
                <div className="space-y-2" dir="rtl">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <div
                      key={stars}
                      className="flex items-center space-x-3 space-x-reverse"
                      dir="rtl"
                    >
                      <span className="text-sm text-gray-600 w-8 text-right">
                        {stars} نجوم
                      </span>
                      <Progress
                        value={stars === 5 ? 85 : stars === 4 ? 12 : 3}
                        className="flex-1"
                      />
                      <span className="text-sm text-gray-600 w-8 text-right">
                        {stars === 5 ? "85%" : stars === 4 ? "12%" : "3%"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Individual Reviews */}
          <div className="space-y-6" dir="rtl">
            {reviews.map((review, index) => (
              <Card
                key={review.id}
                className="shadow-md border-gray-200 bg-white hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-6" dir="rtl">
                  <div
                    className="flex items-start space-x-4 space-x-reverse"
                    dir="rtl"
                  >
                    <Avatar>
                      <AvatarImage src={review.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                        {review.user.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1" dir="rtl">
                      <div
                        className="flex items-center justify-between mb-2"
                        dir="rtl"
                      >
                        <div dir="rtl">
                          <h4 className="font-semibold text-gray-900 text-right">
                            {review.user}
                          </h4>
                          <div
                            className="flex items-center space-x-1 space-x-reverse"
                            dir="rtl"
                          >
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? "text-amber-400 fill-current"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                            <span className="text-sm text-gray-500 ml-2 text-right">
                              {review.date}
                            </span>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                      <p
                        className="text-gray-700 mb-3 leading-relaxed text-right"
                        dir="rtl"
                      >
                        {review.comment}
                      </p>
                      <div
                        className="flex items-center space-x-4 space-x-reverse text-sm text-gray-500"
                        dir="rtl"
                      >
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-0 h-auto hover:text-blue-600 text-right"
                        >
                          <ThumbsUp className="w-4 h-4 mr-1" />
                          مفيد ({review.helpful})
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-0 h-auto hover:text-blue-600 text-right"
                        >
                          <MessageSquare className="w-4 h-4 mr-1" />
                          رد
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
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
                {
                  question: "هل يمكنني تحميل المحتوى للمشاهدة بدون إنترنت؟",
                  answer:
                    "نعم، يمكنك تحميل جميع الفيديوهات والمواد للمشاهدة بدون اتصال بالإنترنت.",
                },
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
