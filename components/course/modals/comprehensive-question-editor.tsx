"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Trash2,
  Image,
  FileAudio,
  FileVideo,
  Code,
  Eye,
  EyeOff,
  Save,
  X,
  Move,
  GripVertical,
} from "lucide-react";
import {
  QuizQuestion,
  QuestionOption,
  QuestionType,
  ContentType,
} from "@/types/course";

interface ComprehensiveQuestionEditorProps {
  question?: QuizQuestion;
  onSave: (question: Partial<QuizQuestion>) => void;
  onCancel: () => void;
}

const questionTypes: {
  value: QuestionType;
  label: string;
  description: string;
}[] = [
  {
    value: "MULTIPLE_CHOICE",
    label: "اختيار من متعدد",
    description: "إجابة واحدة صحيحة من عدة خيارات",
  },
  {
    value: "MULTIPLE_SELECT",
    label: "اختيار متعدد",
    description: "عدة إجابات صحيحة من عدة خيارات",
  },
  {
    value: "TRUE_FALSE",
    label: "صح أم خطأ",
    description: "سؤال بإجابة صح أو خطأ",
  },
  {
    value: "FILL_IN_THE_BLANK",
    label: "املأ الفراغات",
    description: "أكمل النص بالكلمات المناسبة",
  },
  { value: "MATCHING", label: "مطابقة", description: "ربط العناصر من قائمتين" },
  {
    value: "ORDERING",
    label: "ترتيب",
    description: "ترتيب العناصر بالتسلسل الصحيح",
  },
  { value: "NUMERIC", label: "إدخال رقمي", description: "إدخال إجابة رقمية" },
  {
    value: "RATING_SCALE",
    label: "مقياس التقييم",
    description: "تقييم على مقياس من 1 إلى 5",
  },
  {
    value: "SHORT_ANSWER",
    label: "إجابة قصيرة",
    description: "إجابة نصية قصيرة",
  },
  {
    value: "LONG_ANSWER",
    label: "إجابة مطولة",
    description: "إجابة نصية مفصلة",
  },
];

