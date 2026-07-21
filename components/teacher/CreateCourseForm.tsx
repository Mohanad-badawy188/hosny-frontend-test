"use client";

import { useState, useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowRight,
  Upload,
  X,
  Trash2,
  Play,
  Loader2,
  AlertCircle,
  Building2,
} from "lucide-react";
import {
  createCourse,
  CreateCourseData,
  uploadThumbnail,
  getTeacherUniversities,
  TeacherUniversity,
  TeacherField,
} from "@/server-actions/teacher";
import {
  COURSE_SLUG_MAX_LENGTH,
  COURSE_SLUG_REGEX,
  coursePublicPath,
  isCourseSlugConflict,
  suggestSlugFromTitle,
} from "@/lib/course-url";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import CourseLanguage from "./CourseLanguage";
import CourseCategories from "./CourseCategories";
import CourseTargetAudience from "./CourseTargetAudience";
import CourseLearningPoints from "./CourseLearningPoints";
import CourseRequirements from "./CourseRequirements";
import CourseFaqs from "./CourseFaqs";
import CourseImageUpload from "./CourseImageUpload";
import { formatPriceWithDiscountPercentage } from "@/components/helpers/formatMoney";
import { authFetchWithRefresh } from "@/lib/client-auth";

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
  level: z.enum(["مبتدئ", "متوسط", "متقدم"]),
  language: z.string().min(1, "لغة الدورة مطلوبة"),
});

type CreateCourseFormData = z.infer<typeof createCourseSchema>;

