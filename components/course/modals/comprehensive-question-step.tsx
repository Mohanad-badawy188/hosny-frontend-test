"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Edit,
  Trash2,
  Copy,
  GripVertical,
  FileQuestion,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { QuizQuestion, QuestionType } from "@/types/course";
import CardBasedQuestionTypeSelector from "./CardBasedQuestionTypeSelector";
import ImprovedQuestionEditor from "./ImprovedQuestionEditor";
import type { QuizFormData } from "./AddQuizModal";

interface ComprehensiveQuestionStepProps {
  quizData: QuizFormData;
  setQuizData: (quizData: QuizFormData) => void;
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

export default function ComprehensiveQuestionStep({
  quizData,
  setQuizData,
}: ComprehensiveQuestionStepProps) {
  const [showTypeSelector, setShowTypeSelector] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [selectedQuestionType, setSelectedQuestionType] =
    useState<QuestionType | null>(null);
  const [editingQuestion, setEditingQuestion] = useState<
    QuizQuestion | undefined
  >();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<QuestionType | "all">("all");

  const handleAddQuestion = () => {
    setEditingQuestion(undefined);
    setSelectedQuestionType(null);
    setShowTypeSelector(true);
  };

  const handleTypeSelected = (type: QuestionType) => {
    setSelectedQuestionType(type);
    setShowTypeSelector(false);
    setShowEditor(true);
  };

  const handleEditQuestion = (question: QuizQuestion) => {
    setEditingQuestion(question);
    setSelectedQuestionType(question.type);
    setShowEditor(true);
  };

  const handleCloseEditor = () => {
    setShowEditor(false);
    setShowTypeSelector(false);
    setEditingQuestion(undefined);
    setSelectedQuestionType(null);
  };

  const handleSaveQuestion = (questionData: Partial<QuizQuestion>) => {
    const newQuestion: QuizQuestion = {
      id: editingQuestion?.id || `q-${Date.now()}`,
      order: editingQuestion?.order || quizData.questions.length + 1,
      quizId: "", // Will be set by backend
      createdAt: editingQuestion?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...questionData,
    } as QuizQuestion;

    let updatedQuestions: QuizQuestion[];
    if (editingQuestion) {
      updatedQuestions = quizData.questions.map((q) =>
        q.id === editingQuestion.id ? newQuestion : q
      );
    } else {
      updatedQuestions = [...quizData.questions, newQuestion];
    }

    setQuizData({
      ...quizData,
      questions: updatedQuestions,
    });

    handleCloseEditor();
  };

  const handleDeleteQuestion = (questionId: string) => {
    if (confirm("هل أنت متأكد من حذف هذا السؤال؟")) {
      setQuizData({
        ...quizData,
        questions: quizData.questions.filter((q) => q.id !== questionId),
      });
    }
  };

  const handleDuplicateQuestion = (question: QuizQuestion) => {
    const duplicatedQuestion: QuizQuestion = {
      ...question,
      id: `q-${Date.now()}`,
      order: quizData.questions.length + 1,
      questionText: question.questionText
        ? `${question.questionText} (نسخة)`
        : undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      options: question.options.map((opt) => ({
        ...opt,
        id: `opt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })),
    };

    setQuizData({
      ...quizData,
      questions: [...quizData.questions, duplicatedQuestion],
    });
  };

  const handleExportQuestions = () => {
    const dataStr = JSON.stringify(quizData.questions, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const exportFileDefaultName = `${quizData.title || "quiz"}-questions.json`;

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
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
          ) as QuizQuestion[];
          if (Array.isArray(importedQuestions)) {
            const questionsWithNewIds = importedQuestions.map((q, index) => ({
              ...q,
              id: `imported-${Date.now()}-${index}`,
              order: quizData.questions.length + index + 1,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              options:
                q.options?.map((opt, optIndex) => ({
                  ...opt,
                  id: `imported-opt-${Date.now()}-${index}-${optIndex}`,
                  createdAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                })) || [],
            }));

            setQuizData({
              ...quizData,
              questions: [...quizData.questions, ...questionsWithNewIds],
            });
          }
        } catch (error) {
          console.error("Failed to import questions:", error);
          alert("فشل في استيراد الأسئلة. تأكد من صحة تنسيق الملف.");
        }
      };
      reader.readAsText(file);
    }
  };

  const filteredQuestions = quizData.questions.filter((question) => {
    const matchesSearch =
      question.questionText?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      question.explanation?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === "all" || question.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const totalPoints = quizData.questions.reduce((sum, q) => sum + q.points, 0);

  if (showTypeSelector) {
    return (
      <CardBasedQuestionTypeSelector
        onSelectType={handleTypeSelected}
        onCancel={handleCloseEditor}
      />
    );
  }

  if (showEditor && selectedQuestionType) {
    return (
      <ImprovedQuestionEditor
        question={editingQuestion}
        questionType={selectedQuestionType}
        onSave={handleSaveQuestion}
        onCancel={handleCloseEditor}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with stats and actions */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <FileQuestion className="w-5 h-5 text-blue-600" />
              إدارة الأسئلة
            </h3>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <Badge variant="outline" className="bg-blue-100 text-blue-800">
                  {quizData.questions.length}
                </Badge>
                سؤال
              </span>
              <span className="flex items-center gap-1">
                <Badge
                  variant="outline"
                  className="bg-green-100 text-green-800"
                >
                  {totalPoints}
                </Badge>
                نقطة
              </span>
              <span className="flex items-center gap-1">
                <Badge
                  variant="outline"
                  className="bg-purple-100 text-purple-800"
                >
                  ~{Math.ceil(totalPoints / 2)}
                </Badge>
                دقيقة
              </span>
            </div>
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

            {quizData.questions.length > 0 && (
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
              onClick={handleAddQuestion}
              className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#a13c5a] hover:to-[#a13c5a] text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              إضافة سؤال
            </Button>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      {quizData.questions.length > 0 && (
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
                  dir="rtl"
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
                  <SelectTrigger className="w-48 border-2 border-gray-200 focus:border-[#c44c6b]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع الأنواع</SelectItem>
                    {Object.entries(questionTypeLabels).map(
                      ([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      )
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Questions List */}
      {filteredQuestions.length === 0 ? (
        <Card className="border-2 border-dashed border-gray-300">
          <CardContent className="text-center py-12">
            <FileQuestion className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            {quizData.questions.length === 0 ? (
              <>
                <h4 className="text-lg font-medium text-gray-900 mb-2">
                  ابدأ بإضافة الأسئلة
                </h4>
                <p className="text-gray-600 mb-4">
                  قم بإنشاء أسئلة متنوعة لاختبار معارف طلابك
                </p>
                <Button
                  onClick={handleAddQuestion}
                  className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#a13c5a] hover:to-[#a13c5a] text-white"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  إضافة أول سؤال
                </Button>
              </>
            ) : (
              <>
                <h4 className="text-lg font-medium text-gray-900 mb-2">
                  لا توجد أسئلة تطابق البحث
                </h4>
                <p className="text-gray-600">
                  حاول تعديل كلمات البحث أو الفلتر
                </p>
              </>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((question, index) => (
            <Card
              key={question.id}
              className="border-2 border-gray-200 hover:border-[#c44c6b] transition-colors"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center mt-1">
                      <GripVertical className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" className="px-2 py-1">
                          {index + 1}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="bg-blue-50 text-blue-700 border-blue-200"
                        >
                          {questionTypeLabels[question.type]}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="bg-green-50 text-green-700 border-green-200"
                        >
                          {question.points} نقطة
                        </Badge>
                      </div>
                      <h4 className="font-medium text-gray-900 leading-relaxed text-right">
                        {question.questionText || question.questionImage
                          ? question.questionText || "سؤال بالصورة"
                          : "سؤال بدون نص"}
                      </h4>
                      {question.explanation && (
                        <p className="text-sm text-gray-600 mt-1 text-right">
                          {question.explanation}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditQuestion(question)}
                      className="hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDuplicateQuestion(question)}
                      className="hover:bg-green-50 hover:text-green-600"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteQuestion(question.id)}
                      className="hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {question.options && question.options.length > 0 && (
                <CardContent className="pt-0">
                  <div className="space-y-2">
                    {question.options.slice(0, 3).map((option, optIndex) => (
                      <div
                        key={option.id}
                        className={`flex items-center gap-3 p-2 rounded text-sm ${
                          option.isCorrect
                            ? "bg-green-50 border border-green-200 text-green-800"
                            : "bg-gray-50 border border-gray-200 text-gray-700"
                        }`}
                      >
                        <div className="w-6 h-6 rounded-full bg-white border-2 border-current flex items-center justify-center text-xs font-bold">
                          {optIndex + 1}
                        </div>
                        <span className="flex-1 text-right">
                          {option.optionText || "خيار بالصورة"}
                        </span>
                        {option.isCorrect && (
                          <Badge className="bg-green-100 text-green-800 text-xs">
                            صحيح
                          </Badge>
                        )}
                      </div>
                    ))}
                    {question.options.length > 3 && (
                      <div className="text-center text-sm text-gray-500 py-1">
                        و {question.options.length - 3} خيارات أخرى...
                      </div>
                    )}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
