"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Eye, EyeOff } from "lucide-react";
import {
  BaseQuestionTypeProps,
  QuizQuestionWithFiles,
} from "./BaseQuestionType";
import QuestionContent from "./QuestionContent";
import { OptionContentType } from "@/types/course";

export default function FillInTheBlankQuestion({
  questionData,
  onDataChange,
  isEditing = false,
}: BaseQuestionTypeProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Initialize default option if not editing or no options exist
  useEffect(() => {
    if (
      !isEditing &&
      (!questionData.options || questionData.options.length === 0)
    ) {
      const defaultOption: QuizQuestionWithFiles["options"][0] = {
        id: "correct-answer",
        order: 1,
        optionContentType: OptionContentType.TEXT,
        optionText: "",
        optionImage: "",
        isCorrect: true,
        questionId: "",
        createdAt: "",
        updatedAt: "",
      };

      onDataChange({ options: [defaultOption] });
    }
  }, [isEditing, questionData.options, onDataChange]);

  const handleCorrectAnswerChange = (value: string) => {
    const updatedOptions = [...(questionData.options || [])];
    if (updatedOptions.length === 0) {
      updatedOptions.push({
        id: "correct-answer",
        order: 1,
        optionContentType: OptionContentType.TEXT,
        optionText: value,
        optionImage: "",
        isCorrect: true,
        questionId: "",
        createdAt: "",
        updatedAt: "",
      });
    } else {
      updatedOptions[0] = {
        ...updatedOptions[0],
        optionText: value,
        isCorrect: true,
      };
    }
    onDataChange({ options: updatedOptions });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Label>سؤال املأ الفراغات</Label>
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
            questionData={questionData as QuizQuestionWithFiles}
            onDataChange={onDataChange}
          />

          {/* Correct Answer Input */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 dark:text-zinc-100">الإجابة الصحيحة</h4>
            <div>
              <Label htmlFor="correct-answer">النص الصحيح</Label>
              <Input
                id="correct-answer"
                placeholder="أدخل الإجابة الصحيحة"
                value={questionData.options?.[0]?.optionText || ""}
                onChange={(e) => handleCorrectAnswerChange(e.target.value)}
                dir="rtl"
                className="border-2 border-gray-200 focus:border-[#c44c6b] mt-1"
              />
              <p className="text-xs text-gray-500 mt-1 dark:text-zinc-400">
                هذا هو النص الذي سيُعتبر إجابة صحيحة للسؤال
              </p>
            </div>
          </div>

          {/* Fill in the blank specific settings */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 dark:text-zinc-100">
              إعدادات الإجابة النصية
            </h4>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Switch
                checked={questionData.caseSensitive || false}
                onCheckedChange={(checked) =>
                  onDataChange({ caseSensitive: checked })
                }
              />
              <Label>حساس لحالة الأحرف</Label>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Switch
                checked={questionData.exactMatch || false}
                onCheckedChange={(checked) =>
                  onDataChange({ exactMatch: checked })
                }
              />
              <Label>مطابقة تامة</Label>
            </div>
          </div>

          {showAdvanced && (
            <div className="border-t pt-4 space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-zinc-100">إعدادات متقدمة</h4>

              <div>
                <Label htmlFor="explanation">الشرح العام</Label>
                <Textarea
                  id="explanation"
                  placeholder="شرح عام على السؤال (اختياري)"
                  value={questionData.explanation || ""}
                  onChange={(e) =>
                    onDataChange({ explanation: e.target.value })
                  }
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