export default function CreateCourseForm() {
  const [isCreating, setIsCreating] = useState(false);
  const [courseImage, setCourseImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [learningPoints, setLearningPoints] = useState<string[]>([]);
  const [requirements, setRequirements] = useState<string[]>([]);
  const [targetAudience, setTargetAudience] = useState<string[]>([]);
  const [faqs, setFaqs] = useState<Array<{ question: string; answer: string }>>(
    [],
  );
  /** Price after discount (optional); we compute discount % from original and this */
  const [priceAfterDiscount, setPriceAfterDiscount] = useState<string>("");

  // University and Field states
  const [universities, setUniversities] = useState<TeacherUniversity[]>([]);
  const [selectedUniversityId, setSelectedUniversityId] = useState<
    string | null
  >(null);
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);
  const [availableFields, setAvailableFields] = useState<TeacherField[]>([]);
  const [isLoadingUniversities, setIsLoadingUniversities] = useState(false);
  const [enrollmentDurationDays, setEnrollmentDurationDays] = useState<string>("");

  // Video upload states
  const [introVideo, setIntroVideo] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [isUploadingVideo, setIsUploadingVideo] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStage, setUploadStage] = useState<string>("");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDetectingDuration, setIsDetectingDuration] = useState(false);
  const [videoDuration, setVideoDuration] = useState<number>(0);

  const router = useRouter();

  // Fetch universities on mount
  useEffect(() => {
    const fetchUniversities = async () => {
      setIsLoadingUniversities(true);
      try {
        const response = await getTeacherUniversities();
        setUniversities(response.universities);
      } catch (error) {
        console.error("Error fetching universities:", error);
        // Don't show error toast - universities are optional
      } finally {
        setIsLoadingUniversities(false);
      }
    };

    fetchUniversities();
  }, []);

  // Update available fields when university changes
  useEffect(() => {
    if (selectedUniversityId) {
      const selectedUniversity = universities.find(
        (u) => u.id === selectedUniversityId,
      );
      setAvailableFields(selectedUniversity?.fields || []);
      // Reset field selection when university changes
      setSelectedFieldId(null);
    } else {
      setAvailableFields([]);
      setSelectedFieldId(null);
    }
  }, [selectedUniversityId, universities]);

  const [slugEdited, setSlugEdited] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<CreateCourseFormData>({
    resolver: zodResolver(createCourseSchema),
    defaultValues: {
      title: "",
      slug: "",
      description: "",
      price: "",
      level: "مبتدئ",
      language: "",
    },
  });

  const watchedTitle = watch("title");

  // Auto-suggest a Latin kebab slug from the title until the teacher edits it.
  // Arabic-only titles yield "", so the teacher must type their own slug.
  useEffect(() => {
    if (slugEdited) return;
    const suggestion = suggestSlugFromTitle(watchedTitle || "");
    if (suggestion) {
      setValue("slug", suggestion, { shouldValidate: false });
    }
  }, [watchedTitle, slugEdited, setValue]);

  const watchedOriginalPrice = watch("price");
  const originalNum = parseFloat(watchedOriginalPrice || "0");
  const afterNum = parseFloat(priceAfterDiscount || "0");
  const computedDiscountPercent =
    originalNum > 0 && afterNum >= 0 && originalNum > afterNum
      ? Math.round(((originalNum - afterNum) / originalNum) * 100 * 100) / 100
      : null;

  // Video upload helper functions
  const getAuthToken = useCallback(() => {
    const cookies = document.cookie.split(";");
    const tokenCookie = cookies.find((cookie) =>
      cookie.trim().startsWith("token="),
    );
    return tokenCookie ? tokenCookie.split("=")[1] : null;
  }, []);

  // Helper function to get video duration from file
  const getVideoDuration = useCallback((file: File): Promise<number> => {
    return new Promise((resolve, reject) => {
      const video = document.createElement("video");
      video.preload = "metadata";

      video.onloadedmetadata = () => {
        window.URL.revokeObjectURL(video.src);
        // Convert seconds to minutes with 2 decimal places
        const durationInMinutes = Math.round((video.duration / 60) * 100) / 100;
        resolve(durationInMinutes);
      };

      video.onerror = () => {
        window.URL.revokeObjectURL(video.src);
        reject(new Error("Failed to load video metadata"));
      };

      video.src = URL.createObjectURL(file);
    });
  }, []);

  // Helper function to validate video file
  const isValidVideoFile = (file: File): boolean => {
    const validTypes = [
      "video/mp4",
      "video/avi",
      "video/mov",
      "video/wmv",
      "video/flv",
      "video/webm",
    ];

    // Check by MIME type
    if (validTypes.includes(file.type)) {
      return true;
    }

    // Fallback: check by file extension
    const validExtensions = ["mp4", "avi", "mov", "wmv", "flv", "webm"];
    const extension = file.name.toLowerCase().split(".").pop();
    return extension ? validExtensions.includes(extension) : false;
  };

  // Function to handle video file selection and duration detection
  const handleVideoFileSelection = async (file: File) => {
    if (file && isValidVideoFile(file)) {
      setIntroVideo(file);
      setVideoPreview(URL.createObjectURL(file));
      setUploadError(null);

      // Auto-detect duration
      setIsDetectingDuration(true);
      try {
        const duration = await getVideoDuration(file);
        setVideoDuration(duration);
        toast.success(`تم اكتشاف مدة الفيديو: ${duration} دقيقة`);
      } catch (error) {
        console.warn("Could not detect video duration:", error);
        // Don't show error toast, just continue without duration
      } finally {
        setIsDetectingDuration(false);
      }
    } else {
      toast.error("يرجى اختيار ملف فيديو صحيح (MP4, AVI, MOV, WMV, FLV, WebM)");
    }
  };

  const handleVideoDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      handleVideoFileSelection(file);
    }
  };

  const handleVideoDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleVideoFileSelection(file);
    }
  };

  // Direct video uploader class for handling video uploads with Bunny Stream
  class DirectVideoUploader {
    private baseUrl: string;
    private authToken: string;
    private onProgress?: (percentage: number, stage: string) => void;

    constructor(baseUrl: string, authToken: string) {
      this.baseUrl = baseUrl;
      this.authToken = authToken;
    }

    setProgressCallback(callback: (percentage: number, stage: string) => void) {
      this.onProgress = callback;
    }

    async uploadVideo(file: File): Promise<string> {
      try {
        this.onProgress?.(0, "uploading");

        // Create FormData with the video file
        const formData = new FormData();
        formData.append("video", file);

        // Upload directly to the videos endpoint
        const response = await authFetchWithRefresh(
          `${this.baseUrl}/teacher/videos/upload`,
          {
          method: "POST",
          headers: {
            Authorization: `Bearer ${this.authToken}`,
          },
          body: formData,
          }
        );

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || "Failed to upload video");
        }

        this.onProgress?.(100, "completed");
        const result = await response.json();

        // Return the video ID from the response
        return result.videoId || result.url || result.s3Key || "";
      } catch (error) {
        throw error;
      }
    }
  }

  // Upload video directly to Bunny Stream
  const uploadVideoDirectly = async (file: File): Promise<string> => {
    const token = getAuthToken();
    if (!token) {
      throw new Error("Authentication required");
    }

    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
    const uploader = new DirectVideoUploader(baseUrl, token);

    // Set progress callback
    uploader.setProgressCallback((percentage, stage) => {
      setUploadProgress(percentage);
      setUploadStage(stage);
    });

    // Upload the video file
    const videoId = await uploader.uploadVideo(file);
    return videoId;
  };

  // Format duration for display
  const formatDuration = (duration: number): string => {
    if (!duration) return "";
    const minutes = Math.floor(duration);
    const seconds = Math.round((duration - minutes) * 60);

    if (seconds === 0) {
      return `${minutes} دقيقة`;
    } else {
      return `${minutes}:${seconds.toString().padStart(2, "0")}`;
    }
  };

  const getStageText = (stage: string, progress: number) => {
    switch (stage) {
      case "uploading":
        return "جاري رفع الفيديو...";
      case "completed":
        return "تم الرفع بنجاح!";
      default:
        return "جاري الرفع...";
    }
  };

  const onSubmit = async (data: CreateCourseFormData) => {
    if (selectedCategories.length === 0) {
      toast.error("يرجى إضافة تصنيف واحد على الأقل");
      return;
    }

    setIsCreating(true);

    try {
      let thumbnailUrl: string | undefined;
      let introVideoUrl: string | undefined;

      // Upload thumbnail first if provided
      if (courseImage) {
        try {
          const formData = new FormData();
          formData.append("thumbnail", courseImage);
          const uploadResult = await uploadThumbnail(formData);
          thumbnailUrl = uploadResult.thumbnailUrl;
          toast.success("تم رفع الصورة بنجاح");
        } catch (error) {
          console.error("Error uploading thumbnail:", error);
          toast.error("حدث خطأ أثناء رفع الصورة");
          setIsCreating(false);
          return;
        }
      }

      // Upload intro video if provided
      if (introVideo) {
        try {
          setIsUploadingVideo(true);
          setUploadError(null);
          setUploadProgress(0);
          setUploadStage("");

          introVideoUrl = await uploadVideoDirectly(introVideo);
          toast.success("تم رفع فيديو التعريف بنجاح");
        } catch (error) {
          console.error("Error uploading intro video:", error);
          const errorMessage =
            error instanceof Error
              ? error.message
              : "حدث خطأ أثناء رفع فيديو التعريف";
          setUploadError(errorMessage);
          toast.error(errorMessage);
          setIsCreating(false);
          return;
        } finally {
          setIsUploadingVideo(false);
        }
      }

      const originalPrice = parseFloat(data.price);
      const afterDiscount = parseFloat(priceAfterDiscount || "0");
      const hasDiscount =
        originalPrice > 0 &&
        afterDiscount >= 0 &&
        originalPrice > afterDiscount;
      const discountPct = hasDiscount
        ? Math.round(
            ((originalPrice - afterDiscount) / originalPrice) * 100 * 100,
          ) / 100
        : undefined;

      // Prepare course data for the server action
      const courseData: CreateCourseData = {
        title: data.title,
        slug: data.slug.trim(),
        description: data.description,
        categories: selectedCategories,
        price: originalPrice,
        level: data.level,
        status: "DRAFT", // Default to draft
        language: data.language,
        learningPoints: learningPoints.length > 0 ? learningPoints : undefined,
        requirements: requirements.length > 0 ? requirements : undefined,
        targetAudience: targetAudience.length > 0 ? targetAudience : undefined,
        faqs: faqs.length > 0 ? faqs : undefined,
        discountPercentage: discountPct,
        thumbnail: thumbnailUrl,
        introVideo: introVideoUrl,
        introVideoDuration: videoDuration > 0 ? videoDuration : undefined,
        universityId: selectedUniversityId,
        fieldId: selectedFieldId,
        enrollmentDurationDays: enrollmentDurationDays
          ? parseInt(enrollmentDurationDays)
          : undefined,
      };

      // Call the server action
      const newCourse = await createCourse(courseData);

      // Duplicate slug: keep form values and let the teacher pick another slug
      if (isCourseSlugConflict(newCourse)) {
        toast.error("هذا الرابط مستخدم بالفعل. يرجى اختيار رابط آخر.");
        return;
      }

      // Show success message with a copyable public link
      const publicUrl = `${window.location.origin}${coursePublicPath(newCourse)}`;
      toast.success("تم إنشاء الدورة بنجاح! الدورة الآن في حالة المسودة");
      void navigator.clipboard
        ?.writeText(publicUrl)
        .then(() => toast.info(`تم نسخ رابط الدورة: ${publicUrl}`))
        .catch(() => {});

      // Reset form
      reset();
      setCourseImage(null);
      setImagePreview("");
      setSelectedCategories([]);
      setLearningPoints([]);
      setRequirements([]);
      setTargetAudience([]);
      setFaqs([]);
      setPriceAfterDiscount("");
      setSelectedUniversityId(null);
      setSelectedFieldId(null);
      setAvailableFields([]);
      setEnrollmentDurationDays("");
      setIntroVideo(null);
      setVideoPreview(null);
      setVideoDuration(0);
      setUploadProgress(0);
      setUploadStage("");
      setUploadError(null);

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
    setSelectedCategories([]);
    setLearningPoints([]);
    setRequirements([]);
    setTargetAudience([]);
    setFaqs([]);
    setPriceAfterDiscount("");
    setSelectedUniversityId(null);
    setSelectedFieldId(null);
    setAvailableFields([]);
    setIntroVideo(null);
    setVideoPreview(null);
    setVideoDuration(0);
    setUploadProgress(0);
    setUploadStage("");
    setUploadError(null);
  };

  return (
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
        <h1 className="text-3xl font-bold mb-2" style={{ color: "#873b6f" }}>
          إنشاء دورة جديدة
        </h1>
        <p style={{ color: "#873b6f" }}>أضف دورة جديدة إلى منصتك التعليمية</p>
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
              htmlFor="slug"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              رابط الدورة *
            </Label>
            <Input
              id="slug"
              dir="ltr"
              {...register("slug", {
                onChange: () => setSlugEdited(true),
              })}
              placeholder="intro-to-calculus"
              className={errors.slug ? "border-red-500" : ""}
            />
            <p className="text-gray-500 text-sm mt-1">
              يُستخدم في رابط الدورة: /course/{watch("slug") || "your-slug"}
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

          {/* Language */}
          <CourseLanguage register={register} errors={errors} />

          {/* Price: original + price after discount; we compute discount % */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label
                htmlFor="price"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                سعر الدوره *
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                {...register("price")}
                placeholder="السعر الأصلي بالريال"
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
                htmlFor="priceAfterDiscount"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                السعر بعد الخصم (اختياري)
              </Label>
              <Input
                id="priceAfterDiscount"
                type="number"
                step="0.01"
                min="0"
                value={priceAfterDiscount}
                onChange={(e) => setPriceAfterDiscount(e.target.value)}
                placeholder="مثال: 239"
                className="border-gray-300 focus:border-[#873b6f] focus:ring-[#873b6f]"
              />
              {priceAfterDiscount && (
                <>
                  <p className="text-gray-600 text-sm mt-1">
                    السعر بعد الخصم:{" "}
                    {afterNum > 0 ? `${afterNum.toFixed(2)} ريال` : ""}
                  </p>
                  {computedDiscountPercent != null &&
                    computedDiscountPercent > 0 && (
                      <p className="text-green-600 text-sm mt-0.5 font-medium">
                        {
                          formatPriceWithDiscountPercentage(
                            originalNum,
                            computedDiscountPercent,
                          ).discountText
                        }
                      </p>
                    )}
                </>
              )}
            </div>
          </div>

          {/* Categories */}
          <CourseCategories
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
          />

          {/* University and Field Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="block text-sm font-medium text-gray-700 mb-2">
                <Building2 className="w-4 h-4 inline-block ml-1" />
                الجامعة (اختياري)
              </Label>
              <Select
                value={selectedUniversityId || "none"}
                onValueChange={(value) =>
                  setSelectedUniversityId(value === "none" ? null : value)
                }
                disabled={isLoadingUniversities}
              >
                <SelectTrigger className="w-full">
                  <SelectValue
                    placeholder={
                      isLoadingUniversities ? "جاري التحميل..." : "اختر الجامعة"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">بدون جامعة</SelectItem>
                  {universities.map((university) => (
                    <SelectItem key={university.id} value={university.id}>
                      {university.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500 mt-1">
                اختر الجامعة المرتبطة بهذه الدورة
              </p>
            </div>

            <div>
              <Label className="block text-sm font-medium text-gray-700 mb-2">
                التخصص (اختياري)
              </Label>
              <Select
                value={selectedFieldId || "none"}
                onValueChange={(value) =>
                  setSelectedFieldId(value === "none" ? null : value)
                }
                disabled={!selectedUniversityId || availableFields.length === 0}
              >
                <SelectTrigger className="w-full">
                  <SelectValue
                    placeholder={
                      !selectedUniversityId
                        ? "اختر الجامعة أولاً"
                        : "اختر التخصص"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">بدون تخصص</SelectItem>
                  {availableFields.map((field) => (
                    <SelectItem key={field.id} value={field.id}>
                      {field.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500 mt-1">
                اختر التخصص المرتبط بهذه الدورة
              </p>
            </div>
          </div>

          {/* Enrollment Duration */}
          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              مدة الاشتراك بالأيام (اختياري)
            </Label>
            <Input
              type="number"
              min="1"
              placeholder="مثال: 90 يوم (ترم واحد)"
              value={enrollmentDurationDays}
              onChange={(e) => setEnrollmentDurationDays(e.target.value)}
              className="w-full md:w-1/2"
            />
            <p className="text-xs text-gray-500 mt-1">
              حدد عدد الأيام التي يستطيع فيها الطالب الوصول للدورة بعد التسجيل. اتركه فارغاً للوصول غير المحدود.
            </p>
          </div>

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

          {/* Course Introduction Video */}
          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              فيديو التعريف بالدورة (اختياري)
            </Label>
            <div
              className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-300 ${
                videoPreview
                  ? "border-green-300 bg-green-50"
                  : "border-gray-300 hover:border-[#873b6f]"
              }`}
              onDrop={handleVideoDrop}
              onDragOver={handleVideoDragOver}
            >
              {videoPreview ? (
                <div className="space-y-4">
                  <video
                    src={videoPreview}
                    controls
                    className="w-full max-h-64 mx-auto rounded-lg"
                  />
                  <div className="text-sm text-gray-600">
                    <p>اسم الملف: {introVideo?.name}</p>
                    <p>
                      الحجم:{" "}
                      {introVideo
                        ? (introVideo.size / (1024 * 1024)).toFixed(1)
                        : 0}{" "}
                      MB
                    </p>
                    <p>النوع: {introVideo?.type}</p>
                    {videoDuration > 0 && (
                      <p>المدة: {formatDuration(videoDuration)}</p>
                    )}
                  </div>
                  <div className="flex items-center justify-center space-x-2 space-x-reverse">
                    <Button
                      type="button"
                      onClick={() => {
                        setIntroVideo(null);
                        setVideoPreview(null);
                        setUploadError(null);
                        setVideoDuration(0);
                      }}
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                      disabled={isUploadingVideo || isCreating}
                    >
                      <Trash2 className="w-4 h-4 ml-1" />
                      إزالة الفيديو
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                    style={{ backgroundColor: "#873b6f" }}
                  >
                    <Play className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900 mb-2">
                      اسحب وأفلت فيديو التعريف هنا
                    </p>
                    <p className="text-gray-600 mb-2">
                      أو انقر لاختيار ملف من جهازك
                    </p>
                    <p className="text-xs text-gray-400 mb-4">
                      الصيغ المدعومة: MP4, AVI, MOV, WMV, FLV, WebM
                    </p>
                    <Button
                      type="button"
                      onClick={() =>
                        document.getElementById("intro-video-upload")?.click()
                      }
                      variant="outline"
                      className="bg-white hover:bg-gray-50"
                      disabled={isUploadingVideo || isCreating}
                    >
                      <Upload className="w-4 h-4 ml-2" />
                      اختيار ملف
                    </Button>
                  </div>
                </div>
              )}
              <input
                id="intro-video-upload"
                type="file"
                accept=".mp4,.avi,.mov,.wmv,.flv,.webm,video/*"
                onChange={handleVideoUpload}
                className="hidden"
                disabled={isUploadingVideo || isCreating}
              />
            </div>

            {/* Upload Progress */}
            {isUploadingVideo && (
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{getStageText(uploadStage, uploadProgress)}</span>
                  <span>{uploadProgress.toFixed(0)}%</span>
                </div>
                <div className="relative">
                  <div
                    className="relative h-3 w-full overflow-hidden rounded-full bg-gray-200"
                    dir="rtl"
                  >
                    <div
                      className="h-full transition-all"
                      style={{
                        width: `${uploadProgress}%`,
                        backgroundColor: "#873b6f",
                      }}
                    />
                  </div>
                  {uploadStage === "uploading" && uploadProgress >= 50 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Loader2
                        className="w-4 h-4 animate-spin"
                        style={{ color: "#873b6f" }}
                      />
                    </div>
                  )}
                </div>

                {/* Stage indicator */}
                <div className="flex items-center justify-center space-x-2 space-x-reverse text-xs text-gray-500">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      uploadStage === "uploading" ? "" : "bg-gray-300"
                    }`}
                    style={
                      uploadStage === "uploading"
                        ? { backgroundColor: "#873b6f" }
                        : {}
                    }
                  ></div>
                  <div
                    className={`w-2 h-2 rounded-full ${
                      uploadStage === "completed" ? "" : "bg-gray-300"
                    }`}
                    style={
                      uploadStage === "completed"
                        ? { backgroundColor: "#873b6f" }
                        : {}
                    }
                  ></div>
                </div>
              </div>
            )}

            {/* Error display */}
            {uploadError && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center">
                  <AlertCircle className="w-5 h-5 text-red-600 ml-2" />
                  <p className="text-sm text-red-800">{uploadError}</p>
                </div>
              </div>
            )}

            {/* Duration detection indicator */}
            {isDetectingDuration && (
              <div className="mt-2 flex items-center justify-center text-sm text-gray-600">
                <Loader2 className="w-4 h-4 animate-spin ml-2" />
                جاري اكتشاف مدة الفيديو...
              </div>
            )}
          </div>

          {/* Submit Buttons */}
          <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
            <Button
              type="submit"
              disabled={isCreating}
              className="flex-1 disabled:opacity-50"
              style={{ backgroundColor: "#873b6f" }}
              onMouseEnter={(e) => {
                if (!isCreating) {
                  e.currentTarget.style.backgroundColor = "#6d2f5a";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#873b6f";
              }}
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
  );
}
