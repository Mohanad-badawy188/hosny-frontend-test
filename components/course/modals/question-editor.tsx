"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, X, Plus, Trash2, GripVertical } from "lucide-react";
import type { Question } from "./QuizModal";

interface QuestionEditorProps {
  question: Question;
  onSave: (question: Question) => void;
  onCancel: () => void;
}

export function QuestionEditor({ question, onSave, onCancel }: QuestionEditorProps) {
  const [editedQuestion, setEditedQuestion] = useState<Question>(question);

  const handleSave = () => {
    if (editedQuestion.question.trim()) {
      onSave(editedQuestion);
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setEditedQuestion({
          ...editedQuestion,
          image: e.target?.result as string,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setEditedQuestion({
      ...editedQuestion,
      image: undefined,
    });
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...(editedQuestion.options || [])];
    newOptions[index] = value;
    setEditedQuestion({
      ...editedQuestion,
      options: newOptions,
    });
  };

  const addOption = () => {
    setEditedQuestion({
      ...editedQuestion,
      options: [...(editedQuestion.options || []), ""],
    });
  };

  const removeOption = (index: number) => {
    const newOptions = editedQuestion.options?.filter((_, i) => i !== index) || [];
    setEditedQuestion({
      ...editedQuestion,
      options: newOptions,
    });
  };

  const setCorrectAnswer = (answer: string | string[]) => {
    setEditedQuestion({
      ...editedQuestion,
      correctAnswer: answer,
    });
  };

  const updateMatchingPair = (index: number, side: "left" | "right", value: string) => {
    const newPairs = [...(editedQuestion.matchingPairs || [])];
    newPairs[index] = { ...newPairs[index], [side]: value };
    setEditedQuestion({
      ...editedQuestion,
      matchingPairs: newPairs,
    });
  };

  const addMatchingPair = () => {
    setEditedQuestion({
      ...editedQuestion,
      matchingPairs: [...(editedQuestion.matchingPairs || []), { left: "", right: "" }],
    });
  };

  const removeMatchingPair = (index: number) => {
    const newPairs = editedQuestion.matchingPairs?.filter((_, i) => i !== index) || [];
    setEditedQuestion({
      ...editedQuestion,
      matchingPairs: newPairs,
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Label htmlFor="question-text">نص السؤال</Label>
        <Textarea
          id="question-text"
          placeholder="اكتب سؤالك هنا"
          value={editedQuestion.question}
          onChange={(e) => setEditedQuestion({ ...editedQuestion, question: e.target.value })}
          rows={3}
          dir="rtl"
          className="border-2 border-gray-200 focus:border-[#c44c6b]"
        />
      </div>

      {/* Image Upload */}
      <div className="space-y-4">
        <Label>صورة السؤال (اختياري)</Label>
        {editedQuestion.image ? (
          <Card className="border-2 border-gray-200">
            <CardContent className="p-4">
              <div className="relative">
                <img
                  src={editedQuestion.image || "/placeholder.svg"}
                  alt="Question"
                  className="max-w-full h-auto rounded-lg"
                />
                <Button variant="destructive" size="sm" className="absolute top-2 right-2" onClick={removeImage}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
            <p className="text-sm text-gray-600 mb-2">ارفع صورة لهذا السؤال</p>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="image-upload" />
            <Button variant="outline" asChild className="border-[#c44c6b] text-[#c44c6b] hover:bg-[#c44c6b] hover:text-white">
              <label htmlFor="image-upload" className="cursor-pointer">
                اختر صورة
              </label>
            </Button>
          </div>
        )}
      </div>

      {/* Question Type Specific Fields */}
      {editedQuestion.type === "true-false" && (
        <div className="space-y-4">
          <Label>الإجابة الصحيحة</Label>
          <RadioGroup value={editedQuestion.correctAnswer as string} onValueChange={(value) => setCorrectAnswer(value)}>
            <div className="flex items-center space-x-2 space-x-reverse">
              <RadioGroupItem value="صح" id="true" />
              <Label htmlFor="true">صح</Label>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <RadioGroupItem value="خطأ" id="false" />
              <Label htmlFor="false">خطأ</Label>
            </div>
          </RadioGroup>
        </div>
      )}

      {(editedQuestion.type === "single-choice" || editedQuestion.type === "multiple-choice") && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>خيارات الإجابة</Label>
            <Button variant="outline" size="sm" onClick={addOption} className="border-[#c44c6b] text-[#c44c6b] hover:bg-[#c44c6b] hover:text-white">
              <Plus className="h-4 w-4 mr-1" />
              إضافة خيار
            </Button>
          </div>

          <div className="space-y-3">
            {editedQuestion.options?.map((option, index) => (
              <div key={index} className="flex items-center gap-3">
                {editedQuestion.type === "single-choice" ? (
                  <RadioGroup
                    value={editedQuestion.correctAnswer as string}
                    onValueChange={(value) => setCorrectAnswer(value)}
                  >
                    <RadioGroupItem value={option} id={`option-${index}`} />
                  </RadioGroup>
                ) : (
                  <Checkbox
                    checked={(editedQuestion.correctAnswer as string[])?.includes(option)}
                    onCheckedChange={(checked) => {
                      const currentAnswers = (editedQuestion.correctAnswer as string[]) || [];
                      if (checked) {
                        setCorrectAnswer([...currentAnswers, option]);
                      } else {
                        setCorrectAnswer(currentAnswers.filter((a) => a !== option));
                      }
                    }}
                    className="data-[state=checked]:bg-[#c44c6b]"
                  />
                )}
                <Input
                  placeholder={`الخيار ${index + 1}`}
                  value={option}
                  onChange={(e) => updateOption(index, e.target.value)}
                  className="flex-1 border-2 border-gray-200 focus:border-[#c44c6b]"
                  dir="rtl"
                />
                {editedQuestion.options && editedQuestion.options.length > 2 && (
                  <Button variant="ghost" size="sm" onClick={() => removeOption(index)} className="text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {editedQuestion.type === "fill-blanks" && (
        <div className="space-y-4">
          <Label>الإجابة الصحيحة</Label>
          <Input
            placeholder="أدخل الإجابة الصحيحة"
            value={(editedQuestion.correctAnswer as string) || ""}
            onChange={(e) => setCorrectAnswer(e.target.value)}
            className="border-2 border-gray-200 focus:border-[#c44c6b]"
            dir="rtl"
          />
          <p className="text-sm text-gray-600">
            استخدم الشرطات السفلية (_____) في سؤالك للإشارة إلى المكان الذي يجب على الطلاب ملؤه.
          </p>
        </div>
      )}

      {(editedQuestion.type === "short-answer" || editedQuestion.type === "open-ended") && (
        <div className="space-y-4">
          <Label>إجابة نموذجية (اختياري)</Label>
          <Textarea
            placeholder="قدم إجابة نموذجية أو نقاط رئيسية"
            value={(editedQuestion.correctAnswer as string) || ""}
            onChange={(e) => setCorrectAnswer(e.target.value)}
            rows={3}
            className="border-2 border-gray-200 focus:border-[#c44c6b]"
            dir="rtl"
          />
        </div>
      )}

      {editedQuestion.type === "matching" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>أزواج الربط</Label>
            <Button variant="outline" size="sm" onClick={addMatchingPair} className="border-[#c44c6b] text-[#c44c6b] hover:bg-[#c44c6b] hover:text-white">
              <Plus className="h-4 w-4 mr-1" />
              إضافة زوج
            </Button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm font-medium text-gray-600 px-2">
              <div>العناصر</div>
              <div>الإجابات</div>
            </div>

            {editedQuestion.matchingPairs?.map((pair, index) => (
              <Card key={index} className="p-4 border-2 border-gray-200">
                <div className="flex items-center gap-3">
                  <GripVertical className="h-4 w-4 text-gray-400" />
                  <div className="grid grid-cols-2 gap-4 flex-1">
                    <Input
                      placeholder={`العنصر ${index + 1}`}
                      value={pair.left}
                      onChange={(e) => updateMatchingPair(index, "left", e.target.value)}
                      className="border-2 border-gray-200 focus:border-[#c44c6b]"
                      dir="rtl"
                    />
                    <Input
                      placeholder={`الإجابة ${index + 1}`}
                      value={pair.right}
                      onChange={(e) => updateMatchingPair(index, "right", e.target.value)}
                      className="border-2 border-gray-200 focus:border-[#c44c6b]"
                      dir="rtl"
                    />
                  </div>
                  {editedQuestion.matchingPairs && editedQuestion.matchingPairs.length > 2 && (
                    <Button variant="ghost" size="sm" onClick={() => removeMatchingPair(index)} className="text-red-600 hover:text-red-700">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </Card>
            ))}

            {(!editedQuestion.matchingPairs || editedQuestion.matchingPairs.length === 0) && (
              <div className="text-center py-8 text-gray-500">
                <p>لم يتم إضافة أزواج ربط بعد.</p>
                <p className="text-sm">اضغط على "إضافة زوج" لإنشاء أول زوج ربط.</p>
              </div>
            )}
          </div>

          <p className="text-sm text-gray-600">
            سيحتاج الطلاب إلى ربط العناصر من العمود الأيسر مع إجاباتها المقابلة من العمود الأيمن.
          </p>
        </div>
      )}

      <div className="space-y-4">
        <Label htmlFor="points">النقاط</Label>
        <Input
          id="points"
          type="number"
          min="1"
          value={editedQuestion.points}
          onChange={(e) => setEditedQuestion({ ...editedQuestion, points: Number.parseInt(e.target.value) || 1 })}
          className="w-24 border-2 border-gray-200 focus:border-[#c44c6b]"
        />
      </div>

      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onCancel} className="border-gray-300 text-gray-700 hover:bg-gray-100">
          إلغاء
        </Button>
        <Button onClick={handleSave} disabled={!editedQuestion.question.trim()} className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b]">
          حفظ السؤال
        </Button>
      </div>
    </div>
  );
}
