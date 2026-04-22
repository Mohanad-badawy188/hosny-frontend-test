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
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-6 dark:border-purple-800/40 dark:from-purple-950/30 dark:to-pink-950/20">
        <div className="flex items-center justify-center gap-3 mb-3">
          <FileQuestion className="w-8 h-8 text-purple-600" />
          <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-200">إعداد الاختبار</h3>
        </div>
        <p className="text-purple-700 text-center dark:text-purple-300">
          أدخل المعلومات الأساسية للاختبار الخاص بك
        </p>
      </div>

      {/* Quiz Basic Info */}
      <Card className="border-2 border-gray-200 dark:border-border dark:bg-card">
        <CardHeader>
          <CardTitle className="text-lg text-gray-900 flex items-center gap-2 dark:text-zinc-100">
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
              rows={3}
              className="border-2 border-gray-200 focus:border-purple-500"
            />
          </div>

          {/* Order */}
          <div className="space-y-2">
            <Label htmlFor="quiz-order" className="text-base font-medium">
              الترتيب
            </Label>
            <Input
              id="quiz-order"
              type="number"
              min="1"
              placeholder="1"
              value={quizData.order || ""}
              onChange={(e) =>
                setQuizData({
                  ...quizData,
                  order: parseInt(e.target.value) || undefined,
                })
              }
              className="border-2 border-gray-200 focus:border-purple-500 w-full"
              onKeyPress={(e) => {
                const char = String.fromCharCode(e.which);
                if (!/[0-9]/.test(char)) {
                  e.preventDefault();
                }
              }}
            />
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="quiz-notes" className="text-base font-medium">
              ملاحظات إضافية
            </Label>
            <Textarea
              id="quiz-notes"
              placeholder="ملاحظات إضافية للاختبار (اختياري)"
              value={quizData.notes || ""}
              onChange={(e) =>
                setQuizData({ ...quizData, notes: e.target.value })
              }
              rows={2}
              className="border-2 border-gray-200 focus:border-purple-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Preview Setting */}
      {/* <Card className="border-2 border-yellow-200 bg-yellow-50">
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
      </Card> */}

      {/* Next Step Hint */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 dark:border-blue-800/50 dark:bg-blue-950/30">
        <p className="text-blue-800 text-center dark:text-blue-200">
          <strong>الخطوة التالية:</strong> إضافة الأسئلة والخيارات
        </p>
      </div>
    </div>
  );
}
