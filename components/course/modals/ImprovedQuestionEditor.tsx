"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Save,
  X,
  Image as ImageIcon,
  Type,
  Plus,
  Trash2,
  Award,
  FileText,
} from "lucide-react";
import {
  QuizQuestion,
  QuestionOption,
  QuestionType,
  ContentType,
} from "@/types/course";

interface ImprovedQuestionEditorProps {
  question?: QuizQuestion;
  questionType: QuestionType;
  onSave: (question: Partial<QuizQuestion>) => void;
  onCancel: () => void;
}

const questionTypeLabels: Record<QuestionType, string> = {
  MULTIPLE_CHOICE: "اختيار من متعدد",
  MULTIPLE_SELECT: "اختيار متعدد",
  TRUE_FALSE: "صح أم خطأ",
  FILL_IN_THE_BLANK: "املأ الفراغات",
  MATCHING: "مطابقة",
  ORDERING: "ترتيب",
  NUMERIC: "إدخال رقمي",
  RATING_SCALE: "مقياس التقييم",
  SHORT_ANSWER: "إجابة قصيرة",
  LONG_ANSWER: "إجابة مطولة",
  HOTSPOT: "نقطة ساخنة",
  CLASSIFICATION: "تصنيف",
  DRAG_AND_DROP: "سحب وإفلات",
  SLIDER: "شريط تمرير",
  DRAWING: "رسم",
  AUDIO_RESPONSE: "إجابة صوتية",
  VIDEO_RESPONSE: "إجابة فيديو",
};

