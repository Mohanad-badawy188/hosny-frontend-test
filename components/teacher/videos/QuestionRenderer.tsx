"use client";

import {
  CheckCircle,
  Volume2,
  Image as ImageIcon,
  Video,
  FileText,
  AlertCircle,
} from "lucide-react";
import { QuizQuestion, QuestionOption } from "@/types/course";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FrontendQuizAnswer } from "./types";
import { getVideoSourceUrl } from "@/lib/bunny-stream";

interface QuestionRendererProps {
  question: QuizQuestion;
  currentAnswer?: FrontendQuizAnswer;
  reviewMode: boolean;
  showResults: boolean;
  onAnswerChange: (
    questionId: string,
    answer: Partial<FrontendQuizAnswer>
  ) => void;
  userAnswer?: FrontendQuizAnswer; // User's actual answer for comparison in review mode
}

export default function QuestionRenderer({
  question,
  currentAnswer,
  reviewMode,
  showResults,
  onAnswerChange,
  userAnswer,
}: QuestionRendererProps) {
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
              className="w-full h-auto rounded-lg border border-gray-200 dark:border-zinc-700"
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
              className="w-full rounded-lg border border-gray-200 dark:border-zinc-700"
              crossOrigin="anonymous"
            >
              <source src={getVideoSourceUrl(content)} type="video/mp4" />
              متصفحك لا يدعم تشغيل الفيديو
            </video>
          </div>
        );
      default:
        return null;
    }
  };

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
            <p className="text-gray-900 font-medium dark:text-zinc-100">{question.questionText}</p>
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
            value={
              reviewMode
                ? userAnswer?.selectedOptions?.[0] || ""
                : currentAnswer?.selectedOptions?.[0] || ""
            }
            onValueChange={(value) =>
              !reviewMode &&
              onAnswerChange(question.id, { selectedOptions: [value] })
            }
            className="space-y-3"
          >
            {question.options.map((option) => {
              const isUserSelected = userAnswer?.selectedOptions?.includes(
                option.id
              );
              const isCorrect = option.isCorrect;
              const isCurrentAnswer = currentAnswer?.selectedOptions?.includes(
                option.id
              );

              // Determine the styling based on review mode
              let optionStyle = "border-gray-200 dark:border-zinc-700";
              if (reviewMode) {
                if (isCorrect) {
                  optionStyle = "bg-green-50 border-green-200";
                } else if (isUserSelected && !isCorrect) {
                  optionStyle = "bg-red-50 border-red-200";
                }
              }

              return (
                <div
                  dir="rtl"
                  key={option.id}
                  className={`flex items-start space-x-3 space-x-reverse p-3 rounded-lg border-2 ${optionStyle}`}
                >
                  <RadioGroupItem
                    value={option.id}
                    id={option.id}
                    disabled={reviewMode}
                    className={
                      reviewMode && isCorrect ? "border-green-500" : ""
                    }
                  />
                  <Label htmlFor={option.id} className="flex-1 cursor-pointer">
                    <div className="space-y-2">
                      {option.optionText && (
                        <p className="text-gray-900 dark:text-zinc-100">{option.optionText}</p>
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
                      <div className="flex gap-1 flex-wrap">
                        {reviewMode && isCorrect && (
                          <Badge className="bg-green-100 text-green-800 text-xs">
                            ✓ الإجابة الصحيحة
                          </Badge>
                        )}
                        {reviewMode && isUserSelected && (
                          <Badge className="bg-blue-100 text-blue-800 text-xs">
                            إجابتك
                          </Badge>
                        )}
                        {reviewMode && isUserSelected && !isCorrect && (
                          <Badge className="bg-red-100 text-red-800 text-xs">
                            ✗ إجابة خاطئة
                          </Badge>
                        )}
                      </div>
                    </div>
                  </Label>
                </div>
              );
            })}
          </RadioGroup>
        )}

        {question.type === "MULTIPLE_SELECT" && (
          <div className="space-y-3" dir="rtl">
            {question.options.map((option) => {
              const isUserSelected = userAnswer?.selectedOptions?.includes(
                option.id
              );
              const isCorrect = option.isCorrect;

              // Determine the styling based on review mode
              let optionStyle = "border-gray-200 dark:border-zinc-700";
              if (reviewMode) {
                if (isCorrect) {
                  optionStyle = "bg-green-50 border-green-200";
                } else if (isUserSelected && !isCorrect) {
                  optionStyle = "bg-red-50 border-red-200";
                }
              }

              return (
                <div
                  key={option.id}
                  dir="rtl"
                  className={`flex items-start space-x-3 space-x-reverse p-3 rounded-lg border-2 ${optionStyle}`}
                >
                  <Checkbox
                    id={option.id}
                    checked={
                      reviewMode
                        ? isUserSelected
                        : currentAnswer?.selectedOptions?.includes(option.id) ||
                          false
                    }
                    disabled={reviewMode}
                    onCheckedChange={(checked) => {
                      if (!reviewMode) {
                        const currentIds = currentAnswer?.selectedOptions || [];
                        const newIds = checked
                          ? [...currentIds, option.id]
                          : currentIds.filter((id: string) => id !== option.id);
                        onAnswerChange(question.id, {
                          selectedOptions: newIds,
                        });
                      }
                    }}
                  />
                  <Label htmlFor={option.id} className="flex-1 cursor-pointer">
                    <div className="space-y-2">
                      {option.optionText && (
                        <p className="text-gray-900 dark:text-zinc-100">{option.optionText}</p>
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
                      <div className="flex gap-1 flex-wrap">
                        {reviewMode && isCorrect && (
                          <Badge className="bg-green-100 text-green-800 text-xs">
                            ✓ الإجابة الصحيحة
                          </Badge>
                        )}
                        {reviewMode && isUserSelected && (
                          <Badge className="bg-blue-100 text-blue-800 text-xs">
                            إجابتك
                          </Badge>
                        )}
                        {reviewMode && isUserSelected && !isCorrect && (
                          <Badge className="bg-red-100 text-red-800 text-xs">
                            ✗ إجابة خاطئة
                          </Badge>
                        )}
                      </div>
                    </div>
                  </Label>
                </div>
              );
            })}
          </div>
        )}

        {question.type === "TRUE_FALSE" && (
          <RadioGroup
            value={
              reviewMode
                ? userAnswer?.answerBoolean?.toString() || ""
                : currentAnswer?.answerBoolean?.toString() || ""
            }
            onValueChange={(value) =>
              !reviewMode &&
              onAnswerChange(question.id, {
                answerBoolean: value === "true",
              })
            }
            className="space-y-3"
            dir="rtl"
          >
            {question.options.map((option, index) => {
              const isTrueOption =
                option.optionText === "صح" ||
                option.optionText === "True" ||
                option.optionText === "true";
              const isFalseOption =
                option.optionText === "خطأ" ||
                option.optionText === "False" ||
                option.optionText === "false";

              // Determine if this option is the correct one
              const isCorrectOption = option.isCorrect;

              // Determine if user selected this option
              const userSelectedThis = reviewMode
                ? (isTrueOption && userAnswer?.answerBoolean === true) ||
                  (isFalseOption && userAnswer?.answerBoolean === false)
                : (isTrueOption && currentAnswer?.answerBoolean === true) ||
                  (isFalseOption && currentAnswer?.answerBoolean === false);

              // Determine styling
              let optionStyle = "border-gray-200 dark:border-zinc-700";
              if (reviewMode) {
                if (isCorrectOption) {
                  optionStyle = "bg-green-50 border-green-200";
                } else if (userSelectedThis && !isCorrectOption) {
                  optionStyle = "bg-red-50 border-red-200";
                }
              }

              return (
                <div
                  key={option.id}
                  dir="rtl"
                  className={`flex items-center space-x-3 space-x-reverse p-3 rounded-lg border-2 ${optionStyle}`}
                >
                  <RadioGroupItem
                    value={isTrueOption ? "true" : "false"}
                    id={option.id}
                    disabled={reviewMode}
                  />
                  <Label htmlFor={option.id} className="flex-1">
                    <div className="flex items-center justify-between">
                      <span>{option.optionText}</span>
                      <div className="flex gap-1">
                        {reviewMode && isCorrectOption && (
                          <Badge className="bg-green-100 text-green-800 text-xs">
                            ✓ الإجابة الصحيحة
                          </Badge>
                        )}
                        {reviewMode && userSelectedThis && (
                          <Badge className="bg-blue-100 text-blue-800 text-xs">
                            إجابتك
                          </Badge>
                        )}
                        {reviewMode && userSelectedThis && !isCorrectOption && (
                          <Badge className="bg-red-100 text-red-800 text-xs">
                            ✗ إجابة خاطئة
                          </Badge>
                        )}
                      </div>
                    </div>
                  </Label>
                </div>
              );
            })}
          </RadioGroup>
        )}

        {question.type === "FILL_IN_THE_BLANK" && (
          <div className="space-y-3" dir="rtl">
            {!reviewMode ? (
              <Input
                value={currentAnswer?.answerText || ""}
                onChange={(e) =>
                  onAnswerChange(question.id, {
                    answerText: e.target.value,
                  })
                }
                placeholder="اكتب إجابتك هنا..."
                className="w-full"
              />
            ) : (
              <div className="space-y-3">
                {/* User's Answer */}
                {userAnswer?.answerText && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">
                        إجابتك:
                      </span>
                    </div>
                    <div className="bg-white border border-blue-200 rounded p-2 dark:bg-zinc-800 dark:border-blue-800/50">
                      <span className="text-sm text-blue-700">
                        {userAnswer.answerText}
                      </span>
                    </div>
                  </div>
                )}

                {/* Correct Answer */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-800">
                      الإجابة الصحيحة:
                    </span>
                  </div>
                  <div className="bg-white border border-green-200 rounded p-2 dark:bg-zinc-800 dark:border-green-800/50">
                    <span className="text-sm text-green-700">
                      <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>{question.options.find((opt) => opt.isCorrect)
                        ?.optionText || "لا توجد إجابة صحيحة محددة"}</span>
                    </span>
                  </div>
                </div>

                {/* Show if user's answer was correct or not */}
                {userAnswer?.answerText && (
                  <div
                    className={`border rounded-lg p-3 ${
                      question.options
                        .filter((opt) => opt.isCorrect)
                        .some((opt) => {
                          const correctAnswer = opt.optionText?.trim();
                          const userAnswerText = userAnswer.answerText?.trim();
                          if (question.caseSensitive) {
                            return userAnswerText === correctAnswer;
                          }
                          return (
                            userAnswerText?.toLowerCase() ===
                            correctAnswer?.toLowerCase()
                          );
                        })
                        ? "bg-green-50 border-green-200"
                        : "bg-red-50 border-red-200"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {question.options
                        .filter((opt) => opt.isCorrect)
                        .some((opt) => {
                          const correctAnswer = opt.optionText?.trim();
                          const userAnswerText = userAnswer.answerText?.trim();
                          if (question.caseSensitive) {
                            return userAnswerText === correctAnswer;
                          }
                          return (
                            userAnswerText?.toLowerCase() ===
                            correctAnswer?.toLowerCase()
                          );
                        }) ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-medium text-green-800">
                            إجابة صحيحة ✓
                          </span>
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4 text-red-600" />
                          <span className="text-sm font-medium text-red-800">
                            إجابة خاطئة ✗
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {question.type === "SHORT_ANSWER" && (
          <div className="space-y-3" dir="rtl">
            {!reviewMode ? (
              <Input
                value={currentAnswer?.answerText || ""}
                onChange={(e) =>
                  onAnswerChange(question.id, { answerText: e.target.value })
                }
                placeholder="اكتب إجابتك هنا..."
                className="w-full"
              />
            ) : (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">
                    إجابتك:
                  </span>
                </div>
                <div className="bg-white border border-blue-200 rounded p-2 dark:bg-zinc-800 dark:border-blue-800/50">
                  <span className="text-sm text-blue-700">
                    <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>{userAnswer?.answerText || "لا توجد إجابة"}</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {question.type === "LONG_ANSWER" && (
          <div className="space-y-3" dir="rtl">
            {!reviewMode ? (
              <Textarea
                value={currentAnswer?.answerText || ""}
                onChange={(e) =>
                  onAnswerChange(question.id, { answerText: e.target.value })
                }
                placeholder="اكتب إجابتك هنا..."
                className="w-full min-h-[100px]"
              />
            ) : (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">
                    إجابتك:
                  </span>
                </div>
                <div className="bg-white border border-blue-200 rounded p-2 max-h-40 overflow-y-auto dark:bg-zinc-800 dark:border-blue-800/50">
                  <span className="text-sm text-blue-700 whitespace-pre-wrap">
                    <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>{userAnswer?.answerText || "لا توجد إجابة"}</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {question.type === "NUMERIC" && (
          <div className="space-y-3" dir="rtl">
            {!reviewMode ? (
              <Input
                type="number"
                value={currentAnswer?.answerNumber || ""}
                onChange={(e) =>
                  onAnswerChange(question.id, {
                    answerNumber: parseFloat(e.target.value) || undefined,
                  })
                }
                placeholder="اكتب الرقم هنا..."
                className="w-full"
                min={question.minValue}
                max={question.maxValue}
              />
            ) : (
              <div className="space-y-3">
                {/* User's Answer */}
                {userAnswer?.answerNumber !== undefined &&
                  userAnswer?.answerNumber !== null && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-800">
                          إجابتك:
                        </span>
                      </div>
                      <div className="bg-white border border-blue-200 rounded p-2 dark:bg-zinc-800 dark:border-blue-800/50">
                        <span className="text-sm text-blue-700">
                          {userAnswer.answerNumber}
                        </span>
                      </div>
                    </div>
                  )}

                {/* Correct Answer */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-800">
                      الإجابة الصحيحة:
                    </span>
                  </div>
                  <div className="bg-white border border-green-200 rounded p-2 dark:bg-zinc-800 dark:border-green-800/50">
                    <span className="text-sm text-green-700">
                      <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>{question.options.find((opt) => opt.isCorrect)
                        ?.optionText || "لا توجد إجابة صحيحة محددة"}</span>
                    </span>
                  </div>
                </div>

                {/* Show if user's answer was correct or not */}
                {userAnswer?.answerNumber !== undefined &&
                  userAnswer?.answerNumber !== null && (
                    <div
                      className={`border rounded-lg p-3 ${
                        question.options
                          .filter((opt) => opt.isCorrect)
                          .some((opt) => {
                            const correctAnswer = parseFloat(
                              opt.optionText || "0"
                            );
                            const userAnswerNumber =
                              userAnswer.answerNumber || 0;
                            return (
                              Math.abs(userAnswerNumber - correctAnswer) < 0.001
                            );
                          })
                          ? "bg-green-50 border-green-200"
                          : "bg-red-50 border-red-200"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {question.options
                          .filter((opt) => opt.isCorrect)
                          .some((opt) => {
                            const correctAnswer = parseFloat(
                              opt.optionText || "0"
                            );
                            const userAnswerNumber =
                              userAnswer.answerNumber || 0;
                            return (
                              Math.abs(userAnswerNumber - correctAnswer) < 0.001
                            );
                          }) ? (
                          <>
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm font-medium text-green-800">
                              إجابة صحيحة ✓
                            </span>
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-4 h-4 text-red-600" />
                            <span className="text-sm font-medium text-red-800">
                              إجابة خاطئة ✗
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  )}
              </div>
            )}
          </div>
        )}

        {/* Question Explanation (shown after completion) */}
        {showResults && question.explanation && (
          <div
            className="bg-green-50 border border-green-200 rounded-lg p-3"
            dir="rtl"
          >
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-green-800 mb-1">
                  التفسير:
                </p>
                <p className="text-sm text-green-700">{question.explanation}</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
