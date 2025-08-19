"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, ImageIcon, Copy, GripVertical, Eye, EyeOff } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { Question } from "./QuizModal";

interface QuestionListProps {
  questions: Question[];
  onEdit: (question: Question) => void;
  onDelete: (questionId: string) => void;
  onDuplicate?: (question: Question) => void;
  onReorder?: (questions: Question[]) => void;
}

const questionTypeLabels = {
  "true-false": "صح/خطأ",
  "single-choice": "اختيار واحد",
  "multiple-choice": "اختيار متعدد",
  "fill-blanks": "املأ الفراغات",
  "short-answer": "إجابة قصيرة",
  "open-ended": "سؤال مفتوح",
  "matching": "ربط وتوصيل",
};

const questionTypeColors = {
  "true-false": "bg-blue-100 text-blue-800",
  "single-choice": "bg-green-100 text-green-800",
  "multiple-choice": "bg-purple-100 text-purple-800",
  "fill-blanks": "bg-yellow-100 text-yellow-800",
  "short-answer": "bg-orange-100 text-orange-800",
  "open-ended": "bg-red-100 text-red-800",
  "matching": "bg-indigo-100 text-indigo-800",
};

export function QuestionList({ questions, onEdit, onDelete, onDuplicate, onReorder }: QuestionListProps) {
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set());
  const [draggedItem, setDraggedItem] = useState<number | null>(null);

  const toggleExpanded = (questionId: string) => {
    const newExpanded = new Set(expandedQuestions);
    if (newExpanded.has(questionId)) {
      newExpanded.delete(questionId);
    } else {
      newExpanded.add(questionId);
    }
    setExpandedQuestions(newExpanded);
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedItem(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedItem === null || !onReorder) return;

    const newQuestions = [...questions];
    const [draggedQuestion] = newQuestions.splice(draggedItem, 1);
    newQuestions.splice(dropIndex, 0, draggedQuestion);

    onReorder(newQuestions);
    setDraggedItem(null);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  return (
    <div className="space-y-4">
      {questions.map((question, index) => (
        <Card
          key={question.id}
          className={`border-2 border-gray-200 hover:border-[#c44c6b]/30 transition-all duration-200 ${
            draggedItem === index ? "opacity-50" : ""
          }`}
          draggable={!!onReorder}
          onDragStart={(e) => handleDragStart(e, index)}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, index)}
          onDragEnd={handleDragEnd}
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  {onReorder && (
                    <GripVertical className="h-5 w-5 text-gray-400 cursor-move" />
                  )}
                  <div className="flex items-center gap-2">
                    <Badge className={questionTypeColors[question.type]}>{questionTypeLabels[question.type]}</Badge>
                    <Badge variant="outline" className="border-[#c44c6b] text-[#c44c6b]">
                      {question.points} نقطة
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-medium text-gray-900 line-clamp-2">{question.question}</p>
                  
                  {question.image && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <ImageIcon className="h-4 w-4" />
                      <span>صورة مرفقة</span>
                    </div>
                  )}

                  {expandedQuestions.has(question.id) && (
                    <div className="space-y-3 pt-2 border-t border-gray-100">
                      {question.options && question.options.length > 0 && (
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">الخيارات:</p>
                          <div className="space-y-1">
                            {question.options.map((option, optIndex) => (
                              <div key={optIndex} className="flex items-center gap-2 text-sm">
                                <span className="w-4 h-4 rounded-full bg-gray-200 flex items-center justify-center text-xs">
                                  {optIndex + 1}
                                </span>
                                <span className={question.correctAnswer === option || 
                                  (Array.isArray(question.correctAnswer) && question.correctAnswer.includes(option))
                                  ? "text-green-600 font-medium" : "text-gray-600"
                                }>
                                  {option}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {question.matchingPairs && question.matchingPairs.length > 0 && (
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">أزواج الربط:</p>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            {question.matchingPairs.map((pair, pairIndex) => (
                              <div key={pairIndex} className="space-y-1">
                                <div className="font-medium text-gray-600">{pair.left}</div>
                                <div className="text-gray-500">→</div>
                                <div className="text-gray-600">{pair.right}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {question.correctAnswer && !Array.isArray(question.correctAnswer) && 
                        question.type !== "single-choice" && question.type !== "multiple-choice" && (
                        <div>
                          <p className="text-sm font-medium text-gray-700">الإجابة الصحيحة:</p>
                          <p className="text-sm text-green-600 bg-green-50 p-2 rounded">{question.correctAnswer}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 ml-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleExpanded(question.id)}
                  className="text-gray-600 hover:text-gray-900"
                >
                  {expandedQuestions.has(question.id) ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(question)}
                  className="text-[#c44c6b] hover:text-[#c44c6b] hover:bg-[#c44c6b]/10"
                >
                  <Edit className="h-4 w-4" />
                </Button>

                {onDuplicate && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDuplicate(question)}
                    className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                )}

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>حذف السؤال</AlertDialogTitle>
                      <AlertDialogDescription>
                        هل أنت متأكد من أنك تريد حذف هذا السؤال؟ لا يمكن التراجع عن هذا الإجراء.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>إلغاء</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => onDelete(question.id)}
                        className="bg-red-600 hover:bg-red-700"
                      >
                        حذف
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
