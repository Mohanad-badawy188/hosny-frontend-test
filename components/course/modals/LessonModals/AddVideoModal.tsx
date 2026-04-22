import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import {
  Upload,
  X,
  Trash2,
  Play,
  Loader2,
  AlertCircle,
  Crown,
} from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { getVideoUrl } from "@/server-actions/teacher";
import VideoPlayer from "../../../teacher/videos/VideoPlayer";
import { authFetchWithRefresh } from "@/lib/client-auth";

import { Lesson } from "@/types/course";

interface AddVideoModalProps {
  show: boolean;
  onClose: () => void;
  moduleId: string;
  refetchCourse: () => void;
  editLesson?: Lesson;
}

// Direct video uploader class for handling video uploads to Bunny Stream via signed URL
class DirectBunnyStreamUploader {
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
      // Step 1: Get signed URL from backend
      this.onProgress?.(0, "uploading");

      const signedUrlResponse = await authFetchWithRefresh(
        `${this.baseUrl}/teacher/videos/signed-url`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${this.authToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fileName: file.name,
            contentType: file.type || "video/mp4",
          }),
        }
      );

      if (!signedUrlResponse.ok) {
        const errorData = await signedUrlResponse.json().catch(() => ({}));
        throw new Error(
          errorData.message || "Failed to get signed URL for upload"
        );
      }

      const signedUrlData = await signedUrlResponse.json();
      const uploadUrl = signedUrlData.uploadUrl;
      const videoId = signedUrlData.videoId;
      // Use uploadInstructions headers if available, otherwise fall back to headers
      const headers =
        signedUrlData.uploadInstructions?.headers || signedUrlData.headers;

      if (!uploadUrl || !videoId) {
        throw new Error(
          "Invalid response from server: missing uploadUrl or videoId"
        );
      }

      if (!headers) {
        throw new Error("Invalid response from server: missing headers");
      }

      console.log("Bunny Stream Upload Info:", {
        uploadUrl,
        videoId,
        fileSize: file.size,
        fileName: file.name,
        contentType: file.type,
        headers: Object.keys(headers),
      });

      // Step 2: Upload file directly to Bunny Stream using PUT request
      return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();

        // Track upload progress with smooth updates
        let lastPercentage = 0;
        let uploadComplete = false;

        xhr.upload.addEventListener("progress", (event) => {
          if (event.lengthComputable) {
            const percentage = Math.floor((event.loaded / event.total) * 100);
            // Only update if percentage actually changed to avoid unnecessary updates
            if (
              percentage !== lastPercentage &&
              percentage >= 0 &&
              percentage <= 100
            ) {
              lastPercentage = percentage;
              this.onProgress?.(percentage, "uploading");

              // When upload reaches 100%, switch to processing stage
              if (percentage === 100 && !uploadComplete) {
                uploadComplete = true;
                this.onProgress?.(100, "processing");
              }
            }
          }
        });

        // Handle completion (Bunny Stream is processing the video)
        xhr.addEventListener("load", () => {
          console.log("Upload response:", {
            status: xhr.status,
            statusText: xhr.statusText,
            responseHeaders: xhr.getAllResponseHeaders(),
            responseText: xhr.responseText?.substring(0, 200),
          });

          // PUT request typically returns 200 OK or 204 No Content for successful uploads
          if (xhr.status === 200 || xhr.status === 204 || xhr.status === 201) {
            this.onProgress?.(100, "completed");
            // Return the video ID from the response
            resolve(videoId);
          } else {
            try {
              const errorData = JSON.parse(xhr.responseText);
              reject(
                new Error(
                  errorData.message ||
                    `Failed to upload video to Bunny Stream (Status: ${xhr.status})`
                )
              );
            } catch {
              reject(
                new Error(
                  `Upload failed with status ${xhr.status}. Response: ${
                    xhr.responseText || "No response"
                  }`
                )
              );
            }
          }
        });

        // Handle errors
        xhr.addEventListener("error", () => {
          reject(new Error("Network error during upload to Bunny Stream"));
        });

        xhr.addEventListener("abort", () => {
          reject(new Error("Upload was aborted"));
        });

        // Handle timeout
        xhr.addEventListener("timeout", () => {
          reject(new Error("Upload timeout - the upload took too long"));
        });

        // Set a reasonable timeout (30 minutes for large files)
        xhr.timeout = 30 * 60 * 1000;

        // Upload using PUT request to Bunny Stream
        xhr.open("PUT", uploadUrl);

        // Set required headers: AccessKey and Content-Type
        if (headers.AccessKey) {
          xhr.setRequestHeader("AccessKey", headers.AccessKey);
        }

        const contentType = headers["Content-Type"] || file.type || "video/mp4";
        xhr.setRequestHeader("Content-Type", contentType);

        console.log("Sending upload request with headers:", {
          uploadUrl,
          accessKey: headers.AccessKey ? "***" : "missing",
          contentType,
          fileSize: file.size,
        });

        // Send the file as binary data
        xhr.send(file);
      });
    } catch (error) {
      throw error;
    }
  }
}

