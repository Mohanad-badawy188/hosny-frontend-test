"use client";

import { useRef } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import { toast } from "react-toastify";

interface CourseImageUploadProps {
  courseImage: File | null;
  setCourseImage: (file: File | null) => void;
  imagePreview: string;
  setImagePreview: (preview: string) => void;
}

export default function CourseImageUpload({
  courseImage,
  setCourseImage,
  imagePreview,
  setImagePreview,
}: CourseImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("حجم الصورة يجب أن يكون أقل من 5 ميجابايت");
        return;
      }

      // Validate file type
      if (!file.type.startsWith("image/")) {
        toast.error("يرجى اختيار ملف صورة صحيح");
        return;
      }

      setCourseImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("حجم الصورة يجب أن يكون أقل من 5 ميجابايت");
        return;
      }

      setCourseImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  return (
    <div>
      <Label className="block text-sm font-medium text-gray-700 mb-2">
        صورة الدورة (اختياري)
      </Label>
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-300 ${
          imagePreview
            ? "border-green-300 bg-green-50"
            : "border-gray-300 hover:border-pink-500"
        }`}
        onDrop={handleImageDrop}
        onDragOver={handleDragOver}
        onClick={() => fileInputRef.current?.click()}
      >
        {imagePreview ? (
          <div className="space-y-4">
            <img
              src={imagePreview}
              alt="Course preview"
              className="w-32 h-32 object-contain rounded-lg mx-auto"
            />
            <p className="text-green-600 font-medium">تم تحميل الصورة بنجاح</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setCourseImage(null);
                setImagePreview("");
              }}
            >
              تغيير الصورة
            </Button>
          </div>
        ) : (
          <div>
            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600 mb-2">
              اسحب وأفلت الصورة هنا أو انقر للتحديد
            </p>
            <p className="text-sm text-gray-500">PNG, JPG حتى 5MB</p>
          </div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>
    </div>
  );
}
