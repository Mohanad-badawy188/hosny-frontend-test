import { Loader2 } from "lucide-react";
import { Button } from "../ui/button";

export default function ConfirmDeleteModal({
  isOpen,
  onConfirm,
  onClose,
  title = "تأكيد الحذف ",
  description = "هل أنت متأكد أنك تريد الحذف؟ لا يمكن التراجع عن هذا الإجراء.",
  confirmText = "حذف",
  cancelText = "إلغاء",
  isDeleting = false,
}: {
  isOpen: boolean;
  onConfirm: () => void;
  onClose: () => void;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  isDeleting?: boolean;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full" dir="rtl">
        <h3 className="text-xl font-bold mb-4">{title}</h3>
        <p className="mb-6">{description}</p>
        <div className="flex items-center space-x-3 space-x-reverse">
          <Button
            onClick={onConfirm}
            className="bg-red-600 hover:bg-red-700 text-white"
            disabled={isDeleting}
          >
            {isDeleting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              confirmText
            )}
          </Button>
          <Button onClick={onClose} variant="outline" disabled={isDeleting}>
            {cancelText}
          </Button>
        </div>
      </div>
    </div>
  );
}
