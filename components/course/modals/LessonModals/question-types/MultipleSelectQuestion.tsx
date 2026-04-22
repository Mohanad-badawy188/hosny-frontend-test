"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Eye, EyeOff } from "lucide-react";
import {
  BaseQuestionTypeProps,
  QuizQuestionWithFiles,
} from "./BaseQuestionType";
import QuestionContent from "./QuestionContent";
import OptionsManager from "./OptionsManager";
import { OptionContentType, QuestionType } from "@/types/course";

export default function MultipleSelectQuestion({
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
          id: "1",
          order: 1,
          optionContentType: OptionContentType.TEXT,
          optionText: "",
          optionImage: "",
          isCorrect: false,
          questionId: "",
          createdAt: "",
          updatedAt: "",
        },
        {
          id: "2",
          order: 2,
          optionContentType: OptionContentType.TEXT,
          optionText: "",
          optionImage: "",
          isCorrect: false,
          questionId: "",
          createdAt: "",
          updatedAt: "",
        },
        {
          id: "3",
          order: 3,
          optionContentType: OptionContentType.TEXT,
          optionText: "",
          optionImage: "",
          isCorrect: false,
          questionId: "",
          createdAt: "",
          updatedAt: "",
        },
        {
          id: "4",
          order: 4,
          optionContentType: OptionContentType.TEXT,
          optionText: "",
          optionImage: "",
          isCorrect: false,
          questionId: "",
          createdAt: "",
          updatedAt: "",
        },
      ];

      onDataChange({
        options: defaultOptions,
        allowMultiple: true,
      });
    }
  }, [isEditing, questionData.options, onDataChange]);

  const handleOptionsChange = (options: QuizQuestionWithFiles["options"]) => {
    onDataChange({ options });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Label>سؤال اختيار متعدد</Label>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <QuestionContent
            questionData={questionData as QuizQuestionWithFiles}
            onDataChange={onDataChange}
          />

          <OptionsManager
            options={questionData.options || []}
            onOptionsChange={handleOptionsChange}
            questionType={QuestionType.MULTIPLE_SELECT}
            allowMultipleCorrect={true}
          />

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
