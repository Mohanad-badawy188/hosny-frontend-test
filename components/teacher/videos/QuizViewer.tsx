"use client";

import { useState, useEffect } from "react";
import {
  Play,
  Clock,
  Target,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  XCircle,
  Volume2,
  Image as ImageIcon,
  Video,
  FileText,
  AlertCircle,
} from "lucide-react";
import { Lesson, QuizQuestion, QuestionOption } from "@/types/course";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface QuizViewerProps {
  lesson: Lesson;
}

interface QuizAnswer {
  questionId: string;
  selectedOptionIds?: string[];
  textAnswer?: string;
  numericAnswer?: number;
  booleanAnswer?: boolean;
}

export default function QuizViewer({ lesson }: QuizViewerProps) {
  const quiz = lesson.quiz;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);

  // Initialize answers array when quiz starts
  useEffect(() => {
    if (quizStarted && quiz?.questions) {
      const initialAnswers = quiz.questions.map((question) => ({
        questionId: question.id,
        selectedOptionIds: [],
        textAnswer: "",
        numericAnswer: undefined,
        booleanAnswer: undefined,
      }));
      setAnswers(initialAnswers);

      // Set timer if time limit exists
      if (quiz.timeLimit) {
        setTimeRemaining(quiz.timeLimit * 60); // Convert minutes to seconds
      }
    }
  }, [quizStarted, quiz]);

  // Timer countdown
  useEffect(() => {
    if (timeRemaining && timeRemaining > 0) {
      const timer = setTimeout(() => {
        setTimeRemaining(timeRemaining - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeRemaining === 0) {
      handleSubmitQuiz();
    }
  }, [timeRemaining]);

  if (!quiz) {
    return (
      <div
        className="w-full bg-white rounded-lg border border-gray-200 p-6"
        dir="rtl"
      >
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
            <Target className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-gray-900">
              {lesson.title}
            </h3>
            <p className="text-sm text-gray-600">لا توجد بيانات اختبار متاحة</p>
          </div>
        </div>
      </div>
    );
  }

  const formatTimeLimit = (timeLimit?: number) => {
    if (!timeLimit) return "بدون حد زمني";

    if (timeLimit < 60) {
      return `${timeLimit} دقيقة`;
    } else {
      const hours = Math.floor(timeLimit / 60);
      const minutes = timeLimit % 60;
      return minutes > 0 ? `${hours} ساعة و ${minutes} دقيقة` : `${hours} ساعة`;
    }
  };

  const formatTimeRemaining = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${secs
        .toString()
        .padStart(2, "0")}`;
    }
    return `${minutes}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStartQuiz = () => {
    setQuizStarted(true);
  };

  const handleAnswerChange = (
    questionId: string,
    answer: Partial<QuizAnswer>
  ) => {
    setAnswers((prev) =>
      prev.map((a) => (a.questionId === questionId ? { ...a, ...answer } : a))
    );
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < (quiz.questions?.length || 0) - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitQuiz = () => {
    setQuizCompleted(true);
    setShowResults(true);
    // TODO: Submit answers to backend
    console.log("Quiz submitted:", answers);
  };

  const calculateScore = () => {
    if (!quiz.questions) return { score: 0, total: 0, percentage: 0 };

    let totalPoints = 0;
    let earnedPoints = 0;

    quiz.questions.forEach((question) => {
      totalPoints += question.points || 1;
      const answer = answers.find((a) => a.questionId === question.id);

      if (answer && question.type === "MULTIPLE_CHOICE") {
        const correctOption = question.options.find((opt) => opt.isCorrect);
        if (
          correctOption &&
          answer.selectedOptionIds?.includes(correctOption.id)
        ) {
          earnedPoints += question.points || 1;
        }
      }
    });

    const percentage =
      totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
    return { score: earnedPoints, total: totalPoints, percentage };
  };

  const renderMediaContent = (
    contentType: string,
    content: string,
    alt: string
  ) => {
    switch (contentType) {
      case "IMAGE":
        return (
          <div className="w-full max-w-md mx-auto">
            <img
              src={content}
              alt={alt}
              className="w-full h-auto rounded-lg border border-gray-200"
            />
          </div>
        );
      case "AUDIO":
        return (
          <div className="w-full max-w-md mx-auto">
            <audio controls className="w-full">
              <source src={content} type="audio/mpeg" />
              متصفحك لا يدعم تشغيل الملفات الصوتية
            </audio>
          </div>
        );
      case "VIDEO":
        return (
          <div className="w-full max-w-md mx-auto">
            <video
              controls
              className="w-full rounded-lg border border-gray-200"
            >
              <source src={content} type="video/mp4" />
              متصفحك لا يدعم تشغيل الفيديو
            </video>
          </div>
        );
      default:
        return null;
    }
  };

  const renderQuestion = (question: QuizQuestion) => {
    const currentAnswer = answers.find((a) => a.questionId === question.id);

    return (
      <Card className="w-full" dir="rtl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">
              السؤال {question.order}
              {question.points && (
                <Badge variant="secondary" className="mr-2">
                  {question.points} نقطة
                </Badge>
              )}
            </CardTitle>
            {question.isRequired && (
              <Badge variant="destructive" className="text-xs">
                مطلوب
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Question Content */}
          <div className="space-y-4">
            {question.questionText && (
              <p className="text-gray-900 font-medium">
                {question.questionText}
              </p>
            )}

            {question.questionImage &&
              renderMediaContent("IMAGE", question.questionImage, "سؤال")}
            {question.questionAudio &&
              renderMediaContent("AUDIO", question.questionAudio, "سؤال صوتي")}
            {question.questionVideo &&
              renderMediaContent("VIDEO", question.questionVideo, "سؤال فيديو")}
          </div>

          {/* Question Hint */}
          {question.hint && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-blue-800">{question.hint}</p>
              </div>
            </div>
          )}

          {/* Answer Options */}
          {question.type === "MULTIPLE_CHOICE" && (
            <RadioGroup
              value={currentAnswer?.selectedOptionIds?.[0] || ""}
              onValueChange={(value) =>
                handleAnswerChange(question.id, { selectedOptionIds: [value] })
              }
              className="space-y-3"
            >
              {question.options.map((option) => (
                <div
                  key={option.id}
                  className="flex items-start space-x-3 space-x-reverse"
                >
                  <RadioGroupItem value={option.id} id={option.id} />
                  <Label htmlFor={option.id} className="flex-1 cursor-pointer">
                    <div className="space-y-2">
                      {option.optionText && (
                        <p className="text-gray-900">{option.optionText}</p>
                      )}
                      {option.optionImage &&
                        renderMediaContent("IMAGE", option.optionImage, "خيار")}
                      {option.optionAudio &&
                        renderMediaContent(
                          "AUDIO",
                          option.optionAudio,
                          "خيار صوتي"
                        )}
                      {option.optionVideo &&
                        renderMediaContent(
                          "VIDEO",
                          option.optionVideo,
                          "خيار فيديو"
                        )}
                    </div>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          )}

          {question.type === "MULTIPLE_SELECT" && (
            <div className="space-y-3">
              {question.options.map((option) => (
                <div
                  key={option.id}
                  className="flex items-start space-x-3 space-x-reverse"
                >
                  <Checkbox
                    id={option.id}
                    checked={
                      currentAnswer?.selectedOptionIds?.includes(option.id) ||
                      false
                    }
                    onCheckedChange={(checked) => {
                      const currentIds = currentAnswer?.selectedOptionIds || [];
                      const newIds = checked
                        ? [...currentIds, option.id]
                        : currentIds.filter((id) => id !== option.id);
                      handleAnswerChange(question.id, {
                        selectedOptionIds: newIds,
                      });
                    }}
                  />
                  <Label htmlFor={option.id} className="flex-1 cursor-pointer">
                    <div className="space-y-2">
                      {option.optionText && (
                        <p className="text-gray-900">{option.optionText}</p>
                      )}
                      {option.optionImage &&
                        renderMediaContent("IMAGE", option.optionImage, "خيار")}
                      {option.optionAudio &&
                        renderMediaContent(
                          "AUDIO",
                          option.optionAudio,
                          "خيار صوتي"
                        )}
                      {option.optionVideo &&
                        renderMediaContent(
                          "VIDEO",
                          option.optionVideo,
                          "خيار فيديو"
                        )}
                    </div>
                  </Label>
                </div>
              ))}
            </div>
          )}

          {question.type === "TRUE_FALSE" && (
            <RadioGroup
              value={currentAnswer?.booleanAnswer?.toString() || ""}
              onValueChange={(value) =>
                handleAnswerChange(question.id, {
                  booleanAnswer: value === "true",
                })
              }
              className="space-y-3"
            >
              <div className="flex items-center space-x-3 space-x-reverse">
                <RadioGroupItem value="true" id="true" />
                <Label htmlFor="true">صحيح</Label>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <RadioGroupItem value="false" id="false" />
                <Label htmlFor="false">خطأ</Label>
              </div>
            </RadioGroup>
          )}

          {question.type === "SHORT_ANSWER" && (
            <Input
              value={currentAnswer?.textAnswer || ""}
              onChange={(e) =>
                handleAnswerChange(question.id, { textAnswer: e.target.value })
              }
              placeholder="اكتب إجابتك هنا..."
              className="w-full"
            />
          )}

          {question.type === "LONG_ANSWER" && (
            <Textarea
              value={currentAnswer?.textAnswer || ""}
              onChange={(e) =>
                handleAnswerChange(question.id, { textAnswer: e.target.value })
              }
              placeholder="اكتب إجابتك هنا..."
              className="w-full min-h-[100px]"
            />
          )}

          {question.type === "NUMERIC" && (
            <Input
              type="number"
              value={currentAnswer?.numericAnswer || ""}
              onChange={(e) =>
                handleAnswerChange(question.id, {
                  numericAnswer: parseFloat(e.target.value) || undefined,
                })
              }
              placeholder="اكتب الرقم هنا..."
              className="w-full"
              min={question.minValue}
              max={question.maxValue}
            />
          )}

          {/* Question Explanation (shown after completion) */}
          {showResults && question.explanation && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-green-800 mb-1">
                    التفسير:
                  </p>
                  <p className="text-sm text-green-700">
                    {question.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  // Quiz Start Screen
  if (!quizStarted) {
    return (
      <div
        className="w-full bg-white rounded-lg border border-gray-200 p-6"
        dir="rtl"
      >
        <div className="flex flex-col items-center justify-center text-center space-y-6">
          {/* Quiz Icon */}
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
            <Target className="w-8 h-8" />
          </div>

          {/* Quiz Info */}
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-gray-900">
              {lesson.title}
            </h3>
            <p className="text-sm text-gray-600 max-w-md">
              {lesson.description}
            </p>
          </div>

          {/* Quiz Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-md">
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-lg font-semibold text-gray-900">
                {quiz.questions?.length || 0}
              </div>
              <div className="text-xs text-gray-600">أسئلة</div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-lg font-semibold text-gray-900">
                {quiz.timeLimit ? formatTimeLimit(quiz.timeLimit) : "∞"}
              </div>
              <div className="text-xs text-gray-600">الوقت</div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-lg font-semibold text-gray-900">
                {quiz.passingScore ? `${quiz.passingScore}%` : "N/A"}
              </div>
              <div className="text-xs text-gray-600">النجاح</div>
            </div>

            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-lg font-semibold text-gray-900">
                {quiz.maxAttempts || "∞"}
              </div>
              <div className="text-xs text-gray-600">محاولات</div>
            </div>
          </div>

          {/* Quiz Settings */}
          <div className="w-full max-w-md space-y-2 text-sm text-gray-600">
            {quiz.shuffleQuestions && (
              <div className="flex items-center justify-center gap-2">
                <RotateCcw className="w-4 h-4" />
                <span>ترتيب الأسئلة عشوائي</span>
              </div>
            )}

            {quiz.shuffleAnswers && (
              <div className="flex items-center justify-center gap-2">
                <RotateCcw className="w-4 h-4" />
                <span>ترتيب الإجابات عشوائي</span>
              </div>
            )}

            {quiz.allowRetakes && (
              <div className="flex items-center justify-center gap-2">
                <RotateCcw className="w-4 h-4" />
                <span>يسمح بإعادة المحاولة</span>
              </div>
            )}
          </div>

          {/* Action Button */}
          <Button
            onClick={handleStartQuiz}
            className="w-full max-w-md bg-yellow-600 hover:bg-yellow-700 text-white"
            size="lg"
          >
            <Play className="w-5 h-5 ml-2" />
            بدء الاختبار
          </Button>

          {/* Notes */}
          {lesson.notes && (
            <div className="w-full max-w-md mt-4 p-3 bg-gray-50 rounded-lg">
              <h4 className="text-sm font-medium text-gray-900 mb-2">
                ملاحظات:
              </h4>
              <p className="text-sm text-gray-600">{lesson.notes}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Quiz Results Screen
  if (quizCompleted && showResults) {
    const { score, total, percentage } = calculateScore();
    const passed = quiz.passingScore ? percentage >= quiz.passingScore : true;

    return (
      <div
        className="w-full bg-white rounded-lg border border-gray-200 p-6"
        dir="rtl"
      >
        <div className="flex flex-col items-center justify-center text-center space-y-6">
          {/* Result Icon */}
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center ${
              passed ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
            }`}
          >
            {passed ? (
              <CheckCircle className="w-8 h-8" />
            ) : (
              <XCircle className="w-8 h-8" />
            )}
          </div>

          {/* Result Title */}
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-gray-900">
              {passed ? "تهانينا! لقد نجحت في الاختبار" : "لم تنجح في الاختبار"}
            </h3>
            <p className="text-gray-600">نتيجة الاختبار</p>
          </div>

          {/* Score Display */}
          <div className="grid grid-cols-3 gap-4 w-full max-w-md">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-gray-900">{score}</div>
              <div className="text-sm text-gray-600">النقاط المكتسبة</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-gray-900">{total}</div>
              <div className="text-sm text-gray-600">إجمالي النقاط</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-gray-900">
                {percentage}%
              </div>
              <div className="text-sm text-gray-600">النسبة المئوية</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-md">
            <Progress value={percentage} className="h-3" />
            <p className="text-sm text-gray-600 mt-2">
              {quiz.passingScore && `درجة النجاح: ${quiz.passingScore}%`}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 w-full max-w-md">
            {quiz.allowRetakes && (
              <Button
                onClick={() => {
                  setQuizStarted(false);
                  setQuizCompleted(false);
                  setShowResults(false);
                  setCurrentQuestionIndex(0);
                  setAnswers([]);
                }}
                variant="outline"
                className="flex-1"
              >
                إعادة المحاولة
              </Button>
            )}
            <Button
              onClick={() => {
                // TODO: Navigate to next lesson or course
                console.log("Continue to next lesson");
              }}
              className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white"
            >
              المتابعة
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Active Quiz Screen
  const currentQuestion = quiz.questions?.[currentQuestionIndex];
  const progress =
    ((currentQuestionIndex + 1) / (quiz.questions?.length || 1)) * 100;

  return (
    <div
      className="w-full bg-white rounded-lg border border-gray-200"
      dir="rtl"
    >
      {/* Quiz Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {lesson.title}
            </h3>
            {timeRemaining && (
              <div className="flex items-center gap-2 text-red-600">
                <Clock className="w-4 h-4" />
                <span className="font-mono text-sm">
                  {formatTimeRemaining(timeRemaining)}
                </span>
              </div>
            )}
          </div>
          <div className="text-sm text-gray-600">
            {currentQuestionIndex + 1} من {quiz.questions?.length || 0}
          </div>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Content */}
      <div className="p-6">
        {currentQuestion && renderQuestion(currentQuestion)}
      </div>

      {/* Navigation Footer */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <Button
            onClick={handlePreviousQuestion}
            disabled={currentQuestionIndex === 0}
            variant="outline"
            className="flex items-center gap-2"
          >
            <ChevronRight className="w-4 h-4" />
            السابق
          </Button>

          <div className="flex gap-2">
            {quiz.questions?.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestionIndex(index)}
                className={`w-8 h-8 rounded-full text-sm font-medium ${
                  index === currentQuestionIndex
                    ? "bg-yellow-600 text-white"
                    : answers[index]?.selectedOptionIds?.length ||
                      answers[index]?.textAnswer
                    ? "bg-green-100 text-green-600"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          {currentQuestionIndex === (quiz.questions?.length || 0) - 1 ? (
            <Button
              onClick={handleSubmitQuiz}
              className="bg-yellow-600 hover:bg-yellow-700 text-white flex items-center gap-2"
            >
              إنهاء الاختبار
            </Button>
          ) : (
            <Button
              onClick={handleNextQuestion}
              className="flex items-center gap-2"
            >
              التالي
              <ChevronLeft className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
