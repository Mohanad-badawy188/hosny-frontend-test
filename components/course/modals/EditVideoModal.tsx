import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Upload, X, Trash2, Play, Loader2, AlertCircle } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { updateLesson, getVideoUrl } from "@/server-actions/teacher";
import { toast } from "react-toastify";
import { Lesson } from "@/types/course";
import VideoPlayer from "../../teacher/videos/VideoPlayer";

interface EditVideoModalProps {
  show: boolean;
  onClose: () => void;
  lesson: Lesson;
  refetchCourse: () => void;
}

// Direct S3 uploader class for handling video uploads
class DirectS3Uploader {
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
      // Step 1: Generate signed URL
      this.onProgress?.(10, "generating-url");
      const { signedUrl, s3Key } = await this.generateSignedUrl(file);

      // Step 2: Upload video directly to S3
      this.onProgress?.(30, "uploading-to-s3");
      await this.uploadToS3(signedUrl, file);

      // Step 3: Return S3 key for lesson creation
      this.onProgress?.(100, "completed");
      return s3Key;
    } catch (error) {
      throw error;
    }
  }

  private async generateSignedUrl(file: File) {
    const response = await fetch(`${this.baseUrl}/teacher/videos/signed-url`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.authToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fileName: file.name,
        contentType: file.type,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Failed to generate signed URL");
    }

    return response.json();
  }

  private async uploadToS3(signedUrl: string, file: File): Promise<void> {
    const response = await fetch(signedUrl, {
      method: "PUT",
      body: file,
      headers: {
        "Content-Type": file.type,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to upload video to S3");
    }
  }
}

export default function EditVideoModal({
  show,
  onClose,
  lesson,
  refetchCourse,
}: EditVideoModalProps) {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStage, setUploadStage] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDetectingDuration, setIsDetectingDuration] = useState(false);
  const [existingVideoUrl, setExistingVideoUrl] = useState<string | null>(null);
  const [isLoadingVideo, setIsLoadingVideo] = useState(true);
  const [showNewVideoUpload, setShowNewVideoUpload] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm();

  // Watch the duration field to display it in the UI
  const durationValue = watch("duration");

  // Initialize form with lesson data
  useEffect(() => {
    if (lesson) {
      reset({
        title: lesson.title,
        description: lesson.description,
        order: lesson.order.toString(),
        notes: lesson.notes || "",
        duration: lesson.duration || "",
      });
    }
  }, [lesson, reset]);

  // Fetch existing video URL
  useEffect(() => {
    const fetchVideoUrl = async () => {
      if (show && lesson) {
        try {
          setIsLoadingVideo(true);
          const { videoUrl } = await getVideoUrl(lesson.id);
          setExistingVideoUrl(videoUrl);
        } catch (error) {
          console.error("Error fetching video URL:", error);
          toast.error("حدث خطأ أثناء تحميل الفيديو");
        } finally {
          setIsLoadingVideo(false);
        }
      }
    };

    fetchVideoUrl();
  }, [show, lesson]);

  // Get auth token from cookies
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
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
      setUploadError(null);
      setShowNewVideoUpload(true);

      // Auto-detect duration
      setIsDetectingDuration(true);
      try {
        const duration = await getVideoDuration(file);
        setValue("duration", duration.toString());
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

  // Prevent form submission when clicking on video player
  const handleVideoPlayerClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const uploadVideoDirectly = async (formData: FormData): Promise<any> => {
    const token = getAuthToken();
    if (!token) {
      throw new Error("Authentication required");
    }

    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
    const uploader = new DirectS3Uploader(baseUrl, token);

    // Set progress callback
    uploader.setProgressCallback((percentage, stage) => {
      setUploadProgress(percentage);
      setUploadStage(stage);
    });

    // Upload the video file
    const videoFile = formData.get("video") as File;
    if (!videoFile) {
      throw new Error("No video file provided");
    }

    // Upload video to S3 and get S3 key
    const s3Key = await uploader.uploadVideo(videoFile);

    // Now update the lesson with the S3 key
    const lessonData = {
      title: formData.get("title"),
      description: formData.get("description"),
      order: formData.get("order"),
      notes: formData.get("notes") || "",
      duration: formData.get("duration") || "",
      videoUrl: s3Key, // Use the S3 key from the upload
    };

    const lessonResponse = await fetch(
      `${baseUrl}/teacher/lessons/${lesson.id}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(lessonData),
      }
    );

    if (!lessonResponse.ok) {
      const errorData = await lessonResponse.json().catch(() => ({}));
      throw new Error(errorData.message || "Failed to update lesson");
    }

    return lessonResponse.json();
  };

  const onSubmit = async (data: any) => {
    try {
      setIsLoading(true);
      setIsUploading(true);
      setUploadError(null);
      setUploadProgress(0);
      setUploadStage("");

      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("order", data.order?.toString() || "1");
      formData.append("notes", data.notes || "");
      formData.append("duration", data.duration || "");

      if (videoFile) {
        formData.append("video", videoFile);
      }

      await uploadVideoDirectly(formData);

      toast.success("تم تحديث الفيديو بنجاح");
      reset();
      setVideoFile(null);
      setVideoPreview(null);
      setUploadProgress(0);
      setUploadStage("");
      setShowNewVideoUpload(false);
      onClose();
      refetchCourse();
    } catch (error: any) {
      const errorMessage = error.message || "حدث خطأ أثناء تحديث الفيديو";
      setUploadError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
      setIsUploading(false);
    }
  };

  const getStageText = (stage: string) => {
    switch (stage) {
      case "generating-url":
        return "جاري إنشاء رابط الرفع...";
      case "uploading-to-s3":
        return "جاري رفع الفيديو...";
      case "completed":
        return "تم الرفع بنجاح!";
      default:
        return "جاري الرفع...";
    }
  };

  // Format duration for display
  const formatDuration = (duration: string | number): string => {
    if (!duration) return "";
    const num = parseFloat(duration.toString());
    if (isNaN(num)) return "";

    const minutes = Math.floor(num);
    const seconds = Math.round((num - minutes) * 60);

    if (seconds === 0) {
      return `${minutes} دقيقة`;
    } else {
      return `${minutes}:${seconds.toString().padStart(2, "0")}`;
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div
        className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">تعديل الفيديو</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            disabled={isUploading}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label
                htmlFor="video-title"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                عنوان الفيديو *
              </Label>
              <Input
                {...register("title")}
                id="video-title"
                placeholder="أدخل عنوان الفيديو"
                required
                disabled={isUploading}
              />
            </div>
            <div>
              <Label
                htmlFor="video-description"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                وصف الفيديو *
              </Label>
              <Textarea
                {...register("description")}
                id="video-description"
                placeholder="أدخل وصف مفصل للفيديو"
                rows={3}
                required
                disabled={isUploading}
              />
            </div>
            <div>
              <Label
                htmlFor="video-number"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                رقم الفيديو
              </Label>
              <Input
                {...register("order", {
                  pattern: {
                    value: /^[0-9]+$/,
                    message: "يجب إدخال أرقام إنجليزية فقط",
                  },
                  required: "يجب إدخال أرقام إنجليزية فقط",
                })}
                id="video-number"
                placeholder="مثال: 1"
                disabled={isUploading}
                onKeyPress={(e) => {
                  const char = String.fromCharCode(e.which);
                  if (!/[0-9]/.test(char)) {
                    e.preventDefault();
                  }
                }}
              />
              {errors.order && (
                <p className="text-red-500 text-sm">
                  {errors.order.message as string}
                </p>
              )}
            </div>
            <div>
              <Label
                htmlFor="video-notes"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                ملاحظات إضافية
              </Label>
              <Textarea
                {...register("notes")}
                id="video-notes"
                placeholder="ملاحظات إضافية للدرس (اختياري)"
                rows={2}
                disabled={isUploading}
              />
            </div>
            <div>
              <Label
                htmlFor="video-duration"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                مدة الفيديو (بالدقائق) *
              </Label>
              <div className="relative">
                <Input
                  {...register("duration", {
                    required: "مدة الفيديو مطلوبة",
                    min: {
                      value: 0.01,
                      message: "يجب أن تكون المدة أكبر من 0",
                    },
                  })}
                  id="video-duration"
                  placeholder="مثال: 15.5"
                  type="number"
                  step="0.01"
                  min="0.01"
                  disabled={isUploading}
                  className="pr-12"
                />
                {isDetectingDuration && (
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <Loader2 className="w-4 h-4 text-gray-400 animate-spin" />
                  </div>
                )}
                {durationValue && !isDetectingDuration && (
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {formatDuration(durationValue)}
                  </div>
                )}
              </div>
              {errors.duration && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.duration.message as string}
                </p>
              )}
              <p className="text-xs text-gray-500 mt-1">
                سيتم اكتشاف المدة تلقائياً عند رفع فيديو جديد
              </p>
            </div>
          </div>

          {/* Video Upload Section */}
          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              {existingVideoUrl ? "استبدال الفيديو (اختياري)" : "رفع فيديو"}
            </Label>
            <div
              className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-300 ${
                videoPreview
                  ? "border-green-300 bg-green-50"
                  : "border-gray-300 hover:border-pink-500"
              }`}
              onDrop={handleVideoDrop}
              onDragOver={handleVideoDragOver}
            >
              {videoPreview ? (
                <div className="space-y-4">
                  <video
                    src={videoPreview}
                    controls
                    className="w-full max-h-48 mx-auto rounded-lg"
                  />
                  <div className="text-sm text-gray-600">
                    <p>اسم الملف: {videoFile?.name}</p>
                    <p>
                      الحجم:{" "}
                      {videoFile
                        ? (videoFile.size / (1024 * 1024)).toFixed(1)
                        : 0}{" "}
                      MB
                    </p>
                    <p>النوع: {videoFile?.type}</p>
                    {durationValue && (
                      <p>المدة: {formatDuration(durationValue)}</p>
                    )}
                  </div>
                  <div className="flex items-center justify-center space-x-2 space-x-reverse">
                    <Button
                      type="button"
                      onClick={() => {
                        setVideoFile(null);
                        setVideoPreview("");
                        setShowNewVideoUpload(false);
                        setValue("duration", "");
                      }}
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                      disabled={isUploading}
                    >
                      <Trash2 className="w-4 h-4 ml-1" />
                      إزالة الفيديو
                    </Button>
                  </div>
                </div>
              ) : existingVideoUrl ? (
                <div className="space-y-4">
                  <div className="bg-gray-100 rounded-lg p-4">
                    {isLoadingVideo ? (
                      <div className="flex items-center justify-center h-32">
                        <div className="text-center">
                          <Loader2 className="w-6 h-6 animate-spin text-gray-500 mx-auto mb-2" />
                          <p className="text-gray-600 text-xs">
                            جاري تحميل الفيديو...
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div
                        className="space-y-2"
                        onClick={handleVideoPlayerClick}
                      >
                        <VideoPlayer
                          videoUrl={existingVideoUrl}
                          isLoading={false}
                        />
                        <p className="text-xs text-gray-500 text-center">
                          هذا هو الفيديو الحالي. اسحب وأفلت فيديو جديد
                          لاستبداله.
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] rounded-full flex items-center justify-center mx-auto">
                      <Play className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-gray-900 mb-2">
                        اسحب وأفلت الفيديو هنا
                      </p>
                      <p className="text-gray-600 mb-4">
                        أو انقر لاختيار ملف من جهازك
                      </p>
                      <Button
                        type="button"
                        onClick={() =>
                          document.getElementById("video-upload")?.click()
                        }
                        variant="outline"
                        className="bg-white hover:bg-gray-50"
                        disabled={isUploading}
                      >
                        <Upload className="w-4 h-4 ml-2" />
                        اختيار ملف
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] rounded-full flex items-center justify-center mx-auto">
                    <Play className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900 mb-2">
                      اسحب وأفلت الفيديو هنا
                    </p>
                    <p className="text-gray-600 mb-4">
                      أو انقر لاختيار ملف من جهازك
                    </p>
                    <Button
                      type="button"
                      onClick={() =>
                        document.getElementById("video-upload")?.click()
                      }
                      variant="outline"
                      className="bg-white hover:bg-gray-50"
                      disabled={isUploading}
                    >
                      <Upload className="w-4 h-4 ml-2" />
                      اختيار ملف
                    </Button>
                  </div>
                </div>
              )}
              <input
                id="video-upload"
                type="file"
                accept=".mp4,.avi,.mov,.wmv,.flv,.webm,video/*"
                onChange={handleVideoUpload}
                className="hidden"
                disabled={isUploading}
              />
            </div>
          </div>

          {/* Upload Progress */}
          {isUploading && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>{getStageText(uploadStage)}</span>
                <span>{uploadProgress.toFixed(1)}%</span>
              </div>
              <div className="relative">
                <Progress
                  value={uploadProgress}
                  className="h-3"
                  indicatorClassName="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b]"
                  rtl={true}
                />
                {uploadStage === "uploading-to-s3" && uploadProgress >= 80 && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="w-4 h-4 text-[#c44c6b] animate-spin" />
                  </div>
                )}
              </div>

              {/* Stage indicator */}
              <div className="flex items-center justify-center space-x-2 space-x-reverse text-xs text-gray-500">
                <div
                  className={`w-2 h-2 rounded-full ${
                    uploadStage === "generating-url"
                      ? "bg-[#c44c6b]"
                      : "bg-gray-300"
                  }`}
                ></div>
                <div
                  className={`w-2 h-2 rounded-full ${
                    uploadStage === "uploading-to-s3"
                      ? "bg-[#c44c6b]"
                      : "bg-gray-300"
                  }`}
                ></div>
                <div
                  className={`w-2 h-2 rounded-full ${
                    uploadStage === "completed" ? "bg-[#c44c6b]" : "bg-gray-300"
                  }`}
                ></div>
              </div>
            </div>
          )}

          {/* Error display */}
          {uploadError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <AlertCircle className="w-5 h-5 text-red-600 ml-2" />
                <p className="text-sm text-red-800">{uploadError}</p>
              </div>
            </div>
          )}

          <div className="flex items-center space-x-3 space-x-reverse pt-4">
            <Button
              type="submit"
              disabled={isLoading || isUploading || !durationValue}
              className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] disabled:opacity-50"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                  {uploadStage === "completed"
                    ? "جاري تحديث الدرس..."
                    : "جاري الرفع..."}
                </>
              ) : (
                "تحديث الفيديو"
              )}
            </Button>
            <Button onClick={onClose} variant="outline" disabled={isUploading}>
              إلغاء
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
