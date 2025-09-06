"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Image as ImageIcon, X, Type } from "lucide-react";
import { QuizQuestionWithFiles } from "./BaseQuestionType";
import { QuestionContentType } from "@/types/course";

interface QuestionContentProps {
  questionData: QuizQuestionWithFiles;
  onDataChange: (data: Partial<QuizQuestionWithFiles>) => void;
}

export default function QuestionContent({
  questionData,
  onDataChange,
}: QuestionContentProps) {
  const handleContentTypeChange = (contentType: QuestionContentType) => {
    onDataChange({
      questionContentType: contentType,
      // Clear opposite content type
      ...(contentType === QuestionContentType.TEXT
        ? { questionImage: "", questionImageFile: undefined }
        : { questionText: "" }),
    });
  };

  return (
    <div className="space-y-4">
      {/* Content Type Buttons */}
      <div className="flex gap-2">
        <Button
          type="button"
          variant={
            questionData.questionContentType === QuestionContentType.TEXT
              ? "default"
              : "outline"
          }
          size="sm"
          onClick={() => handleContentTypeChange(QuestionContentType.TEXT)}
          className={`${
            questionData.questionContentType === QuestionContentType.TEXT
              ? "bg-blue-600 text-white"
              : "border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
          }`}
        >
          <Type className="w-4 h-4 mr-1" />
          نص
        </Button>
        <Button
          type="button"
          variant={
            questionData.questionContentType === QuestionContentType.IMAGE
              ? "default"
              : "outline"
          }
          size="sm"
          onClick={() => handleContentTypeChange(QuestionContentType.IMAGE)}
          className={`${
            questionData.questionContentType === QuestionContentType.IMAGE
              ? "bg-green-600 text-white"
              : "border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
          }`}
        >
          <ImageIcon className="w-4 h-4 mr-1" />
          صورة
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <Label htmlFor="question-text">نص السؤال</Label>
          {questionData.questionContentType === QuestionContentType.TEXT ? (
            <Textarea
              id="question-text"
              placeholder="أدخل نص السؤال"
              value={questionData.questionText || ""}
              onChange={(e) => onDataChange({ questionText: e.target.value })}
              dir="rtl"
              rows={6}
              className="border-2 border-gray-200 focus:border-[#c44c6b] mt-1"
            />
          ) : (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center mt-1">
              {questionData.questionImage ? (
                <div className="relative">
                  <img
                    src={questionData.questionImage}
                    alt="صورة السؤال"
                    className="w-full h-48 object-contain rounded-lg border-2 border-gray-200 mb-2"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      onDataChange({
                        questionImage: "",
                        questionImageFile: undefined,
                      })
                    }
                    className="absolute top-1 right-1 bg-red-500 text-white hover:bg-red-600 p-1 h-auto"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              ) : (
                <>
                  <ImageIcon className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm text-gray-500 mb-2">اختر صورة للسؤال</p>
                </>
              )}
              <Input
                type="file"
                accept="image/*"
                className="mt-2"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    // Store as blob URL temporarily - will upload to S3 on final submission
                    const imageUrl = URL.createObjectURL(file);
                    onDataChange({
                      questionImage: imageUrl,
                      questionImageFile: file,
                    });
                  }
                }}
              />
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="explanation">الشرح</Label>
            <Textarea
              id="explanation"
              placeholder="شرح السؤال (اختياري)"
              value={questionData.explanation || ""}
              onChange={(e) => onDataChange({ explanation: e.target.value })}
              dir="rtl"
              rows={6}
              className="border-2 border-gray-200 focus:border-[#c44c6b] mt-1"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
