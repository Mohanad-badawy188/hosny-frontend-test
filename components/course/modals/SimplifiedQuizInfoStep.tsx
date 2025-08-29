"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, FileQuestion, Crown } from "lucide-react";
import type { QuizFormData } from "./AddQuizModal";

interface SimplifiedQuizInfoStepProps {
  quizData: QuizFormData;
  setQuizData: (quizData: QuizFormData) => void;
}

export default function SimplifiedQuizInfoStep({
  quizData,
  setQuizData,
}: SimplifiedQuizInfoStepProps) {
  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-6">
        <div className="flex items-center justify-center gap-3 mb-3">
          <FileQuestion className="w-8 h-8 text-purple-600" />
          <h3 className="text-2xl font-bold text-purple-900">إعداد الاختبار</h3>
        </div>
        <p className="text-purple-700 text-center">
          أدخل المعلومات الأساسية للاختبار الخاص بك
        </p>
      </div>

      {/* Quiz Basic Info */}
      <Card className="border-2 border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
            <FileQuestion className="w-5 h-5 text-purple-600" />
            معلومات الاختبار
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="quiz-title" className="text-base font-medium">
              عنوان الاختبار *
            </Label>
            <Input
              id="quiz-title"
              placeholder="مثال: اختبار الوحدة الأولى"
              value={quizData.title}
              onChange={(e) =>
                setQuizData({ ...quizData, title: e.target.value })
              }
              className="border-2 border-gray-200 focus:border-purple-500 text-lg py-3"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="quiz-description" className="text-base font-medium">
              وصف الاختبار
            </Label>
            <Textarea
              id="quiz-description"
              placeholder="وصف مختصر للاختبار وما يغطيه من مواضيع"
              value={quizData.description}
              onChange={(e) =>
                setQuizData({ ...quizData, description: e.target.value })
              }
              rows={4}
              className="border-2 border-gray-200 focus:border-purple-500"
            />
          </div>

          {/* Time Limit */}
          <div className="space-y-2">
            <Label
              htmlFor="time-limit"
              className="text-base font-medium flex items-center gap-2"
            >
              <Clock className="w-4 h-4 text-blue-600" />
              الحد الزمني (دقيقة)
            </Label>
            <Input
              id="time-limit"
              type="number"
              min="5"
              max="180"
              placeholder="30"
              value={quizData.timeLimit || ""}
              onChange={(e) =>
                setQuizData({
                  ...quizData,
                  timeLimit: parseInt(e.target.value) || undefined,
                })
              }
              className="border-2 border-gray-200 focus:border-blue-500 w-32"
            />
            <p className="text-sm text-gray-600">
              اتركه فارغاً إذا كنت لا تريد حد زمني
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Preview Setting */}
      <Card className="border-2 border-yellow-200 bg-yellow-50">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-yellow-600" />
                <Label className="text-lg font-medium text-yellow-800">
                  اختبار مجاني
                </Label>
              </div>
              <p className="text-yellow-700">
                السماح للطلاب بأخذ هذا الاختبار مجاناً قبل شراء الكورس
              </p>
            </div>
            <div className="mr-4">
              <Switch
                checked={quizData.isPreview}
                onCheckedChange={(checked) =>
                  setQuizData({ ...quizData, isPreview: checked })
                }
                className="data-[state=checked]:bg-yellow-600"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Step Hint */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-800 text-center">
          <strong>الخطوة التالية:</strong> إضافة الأسئلة والخيارات
        </p>
      </div>
    </div>
  );
}




