"use client";

import Link from "next/link";

interface TermsCheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export function TermsCheckbox({
  checked,
  onCheckedChange,
}: TermsCheckboxProps) {
  return (
    <label className="flex items-center">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onCheckedChange(e.target.checked)}
        className="rounded border-gray-300 text-[#c44c6b] focus:ring-[#c44c6b]"
        required
      />
      <span className="mr-2 text-sm text-gray-600 text-right">
        أوافق على{" "}
        <Link href="/terms-and-conditions" className="text-[#c44c6b] hover:text-[#ad445f]">
          الشروط والأحكام
        </Link>
      </span>
    </label>
  );
}
