"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import type { Quiz } from "./QuizModal";

interface QuizInfoStepProps {
  quiz: Quiz;
  setQuiz: (quiz: Quiz) => void;
}

export function QuizInfoStep({ quiz, setQuiz }: QuizInfoStepProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="quiz-title">عنوان الاختبار</Label>
        <Input
          id="quiz-title"
          placeholder="أدخل عنوان الاختبار"
          value={quiz.title}
          onChange={(e) => setQuiz({ ...quiz, title: e.target.value })}
          dir="rtl"
          className="border-2 border-gray-200 focus:border-[#c44c6b] rounded-lg"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="quiz-description">وصف الاختبار (اختياري)</Label>
        <Textarea
          id="quiz-description"
          placeholder="أدخل وصف الاختبار"
          value={quiz.description}
          onChange={(e) => setQuiz({ ...quiz, description: e.target.value })}
          rows={4}
          dir="rtl"
          className="border-2 border-gray-200 focus:border-[#c44c6b] rounded-lg"
        />
      </div>
    </div>
  );
}