export default function AddVideoModal({
  show,
  onClose,
  moduleId,
  refetchCourse,
  editLesson,
}: AddVideoModalProps) {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStage, setUploadStage] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDetectingDuration, setIsDetectingDuration] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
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
  } = useForm({
    defaultValues: editLesson
      ? {
          title: editLesson.title,
          description: editLesson.description || "",
          duration: editLesson.duration,
          isPreview: editLesson.isPreview,
          order: editLesson.order || 1,
          notes: editLesson.notes || "",
        }
      : {
          title: "",
          description: "",
          duration: 0,
          isPreview: false,
          order: 1,
          notes: "",
        },
  });

  // Watch the duration field to display it in the UI
  const durationValue = watch("duration");

  // Set initial state for editing
  useEffect(() => {
    if (editLesson) {
      setIsPreview(editLesson.isPreview);
    }
  }, [editLesson]);

  // Fetch existing video URL when editing
  useEffect(() => {
    const fetchVideoUrl = async () => {
      if (show && editLesson) {
        try {
          setIsLoadingVideo(true);
          const { videoUrl } = await getVideoUrl(editLesson.id);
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
  }, [show, editLesson]);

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
        setValue("duration", duration);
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

  // Prevent keyboard shortcuts on video (space for play/pause, f for fullscreen, etc.)
  const handleVideoKeyDown = (e: React.KeyboardEvent) => {
    const blockedKeys = [" ", "Space", "f", "F", "k", "K", "m", "M", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];
    if (blockedKeys.includes(e.key) || blockedKeys.includes(e.code)) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const uploadVideoDirectly = async (
    formData: FormData,
    data: any
  ): Promise<any> => {
    const token = getAuthToken();
    if (!token) {
      throw new Error("Authentication required");
    }

    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
    const uploader = new DirectBunnyStreamUploader(baseUrl, token);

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

    // Upload video directly to Bunny Stream and get video ID
    const videoId = await uploader.uploadVideo(videoFile);

    // Now create the lesson with the Bunny Stream video ID
    const payload = {
      title: data.title,
      description: data.description,
      type: "VIDEO",
      order: +data.order,
      isPreview: isPreview,
      notes: data.notes,
      duration: +data.duration,
      video: {
        videoUrl: videoId,
        duration: +data.duration,
      },
    };
    console.log(payload);
    const lessonResponse = await authFetchWithRefresh(
      `${baseUrl}/teacher/modules/${moduleId}/lessons`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    if (!lessonResponse.ok) {
      const errorData = await lessonResponse.json().catch(() => ({}));
      throw new Error(errorData.message || "Failed to create lesson");
    }

    return lessonResponse.json();
  };

  const updateVideoDirectly = async (
    formData: FormData,
    data: any,
    lessonId: string
  ) => {
    let videoUrl = null; // Use the fetched existing video URL
    const oldVideoUrl = editLesson?.videoLesson?.videoUrl;

    // If there's a new video file, upload it
    if (formData.get("video")) {
      const authToken = getAuthToken();
      if (!authToken) {
        throw new Error("لم يتم العثور على رمز المصادقة");
      }

      const uploader = new DirectBunnyStreamUploader(
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000",
        authToken
      );

      uploader.setProgressCallback((percentage, stage) => {
        setUploadProgress(percentage);
        setUploadStage(stage);
      });

      const videoFile = formData.get("video") as File;
      videoUrl = await uploader.uploadVideo(videoFile);
    }
    // Update the lesson with new data - using same payload structure as create
    const authToken = getAuthToken();
    const lessonData: any = {
      title: data.title,
      description: data.description,
      type: "VIDEO",
      order: +data.order,
      isPreview: isPreview,
      notes: data.notes,
      duration: +data.duration,
    };

    // Only include video object if a new video was uploaded
    if (videoUrl) {
      lessonData.video = {
        videoUrl: videoUrl,
        duration: +data.duration,
      };
    }

    const lessonResponse = await authFetchWithRefresh(
      `${process.env.NEXT_PUBLIC_API_URL}/teacher/lessons/${lessonId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(lessonData),
      }
    );

    if (!lessonResponse.ok) {
      const errorData = await lessonResponse.json();
      throw new Error(errorData.message || "فشل في تحديث الدرس");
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

      // Only append video file if there's a new one or if we're creating
      if (videoFile) {
        formData.append("video", videoFile);
      }

      if (editLesson) {
        // Update existing lesson
        await updateVideoDirectly(formData, data, editLesson.id);
        toast.success("تم تعديل الفيديو بنجاح");
        toast.info("سيتم تفعيل الفيديو خلال 3-5 دقائق");
      } else {
        // Create new lesson
        await uploadVideoDirectly(formData, data);
        toast.success("تم إضافة الفيديو بنجاح");
        toast.info("سيتم تفعيل الفيديو خلال 3-5 دقائق");
      }

      reset();
      setVideoFile(null);
      setVideoPreview(null);
      setUploadProgress(0);
      setUploadStage("");
      setIsPreview(false);
      setShowNewVideoUpload(false);
      onClose();
      refetchCourse();
    } catch (error: any) {
      const errorMessage =
        error.message ||
        (editLesson
          ? "حدث خطأ أثناء تعديل الفيديو"
          : "حدث خطأ أثناء رفع الفيديو");
      setUploadError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
      setIsUploading(false);
    }
  };

  const getStageText = (stage: string, progress: number) => {
    switch (stage) {
      case "uploading":
        return "جاري رفع الفيديو...";
      case "processing":
        return "جاري معالجة الفيديو...";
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
        className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto dark:bg-card dark:border dark:border-border"
        dir="rtl"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-zinc-100">
            {editLesson ? "تعديل الفيديو" : "إضافة فيديو جديد"}
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-zinc-400 dark:hover:text-zinc-200"
            disabled={isUploading}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* File size warning for large files */}
        {videoFile && videoFile.size > 100 * 1024 * 1024 && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-blue-600 ml-2" />
              <div className="text-sm text-blue-800">
                <p className="font-medium">ملف كبير</p>
                <p>
                  سيتم رفع هذا الملف مباشرة إلى التخزين السحابي. حجم الملف:{" "}
                  {(videoFile.size / (1024 * 1024)).toFixed(1)} MB
                </p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label
                htmlFor="video-title"
                className="block text-sm font-medium text-gray-700 mb-2 dark:text-zinc-300"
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
                className="block text-sm font-medium text-gray-700 mb-2 dark:text-zinc-300"
              >
                وصف الفيديو
              </Label>
              <Textarea
                {...register("description")}
                id="video-description"
                placeholder="أدخل وصف مفصل للفيديو"
                rows={3}
                disabled={isUploading}
              />
            </div>
            <div>
              <Label
                htmlFor="video-number"
                className="block text-sm font-medium text-gray-700 mb-2 dark:text-zinc-300"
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
                className="block text-sm font-medium text-gray-700 mb-2 dark:text-zinc-300"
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

            {/* Preview Toggle */}
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <Crown className="w-5 h-5 text-yellow-600" />
                    <Label className="text-base font-medium text-yellow-800">
                      درس مجاني (معاينة)
                    </Label>
                  </div>
                  <p className="text-yellow-700 text-sm">
                    السماح للطلاب بمشاهدة هذا الدرس مجاناً قبل شراء الكورس
                  </p>
                </div>
                <div className="mr-4">
                  <Switch
                    checked={isPreview}
                    onCheckedChange={setIsPreview}
                    disabled={isUploading}
                    className="data-[state=checked]:bg-yellow-600"
                  />
                </div>
              </div>
            </div>

            <div>
              <Label
                htmlFor="video-duration"
                className="block text-sm font-medium text-gray-700 mb-2 dark:text-zinc-300"
              >
                مدة الفيديو (بالدقائق) *
              </Label>
              <div className="relative">
                <Input
                  {...register("duration", {
                    required: "مدة الفيديو مطلوبة",
                    min: {
                      value: 0.1,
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
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded dark:bg-zinc-800 dark:text-zinc-300">
                    {formatDuration(durationValue)}
                  </div>
                )}
              </div>
              {errors.duration && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.duration.message as string}
                </p>
              )}
              <p className="text-xs text-gray-500 mt-1 dark:text-zinc-400">
                سيتم اكتشاف المدة تلقائياً عند رفع الفيديو
              </p>
            </div>
          </div>

          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2 dark:text-zinc-300">
              {existingVideoUrl ? "استبدال الفيديو (اختياري)" : "رفع الفيديو *"}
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
                <div className="space-y-4" onKeyDownCapture={handleVideoKeyDown}>
                  <video
                    src={videoPreview}
                    controls
                    className="w-full max-h-64 mx-auto rounded-lg"
                    tabIndex={-1}
                    onKeyDown={handleVideoKeyDown}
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
                        setUploadError(null);
                        setValue("duration", 0);
                        setShowNewVideoUpload(false);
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
                  <div className="bg-gray-100 rounded-lg p-4 dark:bg-zinc-800">
                    {isLoadingVideo ? (
                      <div className="flex items-center justify-center h-32">
                        <div className="text-center">
                          <Loader2 className="w-6 h-6 animate-spin text-gray-500 mx-auto mb-2" />
                          <p className="text-gray-600 text-xs dark:text-zinc-400">
                            جاري تحميل الفيديو...
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div
                        className="space-y-2"
                        onClick={handleVideoPlayerClick}
                        onKeyDownCapture={handleVideoKeyDown}
                      >
                        <VideoPlayer
                          videoUrl={existingVideoUrl}
                          isLoading={false}
                        />
                        <p className="text-xs text-gray-500 text-center dark:text-zinc-400">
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
                      <p className="text-lg font-semibold text-gray-900 mb-2 dark:text-zinc-100">
                        اسحب وأفلت الفيديو هنا
                      </p>
                      <p className="text-gray-600 mb-4 dark:text-zinc-400">
                        أو انقر لاختيار ملف من جهازك
                      </p>
                      <Button
                        type="button"
                        onClick={() =>
                          document.getElementById("video-upload")?.click()
                        }
                        variant="outline"
                        className="bg-white hover:bg-gray-50 dark:bg-card dark:hover:bg-zinc-800"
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
                    <p className="text-lg font-semibold text-gray-900 mb-2 dark:text-zinc-100">
                      اسحب وأفلت الفيديو هنا
                    </p>
                    <p className="text-gray-600 mb-2 dark:text-zinc-400">
                      أو انقر لاختيار ملف من جهازك
                    </p>
                    <p className="text-sm text-gray-500 mb-2"></p>
                    <p className="text-xs text-gray-400 mb-4 dark:text-zinc-500">
                      الصيغ المدعومة: MP4, AVI, MOV, WMV, FLV, WebM
                    </p>
                    <Button
                      type="button"
                      onClick={() =>
                        document.getElementById("video-upload")?.click()
                      }
                      variant="outline"
                      className="bg-white hover:bg-gray-50 dark:bg-card dark:hover:bg-zinc-800"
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
              <div className="flex items-center justify-between text-sm text-gray-600 dark:text-zinc-300">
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
              </div>

              {/* Stage indicator */}
              <div className="flex items-center justify-center space-x-2 space-x-reverse text-xs text-gray-500 dark:text-zinc-400">
                <div
                  className={`w-2 h-2 rounded-full ${
                    uploadStage === "uploading" ||
                    uploadStage === "processing" ||
                    uploadStage === "completed"
                      ? "bg-[#c44c6b]"
                      : "bg-gray-300"
                  }`}
                ></div>
                <div
                  className={`w-2 h-2 rounded-full ${
                    uploadStage === "processing" || uploadStage === "completed"
                      ? "bg-yellow-500"
                      : "bg-gray-300"
                  }`}
                ></div>
                <div
                  className={`w-2 h-2 rounded-full ${
                    uploadStage === "completed" ? "bg-green-500" : "bg-gray-300"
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
              disabled={
                (!videoFile && !editLesson && !existingVideoUrl) ||
                isLoading ||
                isUploading ||
                !durationValue
              }
              className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] disabled:opacity-50"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                  {uploadStage === "completed"
                    ? "جاري إنشاء الدرس..."
                    : "جاري الرفع..."}
                </>
              ) : editLesson ? (
                "تحديث الفيديو"
              ) : (
                "إضافة الفيديو"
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
