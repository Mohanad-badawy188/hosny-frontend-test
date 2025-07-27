"use client";

import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, X, Plus, ArrowRight } from "lucide-react";
import { createCourse, CreateCourseData } from "@/server-actions/teacher";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import TeacherHeader from "@/components/teacher/TeacherHeader";

// Form validation schema
const createCourseSchema = z.object({
  title: z.string().min(3, "عنوان الدورة يجب أن يكون 3 أحرف على الأقل"),
  description: z.string().min(10, "وصف الدورة يجب أن يكون 10 أحرف على الأقل"),
  price: z.string().min(1, "السعر مطلوب"),
  duration: z.string().min(1, "مدة الدورة مطلوبة"),
  level: z.enum(["مبتدئ", "متوسط", "متقدم"]),
});

type CreateCourseFormData = z.infer<typeof createCourseSchema>;

export default function CreateCoursePage() {
  const [isCreating, setIsCreating] = useState(false);
  const [courseImage, setCourseImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [categories, setCategories] = useState<string[]>([]);
  const [newCategory, setNewCategory] = useState("");
  
  // New state for additional fields
  const [learningPoints, setLearningPoints] = useState<string[]>([]);
  const [newLearningPoint, setNewLearningPoint] = useState("");
  const [requirements, setRequirements] = useState<string[]>([]);
  const [newRequirement, setNewRequirement] = useState("");
  const [faqs, setFaqs] = useState<Array<{ question: string; answer: string }>>([]);
  const [newFaq, setNewFaq] = useState({ question: "", answer: "" });
  const [discountPercentage, setDiscountPercentage] = useState<string>("");
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<CreateCourseFormData>({
    resolver: zodResolver(createCourseSchema),
    defaultValues: {
      title: "",
      description: "",
      price: "",
      duration: "",
      level: "مبتدئ",
    },
  });

  const watchedPrice = watch("price");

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

  // Learning points functions
  const addLearningPoint = () => {
    if (newLearningPoint.trim() && !learningPoints.includes(newLearningPoint.trim())) {
      setLearningPoints([...learningPoints, newLearningPoint.trim()]);
      setNewLearningPoint("");
    }
  };

  const removeLearningPoint = (pointToRemove: string) => {
    setLearningPoints(learningPoints.filter((point) => point !== pointToRemove));
  };

  const handleLearningPointKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addLearningPoint();
    }
  };

  // Requirements functions
  const addRequirement = () => {
    if (newRequirement.trim() && !requirements.includes(newRequirement.trim())) {
      setRequirements([...requirements, newRequirement.trim()]);
      setNewRequirement("");
    }
  };

  const removeRequirement = (requirementToRemove: string) => {
    setRequirements(requirements.filter((req) => req !== requirementToRemove));
  };

  const handleRequirementKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addRequirement();
    }
  };

  // FAQ functions
  const addFaq = () => {
    if (newFaq.question.trim() && newFaq.answer.trim()) {
      setFaqs([...faqs, { ...newFaq }]);
      setNewFaq({ question: "", answer: "" });
    }
  };

  const removeFaq = (indexToRemove: number) => {
    setFaqs(faqs.filter((_, index) => index !== indexToRemove));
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
        description: data.description,
        categories: categories, // Use the categories array
        price: parseFloat(data.price),
        level: data.level,
        duration: parseInt(data.duration) || 0,
        thumbnail: courseImage || undefined,
      };
      console.log(courseData);
      // Call the server action
      const newCourse = await createCourse(courseData);
      console.log(newCourse);

      // Show success message
      toast.success("تم إنشاء الدورة بنجاح! الدورة الآن في حالة المسودة");

      // Reset form
      reset();
      setCourseImage(null);
      setImagePreview("");
      setCategories([]);
      setNewCategory("");

      // Redirect to teacher dashboard
      router.push("/teacher/dashboard");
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
    setLearningPoints([]);
    setNewLearningPoint("");
    setRequirements([]);
    setNewRequirement("");
    setFaqs([]);
    setNewFaq({ question: "", answer: "" });
    setDiscountPercentage("");
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50"
      dir="rtl"
    >
      {/* Header */}
      <TeacherHeader onCreateCourse={() => {}} />

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Button
              variant="ghost"
              onClick={() => router.push("/teacher/dashboard")}
              className="text-gray-600 hover:text-gray-800"
            >
              <ArrowRight className="w-5 h-5 ml-2" />
              العودة للوحة التحكم
            </Button>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">إنشاء دورة جديدة</h1>
          <p className="text-gray-600">أضف دورة جديدة إلى منصتك التعليمية</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                  htmlFor="discount"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  نسبة الخصم % (اختياري)
                </Label>
                <Input
                  id="discount"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={discountPercentage}
                  onChange={(e) => setDiscountPercentage(e.target.value)}
                  placeholder="مثال: 20"
                  className="border-gray-300 focus:border-pink-500 focus:ring-pink-500"
                />
                {discountPercentage && (
                  <p className="text-green-600 text-sm mt-1">
                    السعر بعد الخصم: {(() => {
                      const price = parseFloat(watchedPrice || "0");
                      const discount = parseFloat(discountPercentage);
                      if (price && discount && discount <= 100) {
                        const discountedPrice = price - (price * discount / 100);
                        return `${discountedPrice.toFixed(2)} ريال`;
                      }
                      return "";
                    })()}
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

            {/* ما ستتعلمه في هذه الدورة */}
            <div>
              <Label className="block text-sm font-medium text-gray-700 mb-2">
                ما ستتعلمه في هذه الدورة (اختياري)
              </Label>
              <div className="space-y-3">
                <div className="flex gap-2">
                  <Input
                    value={newLearningPoint}
                    onChange={(e) => setNewLearningPoint(e.target.value)}
                    onKeyPress={handleLearningPointKeyPress}
                    placeholder="أدخل نقطة تعليمية جديدة"
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    onClick={addLearningPoint}
                    disabled={!newLearningPoint.trim()}
                    className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                {learningPoints.length > 0 && (
                  <div className="space-y-2">
                    {learningPoints.map((point, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 bg-blue-50 text-blue-800 px-3 py-2 rounded-lg"
                      >
                        <span className="text-sm">• {point}</span>
                        <button
                          type="button"
                          onClick={() => removeLearningPoint(point)}
                          className="text-blue-600 hover:text-blue-800 mr-auto"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {learningPoints.length === 0 && (
                  <p className="text-gray-500 text-sm">
                    لم يتم إضافة أي نقاط تعليمية بعد
                  </p>
                )}
              </div>
            </div>

            {/* المتطلبات */}
            <div>
              <Label className="block text-sm font-medium text-gray-700 mb-2">
                المتطلبات (اختياري)
              </Label>
              <div className="space-y-3">
                <div className="flex gap-2">
                  <Input
                    value={newRequirement}
                    onChange={(e) => setNewRequirement(e.target.value)}
                    onKeyPress={handleRequirementKeyPress}
                    placeholder="أدخل متطلب جديد"
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    onClick={addRequirement}
                    disabled={!newRequirement.trim()}
                    className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                {requirements.length > 0 && (
                  <div className="space-y-2">
                    {requirements.map((requirement, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 bg-green-50 text-green-800 px-3 py-2 rounded-lg"
                      >
                        <span className="text-sm">• {requirement}</span>
                        <button
                          type="button"
                          onClick={() => removeRequirement(requirement)}
                          className="text-green-600 hover:text-green-800 mr-auto"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {requirements.length === 0 && (
                  <p className="text-gray-500 text-sm">
                    لم يتم إضافة أي متطلبات بعد
                  </p>
                )}
              </div>
            </div>

            {/* الأسئلة الشائعة */}
            <div>
              <Label className="block text-sm font-medium text-gray-700 mb-2">
                الأسئلة الشائعة (اختياري)
              </Label>
              <div className="space-y-4">
                <div className="space-y-3 p-4 border border-gray-200 rounded-lg">
                  <div>
                    <Label className="block text-sm font-medium text-gray-600 mb-1">
                      السؤال
                    </Label>
                    <Input
                      value={newFaq.question}
                      onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                      placeholder="أدخل السؤال"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <Label className="block text-sm font-medium text-gray-600 mb-1">
                      الإجابة
                    </Label>
                    <Textarea
                      value={newFaq.answer}
                      onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                      placeholder="أدخل الإجابة"
                      rows={3}
                      className="w-full"
                    />
                  </div>
                  <Button
                    type="button"
                    onClick={addFaq}
                    disabled={!newFaq.question.trim() || !newFaq.answer.trim()}
                    className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
                  >
                    <Plus className="w-4 h-4 ml-2" />
                    إضافة السؤال
                  </Button>
                </div>

                {faqs.length > 0 && (
                  <div className="space-y-3">
                    {faqs.map((faq, index) => (
                      <div
                        key={index}
                        className="border border-gray-200 rounded-lg p-4 bg-gray-50"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-gray-800 text-sm">
                            {faq.question}
                          </h4>
                          <button
                            type="button"
                            onClick={() => removeFaq(index)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-gray-600 text-sm">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                )}

                {faqs.length === 0 && (
                  <p className="text-gray-500 text-sm">
                    لم يتم إضافة أي أسئلة شائعة بعد
                  </p>
                )}
              </div>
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
                      className="w-32 h-32 object-cover rounded-lg mx-auto"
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

            <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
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
                onClick={resetForm}
                className="flex-1"
                disabled={isCreating}
              >
                إعادة تعيين
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
} 