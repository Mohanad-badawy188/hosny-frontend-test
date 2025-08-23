import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { QuizStep } from "./QuizModal";

interface QuizStepsProps {
  currentStep: QuizStep;
}

const steps = [
  { id: "info", label: "معلومات الاختبار", icon: "1" },
  { id: "question", label: "الأسئلة", icon: "2" },
  { id: "settings", label: "الإعدادات", icon: "3" },
] as const;

export function QuizSteps({ currentStep }: QuizStepsProps) {
  const currentIndex = steps.findIndex((step) => step.id === currentStep);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6" dir="rtl">
      {/* Mobile Stepper */}
      <div className="flex md:hidden items-center justify-between mb-6">
        <div className="flex items-center space-x-2 space-x-reverse">
          <div
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300",
              "bg-gradient-to-br from-[#c44c6b] to-[#a83d56] text-white shadow-lg shadow-[#c44c6b]/25"
            )}
          >
            {currentIndex + 1}
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 font-medium">
              خطوة {currentIndex + 1} من {steps.length}
            </span>
            <span className="text-sm font-bold text-[#c44c6b]">
              {steps[currentIndex]?.label}
            </span>
          </div>
        </div>
        <div className="flex-1 mx-4">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-[#c44c6b] to-[#a83d56] h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${((currentIndex + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Desktop Stepper */}
      <div className="hidden md:flex justify-between items-center relative gap-0">
        {/* Background Line */}
        <div className="absolute top-6 right-0 left-0 h-0.5 bg-gradient-to-l from-gray-200 via-gray-200 to-gray-200 " />
        <div
          className="absolute top-6 right-0 h-0.5 bg-gradient-to-l from-[#c44c6b] to-[#a83d56] transition-all duration-700 ease-out"
          style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((step, index) => (
          <div
            key={step.id}
            className={`flex flex-col  relative z-10 ${
              index === 0
                ? "items-start"
                : index === steps.length - 1
                ? "items-end"
                : "justify-center"
            }`}
          >
            {/* Step Circle */}
            <div
              className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border-4 shadow-lg relative",
                index < currentIndex
                  ? "bg-gradient-to-br from-[#c44c6b] to-[#a83d56] text-white border-[#c44c6b] shadow-[#c44c6b]/30 scale-105"
                  : index === currentIndex
                  ? "bg-gradient-to-br from-[#c44c6b] to-[#a83d56] text-white border-[#c44c6b] shadow-[#c44c6b]/40 ring-4 ring-[#c44c6b]/20 scale-110"
                  : "bg-white text-gray-400 border-gray-200 shadow-gray-200/50 hover:border-[#c44c6b]/30 hover:text-[#c44c6b]/70"
              )}
            >
              {index < currentIndex ? (
                <Check className="h-5 w-5 text-white" />
              ) : (
                <span className="font-bold">{index + 1}</span>
              )}

              {/* Pulse animation for current step */}
              {index === currentIndex && (
                <div className="absolute inset-0 rounded-full bg-[#c44c6b] animate-ping opacity-20" />
              )}
            </div>

            {/* Step Label */}
            <div className="mt-3 text-center max-w-[120px]">
              <span
                className={cn(
                  "text-sm font-bold transition-all duration-300 block leading-tight",
                  index <= currentIndex ? "text-[#c44c6b]" : "text-gray-400"
                )}
              >
                {step.label}
              </span>

              {/* Status indicator */}
              <span
                className={cn(
                  "text-xs mt-1 transition-all duration-300 block",
                  index < currentIndex
                    ? "text-green-600 font-medium"
                    : index === currentIndex
                    ? "text-[#c44c6b] font-medium"
                    : "text-gray-400"
                )}
              >
                {index < currentIndex
                  ? "مكتمل"
                  : index === currentIndex
                  ? "جاري"
                  : "في الانتظار"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Progress Summary */}
      <div className="mt-6 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#c44c6b]/10 to-[#a83d56]/10 rounded-full border border-[#c44c6b]/20">
          <span className="text-sm text-[#c44c6b] font-medium">
            التقدم: {currentIndex + 1} من {steps.length} خطوات
          </span>
          <div className="mr-2 w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#c44c6b] to-[#a83d56] transition-all duration-500 ease-out"
              style={{ width: `${((currentIndex + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
