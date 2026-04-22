"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  Square,
  ToggleLeft,
  Edit3,
  Link,
  ArrowUpDown,
  Hash,
  Star,
  Type,
  FileText,
  MapPin,
  Layers,
  Move,
  Sliders,
  PenTool,
  Mic,
  Video,
  X,
} from "lucide-react";
import { QuestionType } from "@/types/course";

interface CardBasedQuestionTypeSelectorProps {
  onSelectType: (type: QuestionType) => void;
  onCancel: () => void;
}

const questionTypes = [
  {
    type: "MULTIPLE_CHOICE" as QuestionType,
    title: "اختيار من متعدد",
    description: "إجابة واحدة صحيحة من عدة خيارات",
    icon: CheckCircle,
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    textColor: "text-blue-700",
    active: true,
  },
  {
    type: "MULTIPLE_SELECT" as QuestionType,
    title: "اختيار متعدد",
    description: "عدة إجابات صحيحة من عدة خيارات",
    icon: Square,
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    textColor: "text-green-700",
    active: true,
  },
  {
    type: "TRUE_FALSE" as QuestionType,
    title: "صح أم خطأ",
    description: "سؤال بإجابة صح أو خطأ",
    icon: ToggleLeft,
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    textColor: "text-purple-700",
    active: true,
  },
  {
    type: "FILL_IN_THE_BLANK" as QuestionType,
    title: "املأ الفراغات",
    description: "أكمل النص بالكلمات المناسبة",
    icon: Edit3,
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    textColor: "text-orange-700",
    active: true,
  },
  {
    type: "MATCHING" as QuestionType,
    title: "مطابقة",
    description: "ربط العناصر من قائمتين",
    icon: Link,
    color: "from-teal-500 to-teal-600",
    bgColor: "bg-teal-50",
    borderColor: "border-teal-200",
    textColor: "text-teal-700",
    active: false,
  },
  {
    type: "ORDERING" as QuestionType,
    title: "ترتيب",
    description: "ترتيب العناصر بالتسلسل الصحيح",
    icon: ArrowUpDown,
    color: "from-indigo-500 to-indigo-600",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-200",
    textColor: "text-indigo-700",
    active: false,
  },
  {
    type: "NUMERIC" as QuestionType,
    title: "إدخال رقمي",
    description: "إدخال إجابة رقمية",
    icon: Hash,
    color: "from-cyan-500 to-cyan-600",
    bgColor: "bg-cyan-50",
    borderColor: "border-cyan-200",
    textColor: "text-cyan-700",
    active: false,
  },
  {
    type: "RATING_SCALE" as QuestionType,
    title: "مقياس التقييم",
    description: "تقييم على مقياس من 1 إلى 5",
    icon: Star,
    color: "from-yellow-500 to-yellow-600",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    textColor: "text-yellow-700",
    active: false,
  },
  {
    type: "SHORT_ANSWER" as QuestionType,
    title: "إجابة قصيرة",
    description: "إجابة نصية قصيرة",
    icon: Type,
    color: "from-pink-500 to-pink-600",
    bgColor: "bg-pink-50",
    borderColor: "border-pink-200",
    textColor: "text-pink-700",
    active: false,
  },
  {
    type: "LONG_ANSWER" as QuestionType,
    title: "إجابة مطولة",
    description: "إجابة نصية مفصلة",
    icon: FileText,
    color: "from-rose-500 to-rose-600",
    bgColor: "bg-rose-50",
    borderColor: "border-rose-200",
    textColor: "text-rose-700",
    active: false,
  },
];

export default function CardBasedQuestionTypeSelector({
  onSelectType,
  onCancel,
}: CardBasedQuestionTypeSelectorProps) {
  const activeTypes = questionTypes.filter((type) => type.active);
  const inactiveTypes = questionTypes.filter((type) => !type.active);

  return (
    <div className="space-y-8" dir="rtl">
      {/* Header */}
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2 dark:text-zinc-100">
          اختر نوع السؤال
        </h3>
        <p className="text-gray-600 dark:text-zinc-400">اختر النوع المناسب من الأسئلة لاختبارك</p>
      </div>

      {/* Popular Types */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-zinc-100">
            الأسئلة المتاحة
          </h4>
          <Badge
            variant="outline"
            className="bg-green-50 text-green-700 border-green-200"
          >
            جاهزة للاستخدام
          </Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeTypes.map((questionType) => (
            <Card
              key={questionType.type}
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg border-2 hover:border-[#c44c6b] hover:scale-105 ${questionType.bgColor} ${questionType.borderColor}`}
              onClick={() => onSelectType(questionType.type)}
            >
              <CardHeader className="text-center pb-3">
                <div
                  className={`w-12 h-12 mx-auto rounded-full bg-gradient-to-r ${questionType.color} flex items-center justify-center text-white mb-3`}
                >
                  <questionType.icon className="w-6 h-6" />
                </div>
                <CardTitle
                  className={`text-base font-bold ${questionType.textColor}`}
                >
                  {questionType.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center pt-0">
                <p className="text-sm text-gray-600 leading-relaxed dark:text-zinc-400">
                  {questionType.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Other Types */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4 dark:text-zinc-100">
          أنواع إضافية قريباً
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {inactiveTypes.map((questionType) => (
            <Card
              key={questionType.type}
              className={`transition-all duration-300 opacity-60 cursor-not-allowed hover:shadow-md border hover:border-[#c44c6b] hover:scale-105 ${questionType.bgColor} ${questionType.borderColor}`}
              // onClick={() => onSelectType(questionType.type)}
            >
              <CardContent className="p-4 text-center">
                <div
                  className={`w-8 h-8 mx-auto rounded-full bg-gradient-to-r ${questionType.color} flex items-center justify-center text-white mb-2`}
                >
                  <questionType.icon className="w-4 h-4" />
                </div>
                <h5
                  className={`text-sm font-bold ${questionType.textColor} mb-1`}
                >
                  {questionType.title}
                </h5>
                <p className="text-xs text-gray-600 dark:text-zinc-400">
                  {questionType.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Cancel Button */}
      <div className="flex justify-center pt-4">
        <Button variant="outline" onClick={onCancel} className="px-8">
          <X className="w-4 h-4 ml-2" />
          إلغاء
        </Button>
      </div>
    </div>
  );
}