export default function ComprehensiveQuestionEditor({
  question,
  onSave,
  onCancel,
}: ComprehensiveQuestionEditorProps) {
  const [formData, setFormData] = useState<Partial<QuizQuestion>>({
    type: "MULTIPLE_CHOICE",
    order: 1,
    points: 2,
    questionContentType: "TEXT",
    questionText: "",
    questionImage: "",
    questionAudio: "",
    questionVideo: "",
    questionHtml: "",
    caseSensitive: false,
    exactMatch: false,
    allowMultiple: false,
    scaleMin: 1,
    scaleMax: 5,
    scaleStep: 1,
    minValue: 0,
    maxValue: 100,
    explanation: "",
    feedback: "",
    options: [],
    ...question,
  });

  const [showAdvanced, setShowAdvanced] = useState(false);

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

  const handleTypeChange = (type: QuestionType) => {
    let defaultOptions: Partial<QuestionOption>[] = [];

    switch (type) {
      case "MULTIPLE_CHOICE":
      case "MULTIPLE_SELECT":
        defaultOptions = [
          {
            id: "1",
            order: 1,
            optionContentType: "TEXT",
            optionText: "",
            isCorrect: false,
          },
          {
            id: "2",
            order: 2,
            optionContentType: "TEXT",
            optionText: "",
            isCorrect: false,
          },
          {
            id: "3",
            order: 3,
            optionContentType: "TEXT",
            optionText: "",
            isCorrect: false,
          },
          {
            id: "4",
            order: 4,
            optionContentType: "TEXT",
            optionText: "",
            isCorrect: false,
          },
        ];
        break;
      case "TRUE_FALSE":
        defaultOptions = [
          {
            id: "1",
            order: 1,
            optionContentType: "TEXT",
            optionText: "صح",
            isCorrect: false,
          },
          {
            id: "2",
            order: 2,
            optionContentType: "TEXT",
            optionText: "خطأ",
            isCorrect: false,
          },
        ];
        break;
      case "MATCHING":
        defaultOptions = [
          {
            id: "1",
            order: 1,
            optionContentType: "TEXT",
            optionText: "",
            matchingPair: "",
            isCorrect: true,
          },
          {
            id: "2",
            order: 2,
            optionContentType: "TEXT",
            optionText: "",
            matchingPair: "",
            isCorrect: true,
          },
        ];
        break;
      case "ORDERING":
        defaultOptions = [
          {
            id: "1",
            order: 1,
            optionContentType: "TEXT",
            optionText: "",
            correctPosition: 1,
            isCorrect: true,
          },
          {
            id: "2",
            order: 2,
            optionContentType: "TEXT",
            optionText: "",
            correctPosition: 2,
            isCorrect: true,
          },
        ];
        break;
    }

    setFormData({
      ...formData,
      type,
      options: defaultOptions as QuestionOption[],
      allowMultiple: type === "MULTIPLE_SELECT",
    });
  };

  const renderQuestionContent = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <Label htmlFor="question-text">نص السؤال</Label>
          {formData.questionContentType === "TEXT" ? (
            <Textarea
              id="question-text"
              placeholder="أدخل نص السؤال"
              value={formData.questionText || ""}
              onChange={(e) =>
                setFormData({ ...formData, questionText: e.target.value })
              }
              dir="rtl"
              rows={3}
              className="border-2 border-gray-200 focus:border-[#c44c6b] mt-1"
            />
          ) : (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center mt-1">
              <Image className="w-8 h-8 mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-500">اختر صورة للسؤال</p>
              <Input
                type="file"
                accept="image/*"
                className="mt-2"
                onChange={(e) => {
                  // Handle image upload
                  const file = e.target.files?.[0];
                  if (file) {
                    // TODO: Upload image and set URL
                    setFormData({
                      ...formData,
                      questionImage: URL.createObjectURL(file),
                    });
                  }
                }}
              />
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <Label>نوع المحتوى</Label>
            <Select
              value={formData.questionContentType}
              onValueChange={(value: ContentType) =>
                setFormData({ ...formData, questionContentType: value })
              }
            >
              <SelectTrigger className="border-2 border-gray-200 focus:border-[#c44c6b] mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="TEXT">نص</SelectItem>
                <SelectItem value="IMAGE">صورة</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="points">النقاط</Label>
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
              className="border-2 border-gray-200 focus:border-[#c44c6b] mt-1"
            />
          </div>
        </div>
      </div>

      {showAdvanced && (
        <div className="border-t pt-4 space-y-4">
          <h4 className="font-medium text-gray-900">محتوى إضافي</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="explanation">الشرح</Label>
              <Textarea
                id="explanation"
                placeholder="شرح السؤال (اختياري)"
                value={formData.explanation || ""}
                onChange={(e) =>
                  setFormData({ ...formData, explanation: e.target.value })
                }
                dir="rtl"
                rows={2}
                className="border-2 border-gray-200 focus:border-[#c44c6b] mt-1"
              />
            </div>

            <div>
              <Label htmlFor="feedback">التعليق العام</Label>
              <Textarea
                id="feedback"
                placeholder="تعليق عام على السؤال (اختياري)"
                value={formData.feedback || ""}
                onChange={(e) =>
                  setFormData({ ...formData, feedback: e.target.value })
                }
                dir="rtl"
                rows={2}
                className="border-2 border-gray-200 focus:border-[#c44c6b] mt-1"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderOptions = () => {
    if (
      ![
        "MULTIPLE_CHOICE",
        "MULTIPLE_SELECT",
        "TRUE_FALSE",
        "MATCHING",
        "ORDERING",
      ].includes(formData.type!)
    ) {
      return null;
    }

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>الخيارات</Label>
          {!["TRUE_FALSE"].includes(formData.type!) && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addOption}
              className="border-[#c44c6b] text-[#c44c6b] hover:bg-[#c44c6b] hover:text-white"
            >
              <Plus className="w-4 h-4 mr-1" />
              إضافة خيار
            </Button>
          )}
        </div>

        <div className="space-y-3">
          {formData.options?.map((option, index) => (
            <Card key={option.id} className="border-2 border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex items-center mt-1">
                    <GripVertical className="w-4 h-4 text-gray-400" />
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="px-2 py-1">
                        {index + 1}
                      </Badge>

                      {formData.type === "MULTIPLE_CHOICE" ? (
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
                          className="w-4 h-4 text-[#c44c6b]"
                        />
                      ) : (
                        <input
                          type="checkbox"
                          checked={option.isCorrect}
                          onChange={(e) =>
                            updateOption(index, "isCorrect", e.target.checked)
                          }
                          className="w-4 h-4 text-[#c44c6b]"
                        />
                      )}

                      <span className="text-sm text-gray-600">
                        {option.isCorrect ? "إجابة صحيحة" : "إجابة خاطئة"}
                      </span>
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
                              ? "bg-[#c44c6b] text-white"
                              : "border-[#c44c6b] text-[#c44c6b] hover:bg-[#c44c6b] hover:text-white"
                          }`}
                        >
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
                              ? "bg-[#c44c6b] text-white"
                              : "border-[#c44c6b] text-[#c44c6b] hover:bg-[#c44c6b] hover:text-white"
                          }`}
                        >
                          <Image className="w-4 h-4 mr-1" />
                          صورة
                        </Button>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      {option.optionContentType === "TEXT" ? (
                        <div className="flex-1">
                          <Input
                            placeholder={`الخيار ${index + 1}`}
                            value={option.optionText || ""}
                            onChange={(e) =>
                              updateOption(index, "optionText", e.target.value)
                            }
                            dir="rtl"
                            className="border-2 border-gray-200 focus:border-[#c44c6b]"
                          />
                        </div>
                      ) : (
                        <div className="flex-1">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Input
                                placeholder="رابط الصورة أو قم بالرفع"
                                value={option.optionImage || ""}
                                onChange={(e) =>
                                  updateOption(
                                    index,
                                    "optionImage",
                                    e.target.value
                                  )
                                }
                                dir="rtl"
                                className="border-2 border-gray-200 focus:border-[#c44c6b]"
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
                                      const imageUrl =
                                        URL.createObjectURL(file);
                                      updateOption(
                                        index,
                                        "optionImage",
                                        imageUrl
                                      );
                                    }
                                  };
                                  input.click();
                                }}
                                className="border-[#c44c6b] text-[#c44c6b] hover:bg-[#c44c6b] hover:text-white"
                              >
                                <Image className="w-4 h-4" />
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
                                  onClick={() =>
                                    updateOption(index, "optionImage", "")
                                  }
                                  className="absolute top-1 right-1 bg-red-500 text-white hover:bg-red-600 p-1 h-auto"
                                >
                                  <X className="w-3 h-3" />
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {formData.type === "MATCHING" && (
                        <div className="flex-1">
                          <Label className="text-sm font-medium mb-2 block">
                            المطابق
                          </Label>
                          <Input
                            placeholder="المطابق"
                            value={option.matchingPair || ""}
                            onChange={(e) =>
                              updateOption(
                                index,
                                "matchingPair",
                                e.target.value
                              )
                            }
                            dir="rtl"
                            className="border-2 border-gray-200 focus:border-[#c44c6b]"
                          />
                        </div>
                      )}

                      {formData.type === "ORDERING" && (
                        <div className="w-24">
                          <Input
                            type="number"
                            placeholder="الترتيب"
                            value={option.correctPosition || ""}
                            onChange={(e) =>
                              updateOption(
                                index,
                                "correctPosition",
                                parseInt(e.target.value)
                              )
                            }
                            className="border-2 border-gray-200 focus:border-[#c44c6b]"
                          />
                        </div>
                      )}
                    </div>

                    <div>
                      <Textarea
                        placeholder="تعليق على هذا الخيار (اختياري)"
                        value={option.feedback || ""}
                        onChange={(e) =>
                          updateOption(index, "feedback", e.target.value)
                        }
                        dir="rtl"
                        rows={2}
                        className="border-2 border-gray-200 focus:border-[#c44c6b]"
                      />
                    </div>
                  </div>

                  {!["TRUE_FALSE"].includes(formData.type!) && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeOption(index)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 mt-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  const renderTypeSpecificSettings = () => {
    switch (formData.type) {
      case "FILL_IN_THE_BLANK":
      case "SHORT_ANSWER":
        return (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">
              إعدادات الإجابة النصية
            </h4>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Switch
                checked={formData.caseSensitive}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, caseSensitive: checked })
                }
              />
              <Label>حساس لحالة الأحرف</Label>
            </div>
            {formData.type === "FILL_IN_THE_BLANK" && (
              <div className="flex items-center space-x-2 space-x-reverse">
                <Switch
                  checked={formData.exactMatch}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, exactMatch: checked })
                  }
                />
                <Label>مطابقة تامة</Label>
              </div>
            )}
          </div>
        );

      case "NUMERIC":
        return (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">
              إعدادات الإجابة الرقمية
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="min-value">الحد الأدنى</Label>
                <Input
                  id="min-value"
                  type="number"
                  value={formData.minValue}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      minValue: parseInt(e.target.value),
                    })
                  }
                  className="border-2 border-gray-200 focus:border-[#c44c6b] mt-1"
                />
              </div>
              <div>
                <Label htmlFor="max-value">الحد الأعلى</Label>
                <Input
                  id="max-value"
                  type="number"
                  value={formData.maxValue}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      maxValue: parseInt(e.target.value),
                    })
                  }
                  className="border-2 border-gray-200 focus:border-[#c44c6b] mt-1"
                />
              </div>
            </div>
          </div>
        );

      case "RATING_SCALE":
        return (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">إعدادات مقياس التقييم</h4>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="scale-min">الحد الأدنى</Label>
                <Input
                  id="scale-min"
                  type="number"
                  value={formData.scaleMin}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      scaleMin: parseInt(e.target.value),
                    })
                  }
                  className="border-2 border-gray-200 focus:border-[#c44c6b] mt-1"
                />
              </div>
              <div>
                <Label htmlFor="scale-max">الحد الأعلى</Label>
                <Input
                  id="scale-max"
                  type="number"
                  value={formData.scaleMax}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      scaleMax: parseInt(e.target.value),
                    })
                  }
                  className="border-2 border-gray-200 focus:border-[#c44c6b] mt-1"
                />
              </div>
              <div>
                <Label htmlFor="scale-step">الخطوة</Label>
                <Input
                  id="scale-step"
                  type="number"
                  step="0.1"
                  value={formData.scaleStep}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      scaleStep: parseFloat(e.target.value),
                    })
                  }
                  className="border-2 border-gray-200 focus:border-[#c44c6b] mt-1"
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const handleSave = () => {
    // Validate required fields
    if (!formData.questionText && formData.questionContentType === "TEXT") {
      alert("يرجى إدخال نص السؤال");
      return;
    }

    if (!formData.questionImage && formData.questionContentType === "IMAGE") {
      alert("يرجى اختيار صورة للسؤال");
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

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900">
          {question ? "تعديل السؤال" : "إضافة سؤال جديد"}
        </h3>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-gray-600"
          >
            {showAdvanced ? (
              <EyeOff className="w-4 h-4 mr-1" />
            ) : (
              <Eye className="w-4 h-4 mr-1" />
            )}
            {showAdvanced ? "إخفاء" : "إظهار"} الإعدادات المتقدمة
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Label>نوع السؤال</Label>
            <Select value={formData.type} onValueChange={handleTypeChange}>
              <SelectTrigger className="w-64 border-2 border-gray-200 focus:border-[#c44c6b]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {questionTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    <div>
                      <div className="font-medium">{type.label}</div>
                      <div className="text-xs text-gray-500">
                        {type.description}
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {renderQuestionContent()}
          {renderOptions()}
          {renderTypeSpecificSettings()}
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={onCancel}>
          <X className="w-4 h-4 mr-2" />
          إلغاء
        </Button>
        <Button
          onClick={handleSave}
          className="bg-[#c44c6b] hover:bg-[#a13c5a]"
        >
          <Save className="w-4 h-4 mr-2" />
          {question ? "حفظ التعديلات" : "إضافة السؤال"}
        </Button>
      </div>
    </div>
  );
}
