import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { QuizStep } from "./QuizModal";

interface QuizStepsProps {
  currentStep: QuizStep;
}

const steps = [
  { id: "info", label: "معلومات الاختبار" },
  { id: "question", label: "الأسئلة" },
  { id: "settings", label: "الإعدادات" },
] as const;

export function QuizSteps({ currentStep }: QuizStepsProps) {
  const currentIndex = steps.findIndex((step) => step.id === currentStep);

  return (
    <div className="flex items-center justify-center mt-4">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center font-sans text-black flex-col">
          <div className="flex items-center">
            <div
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 shadow-lg",
                index < currentIndex
                  ? "bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] text-white shadow-[#c44c6b]/30"
                  : index === currentIndex
                    ? "bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] text-white shadow-[#c44c6b]/30 ring-4 ring-[#c44c6b]/20"
                    : "bg-white text-[#c44c6b] border-2 border-[#c44c6b]/20 shadow-[#c44c6b]/10",
              )}
            >
              {index < currentIndex ? <Check className="h-5 w-5 text-white" /> : index + 1}
            </div>
            <span
              className={cn(
                "mr-3 text-sm font-semibold transition-all duration-300",
                index <= currentIndex ? "text-[#c44c6b]" : "text-[#c44c6b]/60",
              )}
            >
              {step.label}
            </span>
          </div>

          {index < steps.length - 1 && (
            <div
              className={cn(
                "w-20 h-1 mx-6 rounded-full transition-all duration-500",
                index < currentIndex
                  ? "bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] shadow-sm"
                  : "bg-[#c44c6b]/20",
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
