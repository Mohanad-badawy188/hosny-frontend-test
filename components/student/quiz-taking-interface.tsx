"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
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
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Flag,
  X,
  ArrowRight,
} from "lucide-react";
import { QuizResultsModal } from "./quiz-results-modal";

interface QuizQuestion {
  id: string;
  questionText: string;
  questionType:
    | "true-false"
    | "single-choice"
    | "multiple-choice"
    | "fill-blanks"
    | "short-answer"
    | "open-ended";
  points: number;
  options?: string[];
  imageUrl?: string;
}

interface StudentQuiz {
  id: string;
  title: string;
  description: string;
  timeLimit?: number;
  totalQuestions: number;
  totalPoints: number;
}

interface QuizTakingInterfaceProps {
  quiz: StudentQuiz;
  questions?: QuizQuestion[];
  onComplete: () => void;
  onExit: () => void;
}

interface QuizResponse {
  questionId: string;
  answer: string | string[];
  timeSpent: number;
}

export function QuizTakingInterface({
  quiz,
  questions: propQuestions,
  onComplete,
  onExit,
}: QuizTakingInterfaceProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, QuizResponse>>({});
  const [timeRemaining, setTimeRemaining] = useState(
    quiz.timeLimit ? quiz.timeLimit * 60 : null
  );
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [showResults, setShowResults] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Use provided questions or fall back to empty array
  const questions: QuizQuestion[] = propQuestions || [];
  const currentQuestion = questions[currentQuestionIndex];

  // Timer effect
  useEffect(() => {
    if (timeRemaining === null) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev === null || prev <= 1) {
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining]);

  // Track time spent on each question
  useEffect(() => {
    setQuestionStartTime(Date.now());
  }, [currentQuestionIndex]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const updateResponse = (questionId: string, answer: string | string[]) => {
    const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
    setResponses((prev) => ({
      ...prev,
      [questionId]: {
        questionId,
        answer,
        timeSpent: (prev[questionId]?.timeSpent || 0) + timeSpent,
      },
    }));
    setQuestionStartTime(Date.now());
  };

  const handleNext = () => {
    if (currentQuestionIndex < (propQuestions?.length || 0) - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitQuiz = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setShowResults(true);
  };

  const getAnsweredCount = () => {
    return Object.keys(responses).length;
  };

  const isQuestionAnswered = (questionId: string) => {
    const response = responses[questionId];
    if (!response) return false;
    if (Array.isArray(response.answer)) {
      return response.answer.length > 0;
    }
    return response.answer.trim() !== "";
  };

  const renderQuestionInput = () => {
    const currentResponse = responses[currentQuestion.id];

    switch (currentQuestion.questionType) {
      case "true-false":
        return (
          <RadioGroup
            dir="rtl"
            value={currentResponse?.answer as string}
            onValueChange={(value) => updateResponse(currentQuestion.id, value)}
            className="space-y-3"
          >
            <div className="flex items-center space-x-2 space-x-reverse">
              <RadioGroupItem value="صح" id="true" />
              <Label htmlFor="true" className="text-base">
                صح
              </Label>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <RadioGroupItem value="خطأ" id="false" />
              <Label htmlFor="false" className="text-base">
                خطأ
              </Label>
            </div>
          </RadioGroup>
        );

      case "single-choice":
        return (
          <RadioGroup
            dir="rtl"
            value={currentResponse?.answer as string}
            onValueChange={(value) => updateResponse(currentQuestion.id, value)}
            className="space-y-3"
          >
            {currentQuestion.options?.map((option, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 space-x-reverse"
              >
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="text-base">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        );

      case "multiple-choice":
        const selectedOptions = (currentResponse?.answer as string[]) || [];
        return (
          <div className="space-y-3" dir="rtl">
            {currentQuestion.options?.map((option, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 space-x-reverse"
              >
                <Checkbox
                  id={`option-${index}`}
                  checked={selectedOptions.includes(option)}
                  onCheckedChange={(checked) => {
                    const newSelection = checked
                      ? [...selectedOptions, option]
                      : selectedOptions.filter((o) => o !== option);
                    updateResponse(currentQuestion.id, newSelection);
                  }}
                  className="data-[state=checked]:bg-[#c44c6b]"
                />
                <Label htmlFor={`option-${index}`} className="text-base">
                  {option}
                </Label>
              </div>
            ))}
          </div>
        );

      case "fill-blanks":
        return (
          <Input
            placeholder="أدخل إجابتك"
            value={(currentResponse?.answer as string) || ""}
            onChange={(e) => updateResponse(currentQuestion.id, e.target.value)}
            className="text-base border-2 border-gray-200 focus:border-[#c44c6b] dark:border-border dark:bg-card dark:text-zinc-100"
            dir="rtl"
          />
        );

      case "short-answer":
        return (
          <Input
            placeholder="أدخل إجابتك القصيرة"
            value={(currentResponse?.answer as string) || ""}
            onChange={(e) => updateResponse(currentQuestion.id, e.target.value)}
            className="text-base border-2 border-gray-200 focus:border-[#c44c6b] dark:border-border dark:bg-card dark:text-zinc-100"
            dir="rtl"
          />
        );

      case "open-ended":
        return (
          <Textarea
            placeholder="أدخل إجابتك المفصلة"
            value={(currentResponse?.answer as string) || ""}
            onChange={(e) => updateResponse(currentQuestion.id, e.target.value)}
            rows={6}
            className="text-base border-2 border-gray-200 focus:border-[#c44c6b] dark:border-border dark:bg-card dark:text-zinc-100"
            dir="rtl"
          />
        );

      default:
        return null;
    }
  };

  if (showResults) {
    return (
      <QuizResultsModal
        quiz={quiz}
        responses={responses}
        onClose={onComplete}
      />
    );
  }

  // Handle case when no questions are available
  if (!questions || questions.length === 0) {
    return (
      <div
        className="min-h-screen bg-background flex items-center justify-center"
        dir="rtl"
      >
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 dark:text-zinc-100">
            لا توجد أسئلة متاحة
          </h2>
          <p className="text-gray-600 mb-4 dark:text-zinc-400">
            هذا الاختبار لا يحتوي على أسئلة حالياً
          </p>
          <Button onClick={onExit} variant="outline" className="dark:border-zinc-600 dark:text-zinc-100 dark:hover:bg-zinc-800">
            العودة
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-[#c44c6b]">
                {quiz.title}
              </h1>
              <p className="text-sm text-muted-foreground">
                السؤال {currentQuestionIndex + 1} من {questions.length}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Badge
                variant="outline"
                className="border-[#c44c6b] text-[#c44c6b]"
              >
                {getAnsweredCount()}/{questions.length} تمت الإجابة
              </Badge>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <X className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>الخروج من الاختبار</AlertDialogTitle>
                    <AlertDialogDescription>
                      هل أنت متأكد من أنك تريد الخروج؟ سيتم فقدان تقدمك.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>متابعة الاختبار</AlertDialogCancel>
                    <AlertDialogAction onClick={onExit}>خروج</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>

          <Progress
            value={((currentQuestionIndex + 1) / questions.length) * 100}
            className="mt-4"
          />
        </div>
      </div>

      {/* Question Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-3xl mx-auto">
          <Card className="border-2 border-gray-200 dark:border-border dark:bg-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-lg dark:text-zinc-100">
                    السؤال {currentQuestionIndex + 1}
                    <Badge
                      variant="outline"
                      className="mr-2 border-[#c44c6b] text-[#c44c6b]"
                    >
                      {currentQuestion.points} نقطة
                    </Badge>
                  </CardTitle>
                  <p className="text-base leading-relaxed dark:text-zinc-200">
                    {currentQuestion.questionText}
                  </p>
                </div>

                {isQuestionAnswered(currentQuestion.id) && (
                  <Badge className="bg-green-100 text-green-800">
                    <Flag className="h-3 w-3 mr-1" />
                    تمت الإجابة
                  </Badge>
                )}
              </div>

              {currentQuestion.imageUrl && (
                <div className="mt-4">
                  <img
                    src={currentQuestion.imageUrl || "/placeholder.svg"}
                    alt="Question"
                    className="max-w-full h-auto rounded-lg border"
                  />
                </div>
              )}
            </CardHeader>

            <CardContent className="space-y-6">
              {renderQuestionInput()}

              <div className="flex items-center justify-between pt-6 border-t dark:border-border">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0}
                  className="border-gray-300 text-gray-700 hover:bg-gray-100 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  السابق
                </Button>

                <div className="flex items-center gap-2">
                  {currentQuestionIndex === questions.length - 1 ? (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          disabled={isSubmitting}
                          className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b]"
                        >
                          {isSubmitting ? "جاري الإرسال..." : "إرسال الاختبار"}
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>إرسال الاختبار</AlertDialogTitle>
                          <AlertDialogDescription>
                            هل أنت متأكد من أنك تريد إرسال الاختبار؟ لقد أجبت
                            على {getAnsweredCount()} من {questions.length} سؤال.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>مراجعة الإجابات</AlertDialogCancel>
                          <AlertDialogAction onClick={handleSubmitQuiz}>
                            إرسال
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  ) : (
                    <Button
                      onClick={handleNext}
                      className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b]"
                    >
                      التالي
                      <ChevronRight className="h-4 w-4 mr-2" />
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
