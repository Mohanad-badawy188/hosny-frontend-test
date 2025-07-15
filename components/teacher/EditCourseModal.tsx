"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X, Loader2 } from "lucide-react";
import { Course } from "@/server-actions/teacher";

interface EditCourseModalProps {
  isOpen: boolean;
  courseData: Course | null;
  onClose: () => void;
  onSave: () => void;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  isSaving?: boolean;
}

export default function EditCourseModal({
  isOpen,
  courseData,
  onClose,
  onSave,
  onChange,
  isSaving = false,
}: EditCourseModalProps) {
  if (!isOpen || !courseData) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div
        className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">تعديل الدورة</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            disabled={isSaving}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        <div className="space-y-6">
          <div>
            <Label htmlFor="edit-title">عنوان الدورة *</Label>
            <Input
              id="edit-title"
              name="title"
              value={courseData.title}
              onChange={onChange}
              required
              disabled={isSaving}
            />
          </div>
          <div>
            <Label htmlFor="edit-description">وصف الدورة *</Label>
            <Textarea
              id="edit-description"
              name="description"
              value={courseData.description}
              onChange={onChange}
              required
              disabled={isSaving}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="edit-categories">التصنيفات *</Label>
              <Input
                id="edit-categories"
                name="categories"
                value={courseData.categories.join(", ")}
                onChange={onChange}
                placeholder="تصنيف 1, تصنيف 2, تصنيف 3"
                required
                disabled={isSaving}
              />
            </div>
            <div>
              <Label htmlFor="edit-duration">المدة (بالدقائق) *</Label>
              <Input
                id="edit-duration"
                name="duration"
                type="number"
                value={courseData.duration}
                onChange={onChange}
                required
                disabled={isSaving}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="edit-price">السعر *</Label>
              <Input
                id="edit-price"
                name="price"
                type="number"
                value={courseData.price}
                onChange={onChange}
                required
                disabled={isSaving}
              />
            </div>
            <div>
              <Label htmlFor="edit-level">المستوى *</Label>
              <Select
                value={courseData.level}
                onValueChange={(value) => {
                  // Create a synthetic event for the onChange handler
                  const syntheticEvent = {
                    target: {
                      name: "level",
                      value: value,
                    },
                  } as React.ChangeEvent<HTMLInputElement>;
                  onChange(syntheticEvent);
                }}
                disabled={isSaving}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر المستوى" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="BEGINNER">مبتدئ</SelectItem>
                  <SelectItem value="INTERMEDIATE">متوسط</SelectItem>
                  <SelectItem value="ADVANCED">متقدم</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex items-center space-x-3 space-x-reverse pt-4">
            <Button
              onClick={onSave}
              className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] disabled:opacity-50"
              disabled={isSaving}
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                  جاري الحفظ...
                </>
              ) : (
                "حفظ التعديلات"
              )}
            </Button>
            <Button onClick={onClose} variant="outline" disabled={isSaving}>
              إلغاء
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
