"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight } from "lucide-react";
import {
  getCourse,
  updateCourse,
  UpdateCourseData,
  uploadThumbnail,
} from "@/server-actions/teacher";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import CourseLanguage from "./CourseLanguage";
import CourseCategories from "./CourseCategories";
import CourseTargetAudience from "./CourseTargetAudience";
import CourseLearningPoints from "./CourseLearningPoints";
import CourseRequirements from "./CourseRequirements";
import CourseFaqs from "./CourseFaqs";
import CourseImageUpload from "./CourseImageUpload";
import { Course } from "@/types/course";

// Form validation schema
const editCourseSchema = z.object({
  title: z.string().min(3, "عنوان الدورة يجب أن يكون 3 أحرف على الأقل"),
  description: z.string().min(10, "وصف الدورة يجب أن يكون 10 أحرف على الأقل"),
  price: z.string().min(1, "السعر مطلوب"),
  level: z.enum(["مبتدئ", "متوسط", "متقدم"]),
  language: z.string().min(1, "لغة الدورة مطلوبة"),
});

type EditCourseFormData = z.infer<typeof editCourseSchema>;

interface EditCourseFormProps {
  courseId: string;
}

export default function EditCourseForm({ courseId }: EditCourseFormProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [course, setCourse] = useState<Course | null>(null);
  const [courseImage, setCourseImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [learningPoints, setLearningPoints] = useState<string[]>([]);
  const [requirements, setRequirements] = useState<string[]>([]);
  const [targetAudience, setTargetAudience] = useState<string[]>([]);
  const [faqs, setFaqs] = useState<Array<{ question: string; answer: string }>>(
    []
  );
  const [discountPercentage, setDiscountPercentage] = useState<string>("");

  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<EditCourseFormData>({
    resolver: zodResolver(editCourseSchema),
    defaultValues: {
      title: "",
      description: "",
      price: "",
      level: "مبتدئ",
      language: "",
    },
  });

  const watchedPrice = watch("price");

  // Load course data
  useEffect(() => {
    const loadCourse = async () => {
      try {
        const courseData = await getCourse(courseId);
        setCourse(courseData);

        // Populate form with existing data
        setValue("title", courseData.title);
        setValue("description", courseData.description);
        setValue("price", courseData.price.toString());
        setValue("level", courseData.level as "مبتدئ" | "متوسط" | "متقدم");
        setValue("language", courseData.language || "");

        // Set other form fields
        setSelectedCategories(courseData.categories.map((cat) => cat.id));
        setLearningPoints(courseData.learningPoints || []);
        setRequirements(courseData.requirements || []);
        setTargetAudience(courseData.targetAudience || []);
        setFaqs(courseData.faqs || []);
        setDiscountPercentage(courseData.discountPercentage?.toString() || "");
        setImagePreview(courseData.thumbnail || "");
      } catch (error) {
        console.error("Error loading course:", error);
        toast.error("حدث خطأ أثناء تحميل بيانات الدورة");
        router.push("/teacher/dashboard");
      } finally {
        setIsLoading(false);
      }
    };

    if (courseId) {
      loadCourse();
    }
  }, [courseId, setValue, router]);

  const onSubmit = async (data: EditCourseFormData) => {
    if (selectedCategories.length === 0) {
      toast.error("يرجى إضافة تصنيف واحد على الأقل");
      return;
    }

    setIsUpdating(true);

    try {
      let thumbnailUrl: string | undefined;

      // Upload thumbnail first if a new image is provided
      if (courseImage) {
        try {
          const uploadResult = await uploadThumbnail(courseImage);
          thumbnailUrl = uploadResult.thumbnailUrl;
          toast.success("تم رفع الصورة بنجاح");
        } catch (error) {
          console.error("Error uploading thumbnail:", error);
          toast.error("حدث خطأ أثناء رفع الصورة");
          setIsUpdating(false);
          return;
        }
      }

      // Prepare course data for the server action
      const courseData: UpdateCourseData = {
        title: data.title,
        description: data.description,
        categories: selectedCategories,
        price: parseFloat(data.price),
        level: data.level,
        language: data.language,
        learningPoints: learningPoints.length > 0 ? learningPoints : undefined,
        requirements: requirements.length > 0 ? requirements : undefined,
        targetAudience: targetAudience.length > 0 ? targetAudience : undefined,
        faqs: faqs.length > 0 ? faqs : undefined,
        discountPercentage: discountPercentage
          ? parseFloat(discountPercentage)
          : undefined,
        thumbnail: thumbnailUrl || course?.thumbnail,
      };
      console.log(courseData);

      // Call the server action
      const updatedCourse = await updateCourse(courseId, courseData);

      // Show success message
      toast.success("تم تحديث الدورة بنجاح!");

      // Redirect to course page
      router.push(`/teacher/course/${courseId}`);
    } catch (error) {
      console.error("Error updating course:", error);
      toast.error("حدث خطأ أثناء تحديث الدورة. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsUpdating(false);
    }
  };

  const resetForm = () => {
    if (course) {
      setValue("title", course.title);
      setValue("description", course.description);
      setValue("price", course.price.toString());
      setValue("level", course.level as "مبتدئ" | "متوسط" | "متقدم");
      setValue("language", course.language || "");
      setSelectedCategories(course.categories.map((cat) => cat.name));
      setLearningPoints(course.learningPoints || []);
      setRequirements(course.requirements || []);
      setTargetAudience(course.targetAudience || []);
      setFaqs(course.faqs || []);
      setDiscountPercentage(course.discountPercentage?.toString() || "");
      setImagePreview(course.thumbnail || "");
      setCourseImage(null);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
          <p className="text-gray-600">لم يتم العثور على الدورة</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Button
            variant="ghost"
            onClick={() => router.push(`/teacher/course/${courseId}`)}
            className="text-gray-600 hover:text-gray-800"
          >
            <ArrowRight className="w-5 h-5 ml-2" />
            العودة للدورة
          </Button>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">تعديل الدورة</h1>
        <p className="text-gray-600">قم بتحديث معلومات الدورة</p>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Information */}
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

          {/* Language */}
          <CourseLanguage register={register} errors={errors} />

          {/* Price and Discount */}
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
                  السعر بعد الخصم:{" "}
                  {(() => {
                    const price = parseFloat(watchedPrice || "0");
                    const discount = parseFloat(discountPercentage);
                    if (price && discount && discount <= 100) {
                      const discountedPrice = price - (price * discount) / 100;
                      return `${discountedPrice.toFixed(2)} ريال`;
                    }
                    return "";
                  })()}
                </p>
              )}
            </div>
          </div>

          {/* Categories */}
          <CourseCategories
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
          />

          {/* Target Audience */}
          <CourseTargetAudience
            targetAudience={targetAudience}
            setTargetAudience={setTargetAudience}
          />

          {/* Learning Points */}
          <CourseLearningPoints
            learningPoints={learningPoints}
            setLearningPoints={setLearningPoints}
          />

          {/* Requirements */}
          <CourseRequirements
            requirements={requirements}
            setRequirements={setRequirements}
          />

          {/* FAQs */}
          <CourseFaqs faqs={faqs} setFaqs={setFaqs} />

          {/* Course Image */}
          <CourseImageUpload
            courseImage={courseImage}
            setCourseImage={setCourseImage}
            imagePreview={imagePreview}
            setImagePreview={setImagePreview}
          />

          {/* Submit Buttons */}
          <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
            <Button
              type="submit"
              disabled={isUpdating}
              className="flex-1 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] disabled:opacity-50"
            >
              {isUpdating ? "جاري التحديث..." : "تحديث الدورة"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={resetForm}
              className="flex-1"
              disabled={isUpdating}
            >
              إعادة تعيين
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
