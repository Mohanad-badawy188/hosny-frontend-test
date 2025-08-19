"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle, Trophy, RotateCcw } from "lucide-react";

interface QuizResponse {
  questionId: string;
  answer: string | string[];
  timeSpent: number;
}

interface StudentQuiz {
  id: string;
  title: string;
  description: string;
  timeLimit?: number;
  totalQuestions: number;
  totalPoints: number;
}

interface QuizResultsModalProps {
  quiz: StudentQuiz;
  responses: Record<string, QuizResponse>;
  onClose: () => void;
}

export function QuizResultsModal({ quiz, responses, onClose }: QuizResultsModalProps) {
  // Mock results calculation - replace with actual grading logic
  const mockResults = {
    score: 6,
    maxScore: 8,
    percentage: 75,
    isPassed: true,
    timeSpent: 1200, // 20 minutes
    correctAnswers: 3,
    incorrectAnswers: 1,
    passingScore: 70,
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <Card className="w-full max-w-2xl border-2 border-gray-200">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
            {mockResults.isPassed ? (
              <Trophy className="h-8 w-8 text-green-600" />
            ) : (
              <XCircle className="h-8 w-8 text-red-600" />
            )}
          </div>

          <div>
            <CardTitle className="text-2xl text-[#c44c6b]">
              {mockResults.isPassed ? "تهانينا!" : "اكتمل الاختبار"}
            </CardTitle>
            <p className="text-muted-foreground mt-2">
              {mockResults.isPassed
                ? "لقد نجحت في الاختبار بنجاح!"
                : "لم تحقق النتيجة المطلوبة هذه المرة."}
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl font-bold text-[#c44c6b] mb-2">
              {mockResults.score}/{mockResults.maxScore}
            </div>
            <div className="text-xl text-muted-foreground">{mockResults.percentage}%</div>
            <Progress value={mockResults.percentage} className="mt-4" />
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Score Breakdown */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border rounded-lg border-green-200 bg-green-50">
              <div className="text-2xl font-bold text-green-600">{mockResults.correctAnswers}</div>
              <div className="text-sm text-muted-foreground">صحيح</div>
            </div>

            <div className="text-center p-4 border rounded-lg border-red-200 bg-red-50">
              <div className="text-2xl font-bold text-red-600">{mockResults.incorrectAnswers}</div>
              <div className="text-sm text-muted-foreground">خطأ</div>
            </div>

            <div className="text-center p-4 border rounded-lg border-[#c44c6b]/20 bg-[#c44c6b]/5">
              <div className="text-2xl font-bold text-[#c44c6b]">{mockResults.percentage}%</div>
              <div className="text-sm text-muted-foreground">النتيجة</div>
            </div>

            <div className="text-center p-4 border rounded-lg border-blue-200 bg-blue-50">
              <div className="text-2xl font-bold text-blue-600">{formatTime(mockResults.timeSpent)}</div>
              <div className="text-sm text-muted-foreground">الوقت</div>
            </div>
          </div>

          {/* Pass/Fail Status */}
          <div className="flex items-center justify-center gap-2 p-4 border rounded-lg">
            {mockResults.isPassed ? (
              <>
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="font-medium text-green-600">
                  نجح (المطلوب: {mockResults.passingScore}%)
                </span>
              </>
            ) : (
              <>
                <XCircle className="h-5 w-5 text-red-600" />
                <span className="font-medium text-red-600">
                  لم ينجح (المطلوب: {mockResults.passingScore}%)
                </span>
              </>
            )}
          </div>

          {/* Quiz Details */}
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex justify-between">
              <span>الاختبار:</span>
              <span className="font-medium">{quiz.title}</span>
            </div>
            <div className="flex justify-between">
              <span>الأسئلة:</span>
              <span className="font-medium">{quiz.totalQuestions}</span>
            </div>
            <div className="flex justify-between">
              <span>مجموع النقاط:</span>
              <span className="font-medium">{quiz.totalPoints}</span>
            </div>
            <div className="flex justify-between">
              <span>الوقت المحدد:</span>
              <span className="font-medium">{quiz.timeLimit ? `${quiz.timeLimit} دقيقة` : "لا يوجد حد"}</span>
            </div>
            <div className="flex justify-between">
              <span>تاريخ الإكمال:</span>
              <span className="font-medium">{new Date().toLocaleString('ar-SA')}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button 
              onClick={onClose} 
              className="flex-1 bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b]"
            >
              العودة للدورة
            </Button>
            {!mockResults.isPassed && (
              <Button 
                variant="outline" 
                className="flex items-center gap-2 bg-transparent border-[#c44c6b] text-[#c44c6b] hover:bg-[#c44c6b] hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
                إعادة الاختبار
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
