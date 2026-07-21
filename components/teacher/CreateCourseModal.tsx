"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, X, Plus } from "lucide-react";
import { createCourse, CreateCourseData } from "@/server-actions/teacher";
import {
  COURSE_SLUG_MAX_LENGTH,
  COURSE_SLUG_REGEX,
  isCourseSlugConflict,
} from "@/lib/course-url";
import { toast } from "react-toastify";

// Form validation schema
const createCourseSchema = z.object({
  title: z.string().min(3, "عنوان الدورة يجب أن يكون 3 أحرف على الأقل"),
  slug: z
    .string()
    .min(1, "رابط الدورة مطلوب")
    .max(COURSE_SLUG_MAX_LENGTH, `رابط الدورة يجب ألا يتجاوز ${COURSE_SLUG_MAX_LENGTH} حرفًا`)
    .regex(
      COURSE_SLUG_REGEX,
      "استخدم أحرفًا إنجليزية صغيرة وأرقامًا وشرطات فقط (مثال: intro-to-calculus)"
    ),
  description: z.string().min(10, "وصف الدورة يجب أن يكون 10 أحرف على الأقل"),
  price: z.string().min(1, "السعر مطلوب"),
  duration: z.string().min(1, "مدة الدورة مطلوبة"),
  level: z.enum(["مبتدئ", "متوسط", "متقدم"]),
});

type CreateCourseFormData = z.infer<typeof createCourseSchema>;

interface CreateCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function CreateCourseModal({
  isOpen,
  onClose,
  onSuccess,
}: CreateCourseModalProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [courseImage, setCourseImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [categories, setCategories] = useState<string[]>([]);
  const [newCategory, setNewCategory] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<CreateCourseFormData>({
    resolver: zodResolver(createCourseSchema),
    defaultValues: {
      title: "",
      slug: "",
      description: "",
      price: "",
      duration: "",
      level: "مبتدئ",
    },
  });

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

  const addCategory = () => {
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      setCategories([...categories, newCategory.trim()]);
      setNewCategory("");
    }
  };

  const removeCategory = (categoryToRemove: string) => {
    setCategories(categories.filter((cat) => cat !== categoryToRemove));
  };

  const handleCategoryKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCategory();
    }
  };

  const onSubmit = async (data: CreateCourseFormData) => {
    if (categories.length === 0) {
      toast.error("يرجى إضافة تصنيف واحد على الأقل");
      return;
    }

    setIsCreating(true);

    try {
      // Prepare course data for the server action
      const courseData: CreateCourseData = {
        title: data.title,
        slug: data.slug.trim(),
        description: data.description,
        categories: categories, // Use the categories array
        price: parseFloat(data.price),
        level: data.level,
        thumbnail: courseImage?.name || undefined,
      };
      // Call the server action
      const newCourse = await createCourse(courseData);

      // Duplicate slug: keep form values and let the teacher pick another slug
      if (isCourseSlugConflict(newCourse)) {
        toast.error("هذا الرابط مستخدم بالفعل. يرجى اختيار رابط آخر.");
        return;
      }

      // Show success message
      toast.success("تم إنشاء الدورة بنجاح! الدورة الآن في حالة المسودة");

      // Reset form and close modal
      reset();
      setCourseImage(null);
      setImagePreview("");
      setCategories([]);
      setNewCategory("");
      onClose();
      onSuccess();
    } catch (error) {
      console.error("Error creating course:", error);
      toast.error("حدث خطأ أثناء إنشاء الدورة. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsCreating(false);
    }
  };

  const resetForm = () => {
    reset();
    setCourseImage(null);
    setImagePreview("");
    setCategories([]);
    setNewCategory("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">إنشاء دورة جديدة</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              onClose();
              resetForm();
            }}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <Label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              عنوان الدورة *
            </Label>
            <Input
              id="title"
              {...register("title")}
              placeholder="أدخل عنوان الدورة"
              className={errors.title ? "border-red-500" : ""}
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <Label
              htmlFor="slug"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              رابط الدورة *
            </Label>
            <Input
              id="slug"
              dir="ltr"
              {...register("slug")}
              placeholder="intro-to-calculus"
              className={errors.slug ? "border-red-500" : ""}
            />
            <p className="text-gray-500 text-sm mt-1">
              يُستخدم في رابط الدورة: /course/your-slug
            </p>
            {errors.slug && (
              <p className="text-red-500 text-sm mt-1">{errors.slug.message}</p>
            )}
          </div>

          <div>
            <Label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              وصف الدورة *
            </Label>
            <Textarea
              id="description"
              {...register("description")}
              rows={4}
              placeholder="أدخل وصف مفصل للدورة"
              className={errors.description ? "border-red-500" : ""}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label
                htmlFor="price"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                سعر الدورة (ريال) *
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                {...register("price")}
                placeholder="السعر بالريال السعودي"
                className={errors.price ? "border-red-500" : ""}
              />
              {errors.price && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.price.message}
                </p>
              )}
            </div>

            <div>
              <Label
                htmlFor="duration"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                مدة الدورة (بالدقائق) *
              </Label>
              <Input
                id="duration"
                type="number"
                min="1"
                {...register("duration")}
                placeholder="مثال: 480 (8 ساعات)"
                className={errors.duration ? "border-red-500" : ""}
              />
              {errors.duration && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.duration.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              تصنيفات الدورة *
            </Label>
            <div className="space-y-3">
              {/* Add category input */}
              <div className="flex gap-2">
                <Input
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  onKeyPress={handleCategoryKeyPress}
                  placeholder="أدخل تصنيف جديد"
                  className="flex-1"
                />
                <Button
                  type="button"
                  onClick={addCategory}
                  disabled={!newCategory.trim()}
                  className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              {/* Categories display */}
              {categories.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {categories.map((category, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm"
                    >
                      <span>{category}</span>
                      <button
                        type="button"
                        onClick={() => removeCategory(category)}
                        className="text-pink-600 hover:text-pink-800"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {categories.length === 0 && (
                <p className="text-gray-500 text-sm">
                  لم يتم إضافة أي تصنيفات بعد
                </p>
              )}
            </div>
          </div>

          <div>
            <Label
              htmlFor="level"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              مستوى الدورة *
            </Label>
            <select
              id="level"
              {...register("level")}
              className={`w-full p-3 border border-gray-300 rounded-lg focus:border-pink-500 focus:ring-pink-500 ${
                errors.level ? "border-red-500" : ""
              }`}
            >
              <option value="مبتدئ">مبتدئ</option>
              <option value="متوسط">متوسط</option>
              <option value="متقدم">متقدم</option>
            </select>
            {errors.level && (
              <p className="text-red-500 text-sm mt-1">
                {errors.level.message}
              </p>
            )}
          </div>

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
                  <p className="text-green-600 font-medium">
                    تم تحميل الصورة بنجاح
                  </p>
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

          <div className="flex items-center gap-4 pt-4">
            <Button
              type="submit"
              disabled={isCreating}
              className="flex-1 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] disabled:opacity-50"
            >
              {isCreating ? "جاري الإنشاء..." : "إنشاء الدورة"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onClose();
                resetForm();
              }}
              className="flex-1"
              disabled={isCreating}
            >
              إلغاء
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
