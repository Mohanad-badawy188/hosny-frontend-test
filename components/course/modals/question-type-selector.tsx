"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  Circle,
  CheckSquare2,
  PenTool,
  FileText,
  MessageCircle,
  ImageIcon,
  Sparkles,
  ArrowRightLeft,
} from "lucide-react";
import type { QuestionType } from "./QuizModal";

interface QuestionTypeSelectorProps {
  onSelectType: (type: QuestionType) => void;
  onCancel: () => void;
}

const questionTypes = [
  {
    type: "true-false" as QuestionType,
    label: "صح/خطأ",
    icon: CheckCircle2,
    gradient: "from-blue-500 to-blue-600",
    hoverGradient: "from-blue-600 to-blue-700",
    description: "يختار الطلاب بين صح أو خطأ",
  },
  {
    type: "single-choice" as QuestionType,
    label: "اختيار واحد",
    icon: Circle,
    gradient: "from-emerald-500 to-emerald-600",
    hoverGradient: "from-emerald-600 to-emerald-700",
    description: "يختار الطلاب إجابة واحدة صحيحة",
  },
  {
    type: "multiple-choice" as QuestionType,
    label: "اختيار متعدد",
    icon: CheckSquare2,
    gradient: "from-purple-500 to-purple-600",
    hoverGradient: "from-purple-600 to-purple-700",
    description: "يمكن للطلاب اختيار عدة إجابات",
  },
  {
    type: "fill-blanks" as QuestionType,
    label: "املأ الفراغات",
    icon: PenTool,
    gradient: "from-amber-500 to-amber-600",
    hoverGradient: "from-amber-600 to-amber-700",
    description: "يملأ الطلاب الكلمات المفقودة",
  },
  {
    type: "short-answer" as QuestionType,
    label: "إجابة قصيرة",
    icon: FileText,
    gradient: "from-orange-500 to-orange-600",
    hoverGradient: "from-orange-600 to-orange-700",
    description: "يقدم الطلاب إجابات نصية مختصرة",
  },
  {
    type: "open-ended" as QuestionType,
    label: "سؤال مفتوح",
    icon: MessageCircle,
    gradient: "from-rose-500 to-rose-600",
    hoverGradient: "from-rose-600 to-rose-700",
    description: "يقدم الطلاب إجابات مفصلة",
  },
  {
    type: "matching" as QuestionType,
    label: "ربط وتوصيل",
    icon: ArrowRightLeft,
    gradient: "from-indigo-500 to-indigo-600",
    hoverGradient: "from-indigo-600 to-indigo-700",
    description: "يربط الطلاب بين العناصر والإجابات",
  },
];

export function QuestionTypeSelector({ onSelectType, onCancel }: QuestionTypeSelectorProps) {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border-2 border-[#c44c6b]/20 shadow-lg">
        <div className="space-y-4">
          <Label htmlFor="question-text" className="text-lg font-semibold text-[#c44c6b] flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#c44c6b]" />
            اكتب سؤالك هنا
          </Label>
          <Textarea
            id="question-text"
            placeholder="السؤال الأول..."
            className="text-lg min-h-[100px] border-2 border-[#c44c6b]/20 focus:border-[#c44c6b] rounded-xl resize-none font-arabic"
            dir="rtl"
          />

          <div className="flex items-center gap-4 pt-2">
            <Button
              variant="outline"
              size="sm"
              className="border-[#c44c6b]/20 text-[#c44c6b] hover:bg-[#c44c6b]/10 bg-transparent"
            >
              <ImageIcon className="h-4 w-4 ml-2" />
              إضافة صورة
            </Button>
            <span className="text-sm text-[#c44c6b]/60">اختياري</span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-xl font-bold text-[#c44c6b] mb-2">اختر نوع السؤال</h3>
          <p className="text-[#c44c6b]/70">اختر النوع المناسب لسؤالك</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {questionTypes.map((type) => {
            const IconComponent = type.icon;
            return (
              <button
                key={type.type}
                onClick={() => onSelectType(type.type)}
                className="group relative p-6 bg-white/80 backdrop-blur-sm border-2 border-[#c44c6b]/20 rounded-2xl hover:border-[#c44c6b]/40 hover:shadow-xl transition-all duration-300 text-right transform hover:scale-105"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-r ${type.gradient} group-hover:bg-gradient-to-r group-hover:${type.hoverGradient} text-white shadow-lg transition-all duration-300`}
                  >
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <span className="font-bold text-lg text-[#c44c6b] font-arabic">{type.label}</span>
                </div>

                <p className="text-sm text-[#c44c6b]/70 leading-relaxed font-arabic">{type.description}</p>

                <div className="absolute inset-0 bg-gradient-to-r from-[#c44c6b]/5 to-[#c44c6b]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-sans border-black" />
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between items-center pt-6 border-t-2 border-[#c44c6b]/20">
        <Button
          variant="outline"
          onClick={onCancel}
          className="border-2 border-[#c44c6b]/20 text-[#c44c6b] hover:bg-[#c44c6b]/10 font-medium px-8 py-3 rounded-xl text-base bg-transparent"
        >
          إلغاء
        </Button>
        <div className="text-sm text-[#c44c6b]/60 font-arabic">اختر نوع السؤال للمتابعة</div>
      </div>
    </div>
  );
}
