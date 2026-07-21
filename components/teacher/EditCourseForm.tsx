"use client";

import { useState, useEffect, useCallback } from "react";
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
  Play,
  Loader2,
  AlertCircle,
  Building2,
} from "lucide-react";
import {
  getCourse,
  updateCourse,
  UpdateCourseData,
  uploadThumbnail,
  getTeacherUniversities,
  TeacherUniversity,
  TeacherField,
} from "@/server-actions/teacher";
import { getCourseIntroVideoUrl } from "@/server-actions/course";
import {
  COURSE_SLUG_MAX_LENGTH,
  COURSE_SLUG_REGEX,
  isCourseSlugConflict,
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
import { Course } from "@/types/course";
import { authFetchWithRefresh } from "@/lib/client-auth";

// Form validation schema
const editCourseSchema = z.object({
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

  // Video URL states (similar to CourseOverview)
  const [introVideoUrl, setIntroVideoUrl] = useState<string | null>(null);
  const [isLoadingVideo, setIsLoadingVideo] = useState(false);
  const [videoError, setVideoError] = useState<string | null>(null);

  // University and Field states
  const [universities, setUniversities] = useState<TeacherUniversity[]>([]);
  const [selectedUniversityId, setSelectedUniversityId] = useState<string | null>(null);
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);
  const [availableFields, setAvailableFields] = useState<TeacherField[]>([]);
  const [isLoadingUniversities, setIsLoadingUniversities] = useState(false);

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
      slug: "",
      description: "",
      price: "",
      level: "مبتدئ",
      language: "",
    },
  });

  const watchedPrice = watch("price");

  // Video upload helper functions
  const getAuthToken = useCallback(() => {
    const cookies = document.cookie.split(";");
    const tokenCookie = cookies.find((cookie) =>
      cookie.trim().startsWith("token=")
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

  // Helper function to validate video file (same as CreateCourseForm)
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

  // Handle video file selection (same as CreateCourseForm)
  const handleVideoFileSelection = useCallback(
    async (file: File) => {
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
        toast.error(
          "يرجى اختيار ملف فيديو صحيح (MP4, AVI, MOV, WMV, FLV, WebM)"
        );
      }
    },
    [getVideoDuration]
  );

  // Handle video file input change
  const handleVideoFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        handleVideoFileSelection(file);
      }
    },
    [handleVideoFileSelection]
  );

  // Handle video drag and drop
  const handleVideoDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      const file = event.dataTransfer.files[0];
      if (file) {
        handleVideoFileSelection(file);
      }
    },
    [handleVideoFileSelection]
  );

  const handleVideoDragOver = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
    },
    []
  );

  // Remove video
  const removeVideo = useCallback(() => {
    setIntroVideo(null);
    setVideoPreview(null);
    setVideoDuration(0);
    setUploadError(null);
    setUploadProgress(0);
    setUploadStage("");
    setIntroVideoUrl(null);
    setVideoError(null);
    // Clear the course intro video to hide the video section
    if (course) {
      setCourse({ ...course });
    }
  }, [course]);

  // Format duration helper (same as CreateCourseForm)
  const formatDuration = useCallback((duration: number): string => {
    if (!duration) return "";
    const minutes = Math.floor(duration);
    const seconds = Math.round((duration - minutes) * 60);

    if (seconds === 0) {
      return `${minutes} دقيقة`;
    } else {
      return `${minutes}:${seconds.toString().padStart(2, "0")}`;
    }
  }, []);

  // Get stage text for progress display
  const getStageText = useCallback((stage: string, progress: number) => {
    switch (stage) {
      case "uploading":
        return "جاري رفع الفيديو...";
      case "completed":
        return "تم الرفع بنجاح!";
      default:
        return "جاري الرفع...";
    }
  }, []);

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

  // Update available fields when university changes (only when not loading course)
  useEffect(() => {
    if (selectedUniversityId && universities.length > 0) {
      const selectedUniversity = universities.find(u => u.id === selectedUniversityId);
      setAvailableFields(selectedUniversity?.fields || []);
    } else {
      setAvailableFields([]);
    }
  }, [selectedUniversityId, universities]);

  // Load course data
  useEffect(() => {
    const loadCourse = async () => {
      try {
        const courseData = await getCourse(courseId);
        setCourse(courseData);

        // Populate form with existing data
        setValue("title", courseData.title);
        setValue("slug", courseData.slug || "");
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

        // Set university and field if exists
        setSelectedUniversityId(courseData.universityId || null);
        setSelectedFieldId(courseData.fieldId || null);
        setEnrollmentDurationDays(
          courseData.enrollmentDurationDays?.toString() || ""
        );

        // Set video data if exists
        if (courseData.introVideo) {
          setVideoDuration(courseData.introVideoDuration || 0);
        }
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

  // Fetch intro video URL if course has introVideo (similar to CourseOverview)
  useEffect(() => {
    console.log(course);
    const fetchIntroVideo = async () => {
      if (course?.introVideo && !videoPreview) {
        try {
          setIsLoadingVideo(true);
          setVideoError(null);
          const { videoUrl } = await getCourseIntroVideoUrl(course.id);
          setIntroVideoUrl(videoUrl);
          console.log(videoUrl);
          console.log("object");
        } catch (error) {
          console.error("Error fetching intro video:", error);
          setVideoError("فشل في تحميل فيديو التعريف");
        } finally {
          setIsLoadingVideo(false);
        }
      }
    };

    fetchIntroVideo();
  }, [course?.id, course?.introVideo, videoPreview]);

  const onSubmit = async (data: EditCourseFormData) => {
    if (selectedCategories.length === 0) {
      toast.error("يرجى إضافة تصنيف واحد على الأقل");
      return;
    }

    setIsUpdating(true);

    try {
      let thumbnailUrl: string | undefined;
      let introVideoUrl: string | undefined;

      // Upload thumbnail first if a new image is provided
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
          setIsUpdating(false);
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
          setIsUpdating(false);
          return;
        } finally {
          setIsUploadingVideo(false);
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
        introVideo: introVideoUrl || course?.introVideo,
        introVideoDuration:
          videoDuration > 0 ? videoDuration : course?.introVideoDuration,
        universityId: selectedUniversityId,
        fieldId: selectedFieldId,
        enrollmentDurationDays: enrollmentDurationDays
          ? parseInt(enrollmentDurationDays)
          : null,
      };

      // Only send slug when the teacher actually changed it
      const nextSlug = data.slug.trim();
      if (nextSlug && nextSlug !== (course?.slug || "")) {
        courseData.slug = nextSlug;
      }

      // Call the server action
      const updatedCourse = await updateCourse(courseId, courseData);

      // Duplicate slug: keep form values so the teacher can adjust it
      if (isCourseSlugConflict(updatedCourse)) {
        toast.error("هذا الرابط مستخدم بالفعل. يرجى اختيار رابط آخر.");
        return;
      }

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
      setValue("slug", course.slug || "");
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
      setSelectedUniversityId(course.universityId || null);
      setSelectedFieldId(course.fieldId || null);
      setEnrollmentDurationDays(
        course.enrollmentDurationDays?.toString() || ""
      );

      // Reset video data
      if (course.introVideo) {
        setVideoDuration(course.introVideoDuration || 0);
      } else {
        setVideoPreview(null);
        setVideoDuration(0);
      }
      setIntroVideo(null);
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
              يُستخدم في رابط الدورة: /course/{watch("slug") || "your-slug"}
            </p>
            <p className="text-amber-600 text-sm mt-1">
              تغيير الرابط سيؤدي إلى تعطّل الروابط القديمة المحفوظة لهذه الدورة.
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

          {/* University and Field Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="block text-sm font-medium text-gray-700 mb-2">
                <Building2 className="w-4 h-4 inline-block ml-1" />
                الجامعة (اختياري)
              </Label>
              <Select
                value={selectedUniversityId || "none"}
                onValueChange={(value) => {
                  setSelectedUniversityId(value === "none" ? null : value);
                  // Reset field when university changes
                  setSelectedFieldId(null);
                }}
                disabled={isLoadingUniversities}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={isLoadingUniversities ? "جاري التحميل..." : "اختر الجامعة"} />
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
                اختر "بدون جامعة" لإزالة الجامعة
              </p>
            </div>

            <div>
              <Label className="block text-sm font-medium text-gray-700 mb-2">
                التخصص (اختياري)
              </Label>
              <Select
                value={selectedFieldId || "none"}
                onValueChange={(value) => setSelectedFieldId(value === "none" ? null : value)}
                disabled={!selectedUniversityId || availableFields.length === 0}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={!selectedUniversityId ? "اختر الجامعة أولاً" : "اختر التخصص"} />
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
                اختر "بدون تخصص" لإزالة التخصص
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

            {/* Video Display Section - Similar to CourseOverview */}
            {(videoPreview || (course?.introVideo && introVideoUrl)) && (
              <div className="mb-4">
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Play className="w-5 h-5 text-[#c44c6b]" />
                      <h3 className="text-lg font-semibold text-gray-900">
                        فيديو التعريف بالدورة
                      </h3>
                    </div>
                  </div>
                  <div className="p-4">
                    {isLoadingVideo ? (
                      <div className="flex items-center justify-center h-48 bg-gray-50 rounded-lg">
                        <div className="text-center">
                          <Loader2 className="w-8 h-8 animate-spin text-[#c44c6b] mx-auto mb-2" />
                          <p className="text-gray-600 text-sm">
                            جاري تحميل الفيديو...
                          </p>
                        </div>
                      </div>
                    ) : videoError ? (
                      <div className="flex items-center justify-center h-48 bg-red-50 rounded-lg">
                        <div className="text-center">
                          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                            <Play className="w-6 h-6 text-red-600" />
                          </div>
                          <p className="text-red-600 text-sm">{videoError}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="relative">
                        <video
                          src={videoPreview || introVideoUrl || ""}
                          controls
                          className="w-full h-auto max-h-96 rounded-lg"
                        >
                          متصفحك لا يدعم تشغيل الفيديو
                        </video>
                      </div>
                    )}
                    {/* Video Info */}
                    {introVideo && (
                      <div className="mt-3 text-sm text-gray-600 space-y-1">
                        <p>اسم الملف: {introVideo.name}</p>
                        <p>
                          الحجم: {(introVideo.size / (1024 * 1024)).toFixed(1)}{" "}
                          MB
                        </p>
                        <p>النوع: {introVideo.type}</p>
                        {videoDuration > 0 && (
                          <p>المدة: {formatDuration(videoDuration)}</p>
                        )}
                      </div>
                    )}
                    {/* Remove Video Button */}
                    <div className="mt-4 flex justify-center">
                      <Button
                        type="button"
                        onClick={removeVideo}
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        disabled={isUploadingVideo || isUpdating}
                      >
                        <X className="w-4 h-4 ml-1" />
                        إزالة الفيديو
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Video Upload Section */}
            <div
              className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-300 ${
                videoPreview
                  ? "border-green-300 bg-green-50"
                  : "border-gray-300 hover:border-pink-500"
              }`}
              onDrop={handleVideoDrop}
              onDragOver={handleVideoDragOver}
            >
              {!videoPreview && !(course?.introVideo && introVideoUrl) && (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] rounded-full flex items-center justify-center mx-auto">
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
                      disabled={isUploadingVideo || isUpdating}
                    >
                      <Upload className="w-4 h-4 ml-2" />
                      اختيار ملف
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Hidden file input */}
            <input
              id="intro-video-upload"
              type="file"
              accept=".mp4,.avi,.mov,.wmv,.flv,.webm,video/*"
              onChange={handleVideoFileChange}
              className="hidden"
              disabled={isUploadingVideo || isUpdating}
            />

            {/* Upload Progress (same as CreateCourseForm) */}
            {isUploadingVideo && (
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{getStageText(uploadStage, uploadProgress)}</span>
                  <span>{uploadProgress.toFixed(0)}%</span>
                </div>
                <div className="relative">
                  <Progress
                    value={uploadProgress}
                    className="h-3"
                    indicatorClassName="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b]"
                    rtl={true}
                  />
                  {uploadStage === "uploading" && uploadProgress >= 50 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Loader2 className="w-4 h-4 text-[#c44c6b] animate-spin" />
                    </div>
                  )}
                </div>

                {/* Stage indicator */}
                <div className="flex items-center justify-center space-x-2 space-x-reverse text-xs text-gray-500">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      uploadStage === "uploading"
                        ? "bg-[#c44c6b]"
                        : "bg-gray-300"
                    }`}
                  ></div>
                  <div
                    className={`w-2 h-2 rounded-full ${
                      uploadStage === "completed"
                        ? "bg-[#c44c6b]"
                        : "bg-gray-300"
                    }`}
                  ></div>
                </div>
              </div>
            )}

            {/* Upload Error */}
            {uploadError && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center">
                  <AlertCircle className="w-4 h-4 text-red-500 ml-2" />
                  <span className="text-sm text-red-700">{uploadError}</span>
                </div>
              </div>
            )}

            {/* Duration Detection (same as CreateCourseForm) */}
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
