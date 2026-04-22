"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Check } from "lucide-react";
import {
  BaseQuestionTypeProps,
  QuizQuestionWithFiles,
} from "./BaseQuestionType";
import QuestionContent from "./QuestionContent";
import { OptionContentType, QuestionType } from "@/types/course";

export default function TrueFalseQuestion({
  questionData,
  onDataChange,
  isEditing = false,
}: BaseQuestionTypeProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Initialize default options if not editing
  useEffect(() => {
    if (
      !isEditing &&
      (!questionData.options || questionData.options.length === 0)
    ) {
      const defaultOptions: QuizQuestionWithFiles["options"] = [
        {
          id: "true-option",
          order: 1,
          optionContentType: OptionContentType.TEXT,
          optionText: "صح",
          optionImage: "",
          isCorrect: false,
          questionId: "",
          createdAt: "",
          updatedAt: "",
        },
        {
          id: "false-option",
          order: 2,
          optionContentType: OptionContentType.TEXT,
          optionText: "خطأ",
          optionImage: "",
          isCorrect: false,
          questionId: "",
          createdAt: "",
          updatedAt: "",
        },
      ];

      onDataChange({ options: defaultOptions });
    }
  }, [isEditing, questionData.options, onDataChange]);

  const handleCorrectAnswerChange = (isTrue: boolean) => {
    const updatedOptions = [...(questionData.options || [])];
    if (updatedOptions.length >= 2) {
      updatedOptions[0] = { ...updatedOptions[0], isCorrect: isTrue };
      updatedOptions[1] = { ...updatedOptions[1], isCorrect: !isTrue };
      onDataChange({ options: updatedOptions });
    }
  };

  const getCurrentAnswer = () => {
    const options = questionData.options || [];
    if (options.length >= 2) {
      return options[0].isCorrect;
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Label>سؤال صح أم خطأ</Label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-gray-600 hover:text-gray-800"
              >
                {showAdvanced ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
              <span className="text-sm text-gray-500">
                {showAdvanced ? "إخفاء" : "إظهار"} الإعدادات المتقدمة
              </span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <QuestionContent
            questionData={questionData}
            onDataChange={onDataChange}
          />

          {/* True/False Answer Selection */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 dark:text-zinc-100">الإجابة الصحيحة</h4>
            <div className="flex gap-4">
              <Button
                type="button"
                variant={getCurrentAnswer() === true ? "default" : "outline"}
                onClick={() => handleCorrectAnswerChange(true)}
                className={`flex-1 py-3 ${
                  getCurrentAnswer() === true
                    ? "bg-green-600 text-white"
                    : "border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                }`}
              >
                {getCurrentAnswer() === true && (
                  <Check className="w-4 h-4 mr-2" />
                )}
                صح
              </Button>
              <Button
                type="button"
                variant={getCurrentAnswer() === false ? "default" : "outline"}
                onClick={() => handleCorrectAnswerChange(false)}
                className={`flex-1 py-3 ${
                  getCurrentAnswer() === false
                    ? "bg-red-600 text-white"
                    : "border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                }`}
              >
                {getCurrentAnswer() === false && (
                  <Check className="w-4 h-4 mr-2" />
                )}
                خطأ
              </Button>
            </div>
            <p className="text-xs text-gray-500 text-center dark:text-zinc-400">
              اختر الإجابة الصحيحة للسؤال
            </p>
          </div>

          {showAdvanced && (
            <div className="border-t pt-4 space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-zinc-100">إعدادات متقدمة</h4>

              <div>
                <Label htmlFor="feedback">التعليق العام</Label>
                <Textarea
                  id="feedback"
                  placeholder="تعليق عام على السؤال (اختياري)"
                  value={questionData.feedback || ""}
                  onChange={(e) => onDataChange({ feedback: e.target.value })}
                  dir="rtl"
                  rows={2}
                  className="border-2 border-gray-200 focus:border-[#c44c6b] mt-1"
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
