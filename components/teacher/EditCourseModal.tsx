"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { Course } from "@/server-actions/teacher";

interface EditCourseModalProps {
  isOpen: boolean;
  courseData: Course | null;
  onClose: () => void;
  onSave: () => void;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

export default function EditCourseModal({
  isOpen,
  courseData,
  onClose,
  onSave,
  onChange,
}: EditCourseModalProps) {
  if (!courseData) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-right">تعديل الدورة</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              عنوان الدورة
            </Label>
            <Input
              id="title"
              name="title"
              value={courseData.title}
              onChange={onChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              وصف الدورة
            </Label>
            <Textarea
              id="description"
              name="description"
              value={courseData.description}
              onChange={onChange}
              className="col-span-3"
              rows={3}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="price" className="text-right">
              السعر
            </Label>
            <Input
              id="price"
              name="price"
              type="number"
              value={courseData.price}
              onChange={onChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="level" className="text-right">
              المستوى
            </Label>
            <Select
              value={courseData.level}
              onValueChange={(value) => {
                // Handle level change
              }}
            >
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="اختر المستوى" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="BEGINNER">مبتدئ</SelectItem>
                <SelectItem value="INTERMEDIATE">متوسط</SelectItem>
                <SelectItem value="ADVANCED">متقدم</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="duration" className="text-right">
              المدة (بالساعات)
            </Label>
            <Input
              id="duration"
              name="duration"
              type="number"
              value={courseData.duration}
              onChange={onChange}
              className="col-span-3"
            />
          </div>
        </div>
        <div className="flex justify-end space-x-2 space-x-reverse">
          <Button variant="outline" onClick={onClose}>
            إلغاء
          </Button>
          <Button onClick={onSave}>حفظ التغييرات</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
