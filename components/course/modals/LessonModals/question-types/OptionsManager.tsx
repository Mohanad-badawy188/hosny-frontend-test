"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Image as ImageIcon, Type, X } from "lucide-react";
import { QuestionOptionWithFiles } from "./BaseQuestionType";
import { OptionContentType, QuestionType } from "@/types/course";

interface OptionsManagerProps {
  options: QuestionOptionWithFiles[];
  onOptionsChange: (options: QuestionOptionWithFiles[]) => void;
  questionType: QuestionType | string;
  allowMultipleCorrect?: boolean;
}

export default function OptionsManager({
  options,
  onOptionsChange,
  questionType,
  allowMultipleCorrect = false,
}: OptionsManagerProps) {
  const addOption = () => {
    const newOption: QuestionOptionWithFiles = {
      id: `option-${Date.now()}`,
      order: options.length + 1,
      optionContentType: OptionContentType.TEXT,
      optionText: "",
      optionImage: "",
      isCorrect: false,
      questionId: "",
      createdAt: "",
      updatedAt: "",
    };

    onOptionsChange([...options, newOption]);
  };

  const updateOption = (
    id: string,
    field: keyof QuestionOptionWithFiles,
    value: any
  ) => {
    const updatedOptions = [...options];
    console.log("updateOption called with:", { id, field, value });
    console.log(
      "Current options:",
      updatedOptions.map((opt) => ({
        id: opt.id,
        optionContentType: opt.optionContentType,
      }))
    );

    const index = updatedOptions.findIndex((option) => option.id === id);
    console.log("Found index:", index);

    if (index === -1) {
      console.error("Option not found with id:", id);
      return;
    }

    updatedOptions[index] = { ...updatedOptions[index], [field]: value };
    console.log("Updated option:", updatedOptions[index]);
    onOptionsChange(updatedOptions);
  };

  const removeOption = (index: number) => {
    const updatedOptions = options.filter((_, i) => i !== index);
    onOptionsChange(updatedOptions);
  };

  const handleCorrectAnswerChange = (id: string, isCorrect: boolean) => {
    if (allowMultipleCorrect) {
      // Multiple select - allow multiple correct answers
      updateOption(id, "isCorrect", isCorrect);
    } else {
      // Single select - only one correct answer
      const updatedOptions = options.map((opt, i) => ({
        ...opt,
        isCorrect: opt.id === id ? isCorrect : false,
      }));
      onOptionsChange(updatedOptions);
    }
  };

  const handleContentTypeChange = (
    id: string,
    contentType: OptionContentType
  ) => {
    console.log("handleContentTypeChange called with:", { id, contentType });

    const updatedOptions = options.map((option) => {
      if (option.id === id) {
        const updatedOption = { ...option, optionContentType: contentType };

        if (contentType === OptionContentType.TEXT) {
          // Clear image when switching to text
          updatedOption.optionImage = "";
          updatedOption.optionImageFile = undefined;
        } else {
          // Clear text when switching to image
          updatedOption.optionText = "";
        }

        return updatedOption;
      }
      return option;
    });

    onOptionsChange(updatedOptions);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label>الخيارات</Label>
        {questionType !== "TRUE_FALSE" && (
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
        {options.map((option, index) => (
          <Card
            key={`${option.id}-${option.optionContentType}`}
            className="border-2 border-gray-200"
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="px-2 py-1">
                      {index + 1}
                    </Badge>

                    {/* Content Type Indicator */}
                    <div className="flex items-center gap-1">
                      {option.optionContentType === OptionContentType.TEXT ? (
                        <div className="flex items-center gap-1 px-2 py-1 bg-blue-100 rounded-md">
                          <Type className="w-3 h-3 text-blue-600" />
                          <span className="text-xs font-medium text-blue-700">
                            نص
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 px-2 py-1 bg-green-100 rounded-md">
                          <ImageIcon className="w-3 h-3 text-green-600" />
                          <span className="text-xs font-medium text-green-700">
                            صورة
                          </span>
                        </div>
                      )}
                    </div>

                    {allowMultipleCorrect ? (
                      <input
                        type="checkbox"
                        checked={option.isCorrect}
                        onChange={(e) =>
                          handleCorrectAnswerChange(option.id, e.target.checked)
                        }
                        className="w-4 h-4 text-[#c44c6b]"
                      />
                    ) : (
                      <input
                        type="radio"
                        name="correct-answer"
                        checked={option.isCorrect}
                        onChange={() =>
                          handleCorrectAnswerChange(option.id, true)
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
                          option.optionContentType === OptionContentType.TEXT
                            ? "default"
                            : "outline"
                        }
                        size="sm"
                        onClick={() =>
                          handleContentTypeChange(
                            option.id,
                            OptionContentType.TEXT
                          )
                        }
                        className={`${
                          option.optionContentType === OptionContentType.TEXT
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
                          option.optionContentType === OptionContentType.IMAGE
                            ? "default"
                            : "outline"
                        }
                        size="sm"
                        onClick={() =>
                          handleContentTypeChange(
                            option.id,
                            OptionContentType.IMAGE
                          )
                        }
                        className={`${
                          option.optionContentType === OptionContentType.IMAGE
                            ? "bg-green-600 text-white"
                            : "border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                        }`}
                      >
                        <ImageIcon className="w-4 h-4 mr-1" />
                        صورة
                      </Button>
                    </div>
                  </div>

                  {/* Content Input */}
                  <div className="space-y-2">
                    {option.optionContentType === OptionContentType.TEXT && (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Type className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-medium text-blue-700">
                            نص الخيار
                          </span>
                          <Badge className="bg-blue-100 text-blue-800 text-xs">
                            نص
                          </Badge>
                        </div>
                        <Input
                          placeholder={`أدخل نص الخيار ${index + 1}`}
                          value={option.optionText || ""}
                          onChange={(e) =>
                            updateOption(
                              option.id,
                              "optionText",
                              e.target.value
                            )
                          }
                          className="border-2 border-blue-200 focus:border-blue-500 bg-blue-50/30"
                        />
                      </div>
                    )}

                    {option.optionContentType === OptionContentType.IMAGE && (
                      <div className="space-y-3">
                        {/* Image Upload Section */}
                        <div className="flex items-center justify-center">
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
                                  // Store as blob URL temporarily - will upload to S3 on final submission
                                  const imageUrl = URL.createObjectURL(file);

                                  // Update both image URL and file in a single state update
                                  const updatedOptions = options.map((opt) => {
                                    if (opt.id === option.id) {
                                      return {
                                        ...opt,
                                        optionImage: imageUrl,
                                        optionImageFile: file,
                                      };
                                    }
                                    return opt;
                                  });

                                  onOptionsChange(updatedOptions);
                                }
                              };
                              input.click();
                            }}
                            className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-4 py-2"
                          >
                            <ImageIcon className="w-4 h-4 mr-2" />
                            {option.optionImage
                              ? "تغيير الصورة"
                              : "اختيار صورة"}
                          </Button>
                        </div>

                        {/* Image Preview Section */}
                        {option.optionImage ? (
                          <div className="relative bg-green-50 border-2 border-green-200 rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-2">
                              <ImageIcon className="w-4 h-4 text-green-600" />
                              <span className="text-sm font-medium text-green-700">
                                صورة الخيار
                              </span>
                              <Badge className="bg-green-100 text-green-800 text-xs">
                                صورة
                              </Badge>
                            </div>
                            <div className="relative">
                              <img
                                src={option.optionImage}
                                alt={`خيار ${index + 1}`}
                                className="w-full h-40 object-contain rounded-lg border-2 border-green-300"
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  // Clear both image URL and file
                                  const updatedOptions = options.map((opt) => {
                                    if (opt.id === option.id) {
                                      return {
                                        ...opt,
                                        optionImage: "",
                                        optionImageFile: undefined,
                                      };
                                    }
                                    return opt;
                                  });
                                  onOptionsChange(updatedOptions);
                                }}
                                className="absolute top-2 right-2 bg-red-500 text-white hover:bg-red-600 p-1 h-auto"
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <ImageIcon className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                            <p className="text-sm text-gray-500">
                              لم يتم اختيار صورة بعد
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              اضغط على "اختيار صورة" لرفع ملف صورة
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <Textarea
                    placeholder="تعليق على هذا الخيار (اختياري)"
                    value={option.feedback || ""}
                    onChange={(e) =>
                      updateOption(option.id, "feedback", e.target.value)
                    }
                    rows={2}
                    className="border-2 border-gray-200 focus:border-blue-500"
                  />
                </div>

                {questionType !== "TRUE_FALSE" && (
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
}