export default function ImprovedQuestionEditor({
  question,
  questionType,
  onSave,
  onCancel,
}: ImprovedQuestionEditorProps) {
  const [formData, setFormData] = useState<Partial<QuizQuestion>>({
    type: questionType,
    order: question?.order || 1,
    points: question?.points || 2,
    questionContentType: question?.questionContentType || "TEXT",
    questionText: question?.questionText || "",
    questionImage: question?.questionImage || "",
    explanation: question?.explanation || "",
    feedback: question?.feedback || "",
    options: question?.options || getDefaultOptions(questionType),
    ...question,
  });

  function getDefaultOptions(type: QuestionType): QuestionOption[] {
    switch (type) {
      case "MULTIPLE_CHOICE":
      case "MULTIPLE_SELECT":
        return [
          {
            id: "1",
            order: 1,
            optionContentType: "TEXT",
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
            optionContentType: "TEXT",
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
            optionContentType: "TEXT",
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
            optionContentType: "TEXT",
            optionText: "",
            optionImage: "",
            isCorrect: false,
            questionId: "",
            createdAt: "",
            updatedAt: "",
          },
        ];
      case "TRUE_FALSE":
        return [
          {
            id: "1",
            order: 1,
            optionContentType: "TEXT",
            optionText: "صح",
            optionImage: "",
            isCorrect: false,
            questionId: "",
            createdAt: "",
            updatedAt: "",
          },
          {
            id: "2",
            order: 2,
            optionContentType: "TEXT",
            optionText: "خطأ",
            optionImage: "",
            isCorrect: false,
            questionId: "",
            createdAt: "",
            updatedAt: "",
          },
        ];
      default:
        return [];
    }
  }

  const addOption = () => {
    const newOption: Partial<QuestionOption> = {
      id: `option-${Date.now()}`,
      order: formData.options!.length + 1,
      optionContentType: "TEXT",
      optionText: "",
      optionImage: "",
      isCorrect: false,
      feedback: "",
    };

    setFormData({
      ...formData,
      options: [...(formData.options || []), newOption as QuestionOption],
    });
  };

  const updateOption = (
    index: number,
    field: keyof QuestionOption,
    value: any
  ) => {
    const updatedOptions = [...(formData.options || [])];
    updatedOptions[index] = { ...updatedOptions[index], [field]: value };
    setFormData({ ...formData, options: updatedOptions });
  };

  const removeOption = (index: number) => {
    const updatedOptions =
      formData.options?.filter((_, i) => i !== index) || [];
    setFormData({ ...formData, options: updatedOptions });
  };

  const handleSave = () => {
    if (!formData.questionText && formData.questionContentType === "TEXT") {
      alert("يرجى إدخال نص السؤال");
      return;
    }

    if (
      ["MULTIPLE_CHOICE", "MULTIPLE_SELECT", "TRUE_FALSE"].includes(
        formData.type!
      ) &&
      !formData.options?.some((opt) => opt.isCorrect)
    ) {
      alert("يرجى اختيار إجابة صحيحة واحدة على الأقل");
      return;
    }

    onSave(formData);
  };

  const needsOptions = [
    "MULTIPLE_CHOICE",
    "MULTIPLE_SELECT",
    "TRUE_FALSE",
    "MATCHING",
    "ORDERING",
  ].includes(questionType);

  return (
    <div className="max-w-4xl mx-auto space-y-6" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-center justify-center gap-3 mb-2">
          <FileText className="w-6 h-6 text-blue-600" />
          <h3 className="text-xl font-bold text-blue-900">
            {question ? "تعديل السؤال" : "إضافة سؤال جديد"}
          </h3>
        </div>
        <div className="flex justify-center">
          <Badge
            variant="outline"
            className="bg-blue-100 text-blue-800 border-blue-200"
          >
            {questionTypeLabels[questionType]}
          </Badge>
        </div>
      </div>

      {/* Question Content */}
      <Card className="border-2 border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg text-gray-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            محتوى السؤال
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Content Type Toggle */}
          <div className="bg-gray-50 rounded-lg p-4">
            <Label className="text-base font-medium mb-3 block">
              نوع محتوى السؤال
            </Label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, questionContentType: "TEXT" })
                }
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-colors ${
                  formData.questionContentType === "TEXT"
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                }`}
              >
                <Type className="w-4 h-4" />
                نص
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, questionContentType: "IMAGE" })
                }
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-colors ${
                  formData.questionContentType === "IMAGE"
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                صورة
              </button>
            </div>
          </div>

          {/* Question Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              {formData.questionContentType === "TEXT" ? (
                <div className="space-y-2">
                  <Label
                    htmlFor="question-text"
                    className="text-base font-medium"
                  >
                    نص السؤال *
                  </Label>
                  <Textarea
                    id="question-text"
                    placeholder="أدخل نص السؤال هنا..."
                    value={formData.questionText || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, questionText: e.target.value })
                    }
                    rows={4}
                    className="border-2 border-gray-200 focus:border-blue-500 text-lg"
                  />
                </div>
              ) : (
                <div className="space-y-2">
                  <Label className="text-base font-medium">صورة السؤال *</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <ImageIcon className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                    <p className="text-gray-600 mb-3">اختر صورة للسؤال</p>
                    <Input
                      type="file"
                      accept="image/*"
                      className="max-w-xs mx-auto"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setFormData({
                            ...formData,
                            questionImage: URL.createObjectURL(file),
                          });
                        }
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label
                  htmlFor="points"
                  className="text-base font-medium flex items-center gap-2"
                >
                  <Award className="w-4 h-4 text-yellow-600" />
                  النقاط
                </Label>
                <Input
                  id="points"
                  type="number"
                  min="1"
                  max="100"
                  value={formData.points}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      points: parseInt(e.target.value) || 1,
                    })
                  }
                  className="border-2 border-gray-200 focus:border-yellow-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="explanation" className="text-base font-medium">
                  الشرح (اختياري)
                </Label>
                <Textarea
                  id="explanation"
                  placeholder="شرح السؤال..."
                  value={formData.explanation || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, explanation: e.target.value })
                  }
                  rows={3}
                  className="border-2 border-gray-200 focus:border-green-500"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Options Section */}
      {needsOptions && (
        <Card className="border-2 border-gray-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg text-gray-900">الخيارات</CardTitle>
              {!["TRUE_FALSE"].includes(questionType) && (
                <Button
                  type="button"
                  onClick={addOption}
                  size="sm"
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Plus className="w-4 h-4 ml-2" />
                  إضافة خيار
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {formData.options?.map((option, index) => (
              <div
                key={option.id}
                className="bg-gray-50 rounded-lg p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="outline"
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                    >
                      {index + 1}
                    </Badge>
                    <div className="flex items-center gap-2">
                      {questionType === "MULTIPLE_CHOICE" ? (
                        <input
                          type="radio"
                          name="correct-answer"
                          checked={option.isCorrect}
                          onChange={() => {
                            const updatedOptions =
                              formData.options?.map((opt, i) => ({
                                ...opt,
                                isCorrect: i === index,
                              })) || [];
                            setFormData({
                              ...formData,
                              options: updatedOptions,
                            });
                          }}
                          className="w-4 h-4 text-green-600"
                        />
                      ) : (
                        <input
                          type="checkbox"
                          checked={option.isCorrect}
                          onChange={(e) =>
                            updateOption(index, "isCorrect", e.target.checked)
                          }
                          className="w-4 h-4 text-green-600"
                        />
                      )}
                      <span
                        className={`text-sm font-medium ${
                          option.isCorrect ? "text-green-700" : "text-gray-600"
                        }`}
                      >
                        {option.isCorrect ? "إجابة صحيحة" : "إجابة خاطئة"}
                      </span>
                    </div>
                  </div>

                  {!["TRUE_FALSE"].includes(questionType) && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeOption(index)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>

                {/* Content Type Selector */}
                <div className="mb-3">
                  <Label className="text-sm font-medium mb-2 block">
                    نوع المحتوى
                  </Label>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant={
                        option.optionContentType === "TEXT"
                          ? "default"
                          : "outline"
                      }
                      size="sm"
                      onClick={() =>
                        updateOption(index, "optionContentType", "TEXT")
                      }
                      className={`${
                        option.optionContentType === "TEXT"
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
                        option.optionContentType === "IMAGE"
                          ? "default"
                          : "outline"
                      }
                      size="sm"
                      onClick={() =>
                        updateOption(index, "optionContentType", "IMAGE")
                      }
                      className={`${
                        option.optionContentType === "IMAGE"
                          ? "bg-blue-600 text-white"
                          : "border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                      }`}
                    >
                      <ImageIcon className="w-4 h-4 mr-1" />
                      صورة
                    </Button>
                  </div>
                </div>

                {option.optionContentType === "TEXT" ? (
                  <Input
                    placeholder={`نص الخيار ${index + 1}`}
                    value={option.optionText || ""}
                    onChange={(e) =>
                      updateOption(index, "optionText", e.target.value)
                    }
                    className="border-2 border-gray-200 focus:border-blue-500"
                  />
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Input
                        placeholder="رابط الصورة أو قم بالرفع"
                        value={option.optionImage || ""}
                        onChange={(e) =>
                          updateOption(index, "optionImage", e.target.value)
                        }
                        dir="rtl"
                        className="border-2 border-gray-200 focus:border-blue-500"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const input = document.createElement("input");
                          input.type = "file";
                          input.accept = "image/*";
                          input.onchange = (e) => {
                            const file = (e.target as HTMLInputElement)
                              .files?.[0];
                            if (file) {
                              // For now, just create a URL for preview
                              // In production, you would upload to your server
                              const imageUrl = URL.createObjectURL(file);
                              updateOption(index, "optionImage", imageUrl);
                            }
                          };
                          input.click();
                        }}
                        className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                      >
                        <ImageIcon className="w-4 h-4" />
                      </Button>
                    </div>
                    {option.optionImage && (
                      <div className="relative">
                        <img
                          src={option.optionImage}
                          alt={`خيار ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg border-2 border-gray-200"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => updateOption(index, "optionImage", "")}
                          className="absolute top-1 right-1 bg-red-500 text-white hover:bg-red-600 p-1 h-auto"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                <Textarea
                  placeholder="تعليق على هذا الخيار (اختياري)"
                  value={option.feedback || ""}
                  onChange={(e) =>
                    updateOption(index, "feedback", e.target.value)
                  }
                  rows={2}
                  className="border-2 border-gray-200 focus:border-gray-400"
                />
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4">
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
