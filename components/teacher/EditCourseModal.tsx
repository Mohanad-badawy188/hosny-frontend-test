"use client";

import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X, Loader2, Upload, Plus } from "lucide-react";
import { Course, EditCourseData } from "@/types/course";

interface EditCourseModalProps {
  isOpen: boolean;
  courseData: Course | null;
  onClose: () => void;
  onSave: (data: EditCourseData) => void;
  isSaving?: boolean;
}

export default function EditCourseModal({
  isOpen,
  courseData,
  onClose,
  onSave,
  isSaving = false,
}: EditCourseModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [newCategory, setNewCategory] = useState("");
  const [price, setPrice] = useState(0);
  const [duration, setDuration] = useState(0);
  const [level, setLevel] = useState("مبتدئ");
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (courseData) {
      setTitle(courseData.title || "");
      setDescription(courseData.description || "");
      setCategories(courseData.categories?.map((cat) => cat.name) || []);
      setPrice(courseData.price || 0);
      setDuration(courseData.duration || 0);
      setLevel(courseData.level || "مبتدئ");
      setImagePreview(
        typeof courseData.thumbnail === "string" ? courseData.thumbnail : ""
      );
      setThumbnailFile(null);
      setNewCategory("");
      setErrors({});
    }
  }, [courseData]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          thumbnail: "حجم الصورة يجب أن يكون أقل من 5 ميجابايت",
        }));
        return;
      }
      if (!file.type.startsWith("image/")) {
        setErrors((prev) => ({
          ...prev,
          thumbnail: "يرجى اختيار ملف صورة صحيح",
        }));
        return;
      }
      setThumbnailFile(file);
      setErrors((prev) => ({ ...prev, thumbnail: "" }));
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setThumbnailFile(null);
    setImagePreview("");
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

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!title || title.length < 3)
      newErrors.title = "عنوان الدورة يجب أن يكون 3 أحرف على الأقل";
    if (!description || description.length < 10)
      newErrors.description = "وصف الدورة يجب أن يكون 10 أحرف على الأقل";
    if (!price || price < 1) newErrors.price = "السعر مطلوب";
    if (!duration || duration < 1) newErrors.duration = "مدة الدورة مطلوبة";
    if (!categories.length)
      newErrors.categories = "يرجى إضافة تصنيف واحد على الأقل";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({
      title,
      description,
      categories,
      price,
      duration,
      level,
      thumbnail: thumbnailFile || undefined,
    });
  };

  if (!isOpen || !courseData) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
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
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSave();
          }}
          className="space-y-6"
        >
          <div>
            <Label htmlFor="edit-title">عنوان الدورة *</Label>
            <Input
              id="edit-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="أدخل عنوان الدورة"
              className={errors.title ? "border-red-500" : ""}
              disabled={isSaving}
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">{errors.title}</p>
            )}
          </div>
          <div>
            <Label htmlFor="edit-description">وصف الدورة *</Label>
            <Textarea
              id="edit-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="أدخل وصف مفصل للدورة"
              className={errors.description ? "border-red-500" : ""}
              disabled={isSaving}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">{errors.description}</p>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="edit-price">سعر الدورة (ريال) *</Label>
              <Input
                id="edit-price"
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                placeholder="السعر بالريال السعودي"
                className={errors.price ? "border-red-500" : ""}
                disabled={isSaving}
              />
              {errors.price && (
                <p className="text-red-500 text-sm mt-1">{errors.price}</p>
              )}
            </div>
            <div>
              <Label htmlFor="edit-duration">مدة الدورة (بالدقائق) *</Label>
              <Input
                id="edit-duration"
                type="number"
                min="1"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                placeholder="مثال: 480 (8 ساعات)"
                className={errors.duration ? "border-red-500" : ""}
                disabled={isSaving}
              />
              {errors.duration && (
                <p className="text-red-500 text-sm mt-1">{errors.duration}</p>
              )}
            </div>
          </div>
          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              تصنيفات الدورة *
            </Label>
            <div className="space-y-3">
              <div className="flex gap-2">
                <Input
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  onKeyPress={handleCategoryKeyPress}
                  placeholder="أدخل تصنيف جديد"
                  className="flex-1"
                  disabled={isSaving}
                />
                <Button
                  type="button"
                  onClick={addCategory}
                  disabled={!newCategory.trim() || isSaving}
                  className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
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
                        disabled={isSaving}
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
              {errors.categories && (
                <p className="text-red-500 text-sm mt-1">{errors.categories}</p>
              )}
            </div>
          </div>
          <div>
            <Label
              htmlFor="edit-level"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              مستوى الدورة *
            </Label>
            <select
              id="edit-level"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className={`w-full p-3 border border-gray-300 rounded-lg focus:border-pink-500 focus:ring-pink-500 ${
                errors.level ? "border-red-500" : ""
              }`}
              disabled={isSaving}
            >
              <option value="مبتدئ">مبتدئ</option>
              <option value="متوسط">متوسط</option>
              <option value="متقدم">متقدم</option>
            </select>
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
              onClick={() => fileInputRef.current?.click()}
              style={{ cursor: "pointer" }}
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
                      handleRemoveImage();
                    }}
                    disabled={isSaving}
                  >
                    تغيير الصورة
                  </Button>
                </div>
              ) : (
                <div>
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 mb-2">انقر لتحديد صورة جديدة</p>
                  <p className="text-sm text-gray-500">PNG, JPG حتى 5MB</p>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                disabled={isSaving}
              />
            </div>
            {errors.thumbnail && (
              <p className="text-red-500 text-sm mt-1">{errors.thumbnail}</p>
            )}
          </div>
          <div className="flex items-center gap-4 pt-4">
            <Button
              type="submit"
              disabled={isSaving}
              className="flex-1 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] disabled:opacity-50"
            >
              {isSaving ? "جاري الحفظ..." : "حفظ التعديلات"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={isSaving}
            >
              إلغاء
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
