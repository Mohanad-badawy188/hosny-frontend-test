"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QuestionTypeSelector } from "./question-type-selector";
import { QuestionEditor } from "./question-editor";
import { QuestionList } from "./question-list";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Download, Search, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Quiz, Question, QuestionType } from "./QuizModal";
import type { QuizFormData } from "./AddQuizModal";
import type { QuizQuestion } from "@/types/course";

interface QuestionStepProps {
  quiz?: Quiz;
  setQuiz?: (quiz: Quiz) => void;
  quizData?: QuizFormData;
  setQuizData?: (quizData: QuizFormData) => void;
}

export function QuestionStep({
  quiz,
  setQuiz,
  quizData,
  setQuizData,
}: QuestionStepProps) {
  const [showTypeSelector, setShowTypeSelector] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<QuestionType | "all">("all");

  const handleAddQuestion = (type: QuestionType) => {
    const newQuestion: Question = {
      id: Date.now().toString(),
      type,
      question: "",
      points: 1,
      ...(type === "single-choice" || type === "multiple-choice"
        ? { options: ["", "", "", ""] }
        : {}),
      ...(type === "true-false" ? { options: ["صح", "خطأ"] } : {}),
    };
    setEditingQuestion(newQuestion);
    setShowTypeSelector(false);
  };

  const handleSaveQuestion = (question: Question) => {
    const updatedQuestions =
      editingQuestion && quiz.questions.find((q) => q.id === editingQuestion.id)
        ? quiz.questions.map((q) => (q.id === question.id ? question : q))
        : [...quiz.questions, question];

    setQuiz({ ...quiz, questions: updatedQuestions });
    setEditingQuestion(null);
  };

  const handleEditQuestion = (question: Question) => {
    setEditingQuestion(question);
  };

  const handleDeleteQuestion = (questionId: string) => {
    setQuiz({
      ...quiz,
      questions: quiz.questions.filter((q) => q.id !== questionId),
    });
  };

  const handleDuplicateQuestion = (question: Question) => {
    const duplicatedQuestion: Question = {
      ...question,
      id: Date.now().toString(),
      question: `${question.question} (نسخة)`,
    };
    setQuiz({
      ...quiz,
      questions: [...quiz.questions, duplicatedQuestion],
    });
  };

  const handleReorderQuestions = (reorderedQuestions: Question[]) => {
    setQuiz({ ...quiz, questions: reorderedQuestions });
  };

  const handleImportQuestions = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file && file.type === "application/json") {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedQuestions = JSON.parse(
            e.target?.result as string
          ) as Question[];
          if (Array.isArray(importedQuestions)) {
            const questionsWithNewIds = importedQuestions.map((q) => ({
              ...q,
              id:
                Date.now().toString() + Math.random().toString(36).substr(2, 9),
            }));
            setQuiz({
              ...quiz,
              questions: [...quiz.questions, ...questionsWithNewIds],
            });
          }
        } catch (error) {
          console.error("Failed to import questions:", error);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleExportQuestions = () => {
    const dataStr = JSON.stringify(quiz.questions, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);

    const exportFileDefaultName = `${quiz.title || "quiz"}-questions.json`;

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };

  const filteredQuestions = quiz.questions.filter((question) => {
    const matchesSearch = question.question
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "all" || question.type === filterType;
    return matchesSearch && matchesFilter;
  });

  if (editingQuestion) {
    return (
      <QuestionEditor
        question={editingQuestion}
        onSave={handleSaveQuestion}
        onCancel={() => setEditingQuestion(null)}
      />
    );
  }

  if (showTypeSelector) {
    return (
      <QuestionTypeSelector
        onSelectType={handleAddQuestion}
        onCancel={() => setShowTypeSelector(false)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with stats and actions */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium text-gray-900">
            الأسئلة ({quiz.questions.length})
          </h3>
          <p className="text-sm text-gray-600">
            مجموع النقاط: {quiz.questions.reduce((sum, q) => sum + q.points, 0)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="file"
            accept=".json"
            onChange={handleImportQuestions}
            className="hidden"
            id="import-questions"
          />
          <Button
            variant="outline"
            size="sm"
            asChild
            className="border-[#c44c6b] text-[#c44c6b] hover:bg-[#c44c6b] hover:text-white"
          >
            <label
              htmlFor="import-questions"
              className="cursor-pointer flex items-center gap-2"
            >
              <Upload className="h-4 w-4" />
              استيراد
            </label>
          </Button>

          {quiz.questions.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportQuestions}
              className="border-[#c44c6b] text-[#c44c6b] hover:bg-[#c44c6b] hover:text-white"
            >
              <Download className="h-4 w-4 mr-2" />
              تصدير
            </Button>
          )}

          <Button
            onClick={() => setShowTypeSelector(true)}
            className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b]"
          >
            إضافة سؤال
          </Button>
        </div>
      </div>

      {/* Search and Filter */}
      {quiz.questions.length > 0 && (
        <Card className="border-2 border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="البحث في الأسئلة..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-2 border-gray-200 focus:border-[#c44c6b]"
                />
              </div>

              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-400" />
                <Select
                  value={filterType}
                  onValueChange={(value) =>
                    setFilterType(value as QuestionType | "all")
                  }
                >
                  <SelectTrigger className="w-40 border-2 border-gray-200 focus:border-[#c44c6b]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع الأنواع</SelectItem>
                    <SelectItem value="true-false">صح/خطأ</SelectItem>
                    <SelectItem value="single-choice">اختيار واحد</SelectItem>
                    <SelectItem value="multiple-choice">
                      اختيار متعدد
                    </SelectItem>
                    <SelectItem value="fill-blanks">املأ الفراغات</SelectItem>
                    <SelectItem value="short-answer">إجابة قصيرة</SelectItem>
                    <SelectItem value="open-ended">سؤال مفتوح</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Questions List */}
      {filteredQuestions.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          {quiz.questions.length === 0 ? (
            <>
              <p>لم يتم إضافة أسئلة بعد.</p>
              <p className="text-sm">اضغط على "إضافة سؤال" للبدء.</p>
            </>
          ) : (
            <>
              <p>لا توجد أسئلة تطابق معايير البحث.</p>
              <p className="text-sm">حاول تعديل البحث أو الفلتر.</p>
            </>
          )}
        </div>
      ) : (
        <QuestionList
          questions={filteredQuestions}
          onEdit={handleEditQuestion}
          onDelete={handleDeleteQuestion}
          onDuplicate={handleDuplicateQuestion}
          onReorder={handleReorderQuestions}
        />
      )}
    </div>
  );
}
