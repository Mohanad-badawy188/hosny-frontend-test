import { Label } from "@/components/ui/label";
import { UseFormRegister, FieldErrors } from "react-hook-form";

interface CourseLanguageProps {
  register: UseFormRegister<any>;
  errors: FieldErrors<any>;
}

export default function CourseLanguage({
  register,
  errors,
}: CourseLanguageProps) {
  const languages = [
    { value: "العربية", label: "العربية" },
    { value: "English", label: "English" },
    { value: "Français", label: "Français" },
    { value: "Español", label: "Español" },
    { value: "Deutsch", label: "Deutsch" },
    { value: "Italiano", label: "Italiano" },
    { value: "Português", label: "Português" },
    { value: "Русский", label: "Русский" },
    { value: "中文", label: "中文" },
    { value: "日本語", label: "日本語" },
    { value: "한국어", label: "한국어" },
    { value: "हिन्दी", label: "हिन्दी" },
    { value: "اردو", label: "اردو" },
    { value: "فارسی", label: "فارسی" },
    { value: "Türkçe", label: "Türkçe" },
  ];

  return (
    <div>
      <Label
        htmlFor="language"
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        لغة الدورة *
      </Label>
      <select
        id="language"
        {...register("language")}
        className={`w-full p-3 border border-gray-300 rounded-lg focus:border-pink-500 focus:ring-pink-500 ${
          errors.language ? "border-red-500" : ""
        }`}
      >
        <option value="">اختر لغة الدورة</option>
        {languages.map((language) => (
          <option key={language.value} value={language.value}>
            {language.label}
          </option>
        ))}
      </select>
      {errors.language && (
        <p className="text-red-500 text-sm mt-1">{errors.language.message}</p>
      )}
    </div>
  );
}
