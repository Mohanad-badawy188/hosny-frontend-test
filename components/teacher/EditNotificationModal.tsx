"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { UpdateNotificationData, Notification } from "@/types/notification";
import {
  Bell,
  FileText,
  Loader2,
} from "lucide-react";

interface EditNotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (notificationId: string, data: UpdateNotificationData) => Promise<void>;
  notification: Notification | null;
  loading?: boolean;
}

export default function EditNotificationModal({
  isOpen,
  onClose,
  onUpdate,
  notification,
  loading = false,
}: EditNotificationModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [header, setHeader] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen && notification) {
      setHeader(notification.header);
      setDescription(notification.description);
      setErrors({});
    }
  }, [isOpen, notification]);

  const resetForm = () => {
    if (notification) {
      setHeader(notification.header);
      setDescription(notification.description);
    }
    setErrors({});
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!header.trim()) {
      newErrors.header = "العنوان مطلوب";
    }

    if (!description.trim()) {
      newErrors.description = "الوصف مطلوب";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!notification || !validateForm()) {
      return;
    }

    try {
      setIsSubmitting(true);

      const updateData: UpdateNotificationData = {
        header: header.trim(),
        description: description.trim(),
      };

      await onUpdate(notification.id, updateData);
    } catch (error) {
      console.error("Error updating notification:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || !notification) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-[700px] max-h-[95vh] overflow-y-auto"
        dir="rtl"
      >
        <DialogHeader className="pb-4 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-[#c44c6b] to-[#ad445f] rounded-xl flex items-center justify-center shadow-lg">
              <Bell className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold text-gray-900 mb-1">
                تعديل الإشعار
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-sm">
                {notification.course?.title || "دورة غير معروفة"}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Header Section */}
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 rounded-lg flex items-center justify-center">
                  <Bell className="w-4 h-4 text-[#c44c6b]" />
                </div>
                <Label className="text-base font-semibold text-gray-900">
                  معلومات الإشعار
                </Label>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="edit-header"
                  className="text-sm font-medium text-gray-700"
                >
                  العنوان *
                </Label>
                <Input
                  id="edit-header"
                  value={header}
                  onChange={(e) => setHeader(e.target.value)}
                  placeholder="عنوان الإشعار"
                  className={`h-11 text-base ${
                    errors.header
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                  }`}
                  required
                  disabled={isSubmitting}
                />
                {errors.header && (
                  <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                    <span>⚠️</span> {errors.header}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Description Section */}
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-[#c44c6b]" />
                </div>
                <Label className="text-base font-semibold text-gray-900">
                  الوصف
                </Label>
              </div>
              <Textarea
                id="edit-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="وصف الإشعار..."
                rows={6}
                className={`border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b] resize-none ${
                  errors.description
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : ""
                }`}
                required
                disabled={isSubmitting}
              />
              {errors.description && (
                <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                  <span>⚠️</span> {errors.description}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500">* الحقول المطلوبة</p>
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  onClose();
                  resetForm();
                }}
                disabled={isSubmitting || loading}
                className="px-6 py-2.5 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all duration-200 font-medium"
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || loading}
                className="px-8 py-2.5 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
              >
                {isSubmitting || loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>جاري التحديث...</span>
                  </>
                ) : (
                  <>
                    <Bell className="w-4 h-4" />
                    <span>تحديث الإشعار</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

