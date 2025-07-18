"use client";

import {
  CheckCircle,
  Circle,
  Bookmark,
  Clock,
  Video,
  MessageSquare,
  Download,
  FileText,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lesson } from "@/types/course";
import VideoDiscussion from "./VideoDiscussion";

interface VideoContentProps {
  currentLesson: Lesson | null;
  videoComments: { [videoId: string]: any[] };
  onMarkComplete: () => void;
  onAddComment: (comment: string) => void;
  onAddReply: (commentId: number, reply: string) => void;
}

export default function VideoContent({
  currentLesson,
  videoComments,
  onMarkComplete,
  onAddComment,
  onAddReply,
}: VideoContentProps) {
  if (!currentLesson) return null;

  return (
    <div className="flex-1 bg-white shadow-lg">
      <div className="p-6">
        {/* Lesson Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center space-x-2 space-x-reverse">
            <Button
              onClick={onMarkComplete}
              variant={currentLesson.completed ? "default" : "outline"}
              size="sm"
              className={
                currentLesson.completed
                  ? "bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
                  : "border-gray-300"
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
            <Button
              variant="outline"
              size="sm"
              className="border-gray-300 bg-transparent"
            >
              <Bookmark className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex-1 text-right">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {currentLesson.title}
            </h2>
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
                <span>
                  {(videoComments[currentLesson.id] || []).length} تعليق
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="flex flex-row-reverse w-full bg-gray-100">
            <TabsTrigger
              value="overview"
              className="flex-1 data-[state=active]:bg-white data-[state=active]:text-[#c44c6b]"
            >
              نظرة عامة
            </TabsTrigger>
            <TabsTrigger
              value="notes"
              className="flex-1 data-[state=active]:bg-white data-[state=active]:text-[#c44c6b]"
            >
              ملاحظاتي
            </TabsTrigger>
            <TabsTrigger
              value="resources"
              className="flex-1 data-[state=active]:bg-white data-[state=active]:text-[#c44c6b]"
            >
              المواد
            </TabsTrigger>
            <TabsTrigger
              value="discussion"
              className="flex-1 data-[state=active]:bg-white data-[state=active]:text-[#c44c6b]"
            >
              النقاش
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="space-y-6">
              <Card className="border-gray-200 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 text-right">
                    ما ستتعلمه في هذا الدرس
                  </h3>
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
                <h3 className="text-lg font-bold text-gray-900 mb-4 text-right">
                  ملاحظاتي
                </h3>
                <Textarea
                  placeholder="اكتب ملاحظاتك هنا..."
                  rows={8}
                  className="border-gray-300 text-right"
                />
                <div className="flex justify-end mt-4">
                  <Button className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white">
                    حفظ الملاحظات
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resources" className="mt-6">
            <div className="space-y-4">
              <Card className="border-gray-200 shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-gray-300 bg-transparent"
                    >
                      <Download className="w-4 h-4 mr-1" />
                      تحميل
                    </Button>
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <FileText className="w-8 h-8 text-gray-600" />
                      <div className="text-right">
                        <h4 className="font-semibold text-gray-900">
                          ملف الكود المصدري
                        </h4>
                        <p className="text-sm text-gray-600">
                          أمثلة الكود المستخدمة في الدرس
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gray-200 shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-gray-300 bg-transparent"
                    >
                      <Download className="w-4 h-4 mr-1" />
                      تحميل
                    </Button>
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <BookOpen className="w-8 h-8 text-gray-600" />
                      <div className="text-right">
                        <h4 className="font-semibold text-gray-900">
                          مرجع سريع
                        </h4>
                        <p className="text-sm text-gray-600">
                          ملخص المفاهيم الأساسية
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="discussion" className="mt-6">
            <VideoDiscussion
              currentLesson={currentLesson}
              videoComments={videoComments}
              onAddComment={onAddComment}
              onAddReply={onAddReply}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
