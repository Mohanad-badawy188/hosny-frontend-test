"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Save, X } from "lucide-react";
import { QuestionType, QuestionContentType } from "@/types/course";
import {
  getQuestionTypeComponent,
  isQuestionTypeSupported,
  QuizQuestionWithFiles,
} from "./question-types";

interface ImprovedQuestionEditorProps {
  question?: QuizQuestionWithFiles;
  questionType: QuestionType;
  onSave: (question: Partial<QuizQuestionWithFiles>) => void;
  onCancel: () => void;
}

export default function ImprovedQuestionEditor({
  question,
  questionType,
  onSave,
  onCancel,
}: ImprovedQuestionEditorProps) {
  const [formData, setFormData] = useState<Partial<QuizQuestionWithFiles>>({
    type: questionType,
    order: question?.order || 1,
    points: question?.points || 2,
    questionContentType:
      question?.questionContentType || QuestionContentType.TEXT,
    questionText: question?.questionText || "",
    questionImage: question?.questionImage || "",
    explanation: question?.explanation || "",
    hint: question?.hint || "",
    options: question?.options || [],
    ...question,
  });

  // Get the appropriate question type component
  const QuestionTypeComponent = getQuestionTypeComponent(questionType);

  // Handle data changes from child components
  const handleDataChange = (newData: Partial<QuizQuestionWithFiles>) => {
    setFormData((prev) => ({ ...prev, ...newData }));
  };

  // Check if question type is supported
  if (!isQuestionTypeSupported(questionType)) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center py-12">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            نوع السؤال غير مدعوم
          </h3>
          <p className="text-gray-600 mb-4">
            نوع السؤال "{questionType}" غير متاح حالياً
          </p>
          <Button variant="outline" onClick={onCancel}>
            <X className="w-4 h-4 mr-2" />
            إلغاء
          </Button>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    // Basic validation
    if (
      !formData.questionText &&
      formData.questionContentType === QuestionContentType.TEXT
    ) {
      alert("يرجى إدخال نص السؤال");
      return;
    }

    if (
      !formData.questionImage &&
      formData.questionContentType === QuestionContentType.IMAGE
    ) {
      alert("يرجى اختيار صورة للسؤال");
      return;
    }

    if (
      [
        QuestionType.MULTIPLE_CHOICE,
        QuestionType.MULTIPLE_SELECT,
        QuestionType.TRUE_FALSE,
      ].includes(formData.type!) &&
      !formData.options?.some((opt) => opt.isCorrect)
    ) {
      alert("يرجى اختيار إجابة صحيحة واحدة على الأقل");
      return;
    }

    onSave(formData);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900">
          {question ? "تعديل السؤال" : "إضافة سؤال جديد"}
        </h3>
      </div>

      {/* Render the appropriate question type component */}
      {QuestionTypeComponent && (
        <QuestionTypeComponent
          questionData={formData as QuizQuestionWithFiles}
          onDataChange={handleDataChange}
          isEditing={!!question}
        />
      )}

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={onCancel} className="px-8">
          <X className="w-4 h-4 ml-2" />
          إلغاء
        </Button>
        <Button
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 px-8"
        >
          <Save className="w-4 h-4 ml-2" />
          {question ? "حفظ التعديلات" : "إضافة السؤال"}
        </Button>
      </div>
    </div>
  );
}
