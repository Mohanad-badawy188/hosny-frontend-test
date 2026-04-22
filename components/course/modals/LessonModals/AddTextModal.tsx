"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { createGenericLesson } from "@/server-actions/teacher";

interface AddTextModalProps {
  show: boolean;
  onClose: () => void;
  moduleId: string;
  refetchCourse: () => void;
}

export default function AddTextModal({
  show,
  onClose,
  moduleId,
  refetchCourse,
}: AddTextModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isPreview, setIsPreview] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<{
    title: string;
    description: string;
    order: string;
    content: string;
  }>();

  const onSubmit = async (data: {
    title: string;
    description: string;
    order: string;
    content: string;
  }) => {
    if (!data.content?.trim()) {
      toast.error("أدخل محتوى النص");
      return;
    }
    try {
      setIsLoading(true);
      await createGenericLesson(moduleId, {
        title: data.title,
        description: data.description || "",
        type: "TEXT",
        order: +data.order,
        isPreview,
        duration: 0,
        text: {
          content: data.content.trim(),
        },
      });
      toast.success("تم إضافة الدرس النصي بنجاح");
      reset();
      setIsPreview(false);
      onClose();
      refetchCourse();
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "حدث خطأ أثناء إضافة الدرس";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={show} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto dark:border-border dark:bg-card" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center text-slate-900 dark:text-zinc-100">
            إضافة درس نصي
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="title">عنوان الدرس *</Label>
            <Input
              id="title"
              {...register("title", { required: "العنوان مطلوب" })}
              placeholder="عنوان الدرس"
              className="mt-1"
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="description">الوصف (اختياري)</Label>
            <Input
              id="description"
              {...register("description")}
              placeholder="وصف مختصر"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="order">ترتيب الدرس *</Label>
            <Input
              id="order"
              type="number"
              min="0"
              {...register("order", { required: "الترتيب مطلوب" })}
              placeholder="0"
              className="mt-1"
            />
            {errors.order && (
              <p className="text-red-500 text-sm mt-1">{errors.order.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="content">المحتوى النصي *</Label>
            <Textarea
              id="content"
              {...register("content", { required: "المحتوى مطلوب" })}
              placeholder="اكتب محتوى الدرس هنا..."
              rows={10}
              className="mt-1 resize-y"
            />
            {errors.content && (
              <p className="text-red-500 text-sm mt-1">
                {errors.content.message}
              </p>
            )}
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="preview">درس معاينة (مجاني)</Label>
            <Switch
              id="preview"
              checked={isPreview}
              onCheckedChange={setIsPreview}
            />
          </div>
          <div className="flex gap-2 justify-end pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              إلغاء
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                "إضافة الدرس"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
