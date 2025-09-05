"use client";

import { Lesson } from "@/types/course";
import QuizViewer from "./QuizViewer";
import { sampleQuiz } from "./sampleQuizData";

// Demo component to test the frontend-only quiz system
export default function QuizDemo() {
  const sampleLesson: Lesson = {
    id: "demo-lesson",
    title: "اختبار تجريبي - الجغرافيا المصرية",
    description: "اختبار تجريبي لنظام الاختبارات الجديد",
    notes:
      "هذا اختبار تجريبي لاختبار النظام الجديد. لا توجد قيود زمنية ويمكنك إعادة المحاولة عدة مرات.",
    order: 1,
    duration: 0,
    type: "QUIZ",
    isPreview: false,
    moduleId: "demo-module",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    completed: false,
    quiz: sampleQuiz,
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          نظام الاختبارات الجديد - عرض تجريبي
        </h1>
        <p className="text-gray-600">
          هذا عرض تجريبي لنظام الاختبارات الجديد المطور بالكامل في الواجهة
          الأمامية. يمكنك تجربة جميع الميزات بدون أي قيود!
        </p>
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">المميزات:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• لا توجد قيود زمنية</li>
            <li>• عدد محاولات غير محدود</li>
            <li>• مراجعة الإجابات الصحيحة</li>
            <li>• حفظ سجل المحاولات في الجلسة</li>
            <li>• واجهة عربية بالكامل</li>
            <li>• أنواع أسئلة متعددة</li>
          </ul>
        </div>
      </div>

      <QuizViewer lesson={sampleLesson} />
    </div>
  );
}
