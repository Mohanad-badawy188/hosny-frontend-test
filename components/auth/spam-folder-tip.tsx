"use client";

import { Lightbulb } from "lucide-react";

export function SpamFolderTip() {
  return (
    <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm border border-gray-200 shadow-sm dark:bg-zinc-800 dark:text-white dark:border-zinc-600">
      <span className="text-right">
        إذا لم يصلك البريد، يرجى التحقق من مجلد (البريد غير المرغوب فيه أو Junk أو Spam)
      </span>
      <Lightbulb className="w-4 h-4 text-yellow-500 flex-shrink-0" />
    </div>
  );
}
