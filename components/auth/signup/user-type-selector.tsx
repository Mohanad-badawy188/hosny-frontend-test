"use client";

interface UserTypeSelectorProps {
  userType: "student" | "teacher";
  onUserTypeChange: (userType: "student" | "teacher") => void;
}

export function UserTypeSelector({
  userType,
  onUserTypeChange,
}: UserTypeSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
        نوع الحساب
      </label>
      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => onUserTypeChange("student")}
          className={`p-3 rounded-full border-2 transition-all duration-300 text-right ${
            userType === "student"
              ? "border-[#c44c6b] bg-[#c44c6b]/10 text-[#c44c6b]"
              : "border-gray-200 hover:border-gray-300"
          }`}
        >
          طالب
        </button>
        <button
          type="button"
          onClick={() => onUserTypeChange("teacher")}
          className={`p-3 rounded-full border-2 transition-all duration-300 text-right ${
            userType === "teacher"
              ? "border-[#c44c6b] bg-[#c44c6b]/10 text-[#c44c6b]"
              : "border-gray-200 hover:border-gray-300"
          }`}
        >
          مدرس
        </button>
      </div>
    </div>
  );
}
