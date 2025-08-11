import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Upload, X, Trash2, Play, Loader2, AlertCircle } from "lucide-react";
import { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

interface AddVideoModalProps {
  show: boolean;
  onClose: () => void;
  moduleId: string;
  refetchCourse: () => void;
}

// Chunked uploader class for handling large video files
class ChunkedUploader {
  private baseUrl: string;
  private authToken: string;
  private chunkSize: number;
  private onProgress?: (percentage: number, stage: string) => void;

  constructor(
    baseUrl: string,
    authToken: string,
    chunkSize: number = 5 * 1024 * 1024
  ) {
    this.baseUrl = baseUrl;
    this.authToken = authToken;
    this.chunkSize = chunkSize; // 5MB default
  }

  setProgressCallback(callback: (percentage: number, stage: string) => void) {
    this.onProgress = callback;
  }

  async uploadFile(
    file: File,
    fileExtension: string,
    mimeType: string
  ): Promise<string> {
    let uploadId: string | null = null;

    try {
      // Step 1: Initialize upload
      this.onProgress?.(0, "initializing");
      const initResponse = await this.initializeUpload(file, fileExtension);
      const { uploadId: id, totalChunks } = initResponse;
      uploadId = id;

      // Step 2: Upload chunks
      this.onProgress?.(5, "uploading");
      for (let i = 0; i < totalChunks; i++) {
        const start = i * this.chunkSize;
        const end = Math.min(start + this.chunkSize, file.size);
        const chunk = file.slice(start, end);

        // Create a new blob with application/octet-stream for chunks
        const chunkBlob = new Blob([chunk], {
          type: "application/octet-stream",
        });

        console.log(
          `Uploading chunk ${i}/${totalChunks - 1} (size: ${
            chunkBlob.size
          } bytes, type: ${chunkBlob.type})`
        );
        await this.uploadChunk(uploadId!, i, chunkBlob);

        // Update progress (5% to 90%)
        const uploadProgress = 5 + ((i + 1) / totalChunks) * 85;
        this.onProgress?.(uploadProgress, "uploading");
      }

      // Step 3: Return uploadId for lesson creation (don't complete upload here)
      this.onProgress?.(100, "completed");
      return uploadId!;
    } catch (error) {
      // Abort upload on error
      if (uploadId) {
        try {
          await this.abortUpload(uploadId);
        } catch (abortError) {
          console.error("Failed to abort upload:", abortError);
        }
      }
      throw error;
    }
  }

  private async initializeUpload(file: File, fileExtension: string) {
    const response = await fetch(`${this.baseUrl}/teacher/upload/initialize`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.authToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fileName: file.name,
        contentType: fileExtension, // Send just the extension (mp4, avi, etc.)
        totalSize: file.size,
        chunkSize: this.chunkSize,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Failed to initialize upload");
    }

    return response.json();
  }

  private async uploadChunk(
    uploadId: string,
    chunkNumber: number,
    chunk: Blob
  ) {
    const formData = new FormData();
    // Send all three pieces of information in FormData body: uploadId, chunkNumber, and chunk
    formData.append("uploadId", uploadId);
    formData.append("chunkNumber", chunkNumber.toString());

    // Append the chunk directly without modifying its MIME type
    // The server will validate the chunk's natural type
    formData.append("chunk", chunk);

    // Use clean URL without query parameters - server expects data in FormData body
    const url = `${this.baseUrl}/teacher/upload/chunk`;

    console.log(`Uploading chunk ${chunkNumber} to URL: ${url}`);
    console.log(
      `FormData contains: uploadId=${uploadId}, chunkNumber=${chunkNumber}, chunk size=${chunk.size} bytes`
    );

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.authToken}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.message || `Failed to upload chunk ${chunkNumber}`
      );
    }

    return response.json();
  }

  private async completeUpload(uploadId: string) {
    const response = await fetch(`${this.baseUrl}/teacher/upload/complete`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.authToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ uploadId }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Failed to complete upload");
    }

    return response.json();
  }

  private async abortUpload(uploadId: string) {
    await fetch(`${this.baseUrl}/teacher/upload/abort/${uploadId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${this.authToken}`,
      },
    });
  }
}

export default function AddVideoModal({
  show,
  onClose,
  moduleId,
  refetchCourse,
}: AddVideoModalProps) {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStage, setUploadStage] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Get auth token from cookies
  const getAuthToken = useCallback(() => {
    const cookies = document.cookie.split(";");
    const tokenCookie = cookies.find((cookie) =>
      cookie.trim().startsWith("token=")
    );
    return tokenCookie ? tokenCookie.split("=")[1] : null;
  }, []);

  // Helper function to get file extension
  const getFileExtension = (fileName: string): string => {
    const extension = fileName.toLowerCase().split(".").pop();
    return extension || "";
  };

  // Helper function to detect video MIME type from file extension
  const getVideoMimeType = (fileName: string): string => {
    const extension = fileName.toLowerCase().split(".").pop();
    const mimeTypes: { [key: string]: string } = {
      mp4: "video/mp4",
      avi: "video/x-msvideo",
      mov: "video/quicktime",
      wmv: "video/x-ms-wmv",
      flv: "video/x-flv",
      webm: "video/webm",
      mkv: "video/x-matroska",
      "3gp": "video/3gpp",
      ogv: "video/ogg",
    };
    return mimeTypes[extension || ""] || "video/mp4"; // default to mp4
  };

  // Helper function to validate video file
  const isValidVideoFile = (file: File): boolean => {
    const validExtensions = [
      "mp4",
      "avi",
      "mov",
      "wmv",
      "flv",
      "webm",
      "mkv",
      "3gp",
      "ogv",
    ];
    const extension = file.name.toLowerCase().split(".").pop();

    // Check by extension first
    if (!extension || !validExtensions.includes(extension)) {
      return false;
    }

    // Check by MIME type (if available)
    if (
      file.type &&
      !file.type.startsWith("video/") &&
      file.type !== "application/octet-stream"
    ) {
      return false;
    }

    return true;
  };

  const handleVideoDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && isValidVideoFile(file)) {
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
      setUploadError(null);
    } else {
      toast.error("يرجى اختيار ملف فيديو صحيح (MP4, AVI, MOV, WMV, FLV, WebM)");
    }
  };

  const handleVideoDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && isValidVideoFile(file)) {
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
      setUploadError(null);
    } else {
      toast.error("يرجى اختيار ملف فيديو صحيح (MP4, AVI, MOV, WMV, FLV, WebM)");
    }
  };

  const uploadVideoWithChunks = async (formData: FormData): Promise<any> => {
    const token = getAuthToken();
    if (!token) {
      throw new Error("Authentication required");
    }

    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
    const uploader = new ChunkedUploader(baseUrl, token);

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

    // Get the file extension and MIME type
    const fileExtension = getFileExtension(videoFile.name);
    const correctMimeType = getVideoMimeType(videoFile.name);
    console.log(
      `File: ${videoFile.name}, Extension: ${fileExtension}, Original MIME: ${videoFile.type}, Corrected MIME: ${correctMimeType}`
    );

    const uploadId = await uploader.uploadFile(
      videoFile,
      fileExtension,
      correctMimeType
    );

    // Now create the lesson with the uploadId using the new chunked endpoint
    const lessonData = {
      title: formData.get("title"),
      description: formData.get("description"),
      order: formData.get("order"),
      uploadId: uploadId, // Send uploadId instead of videoUrl
    };

    const lessonResponse = await fetch(
      `${baseUrl}/teacher/modules/${moduleId}/lessons/chunked`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(lessonData),
      }
    );

    if (!lessonResponse.ok) {
      const errorData = await lessonResponse.json().catch(() => ({}));
      throw new Error(errorData.message || "Failed to create lesson");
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

      if (videoFile) {
        formData.append("video", videoFile);
      }

      await uploadVideoWithChunks(formData);

      toast.success("تم إضافة الفيديو بنجاح");
      reset();
      setVideoFile(null);
      setVideoPreview(null);
      setUploadProgress(0);
      setUploadStage("");
      onClose();
      refetchCourse();
    } catch (error: any) {
      const errorMessage = error.message || "حدث خطأ أثناء رفع الفيديو";
      setUploadError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
      setIsUploading(false);
    }
  };

  const getStageText = (stage: string) => {
    switch (stage) {
      case "initializing":
        return "جاري تهيئة الرفع...";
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

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div
        className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">إضافة فيديو جديد</h3>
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

        {/* File size warning for large files */}
        {videoFile && videoFile.size > 100 * 1024 * 1024 && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-blue-600 ml-2" />
              <div className="text-sm text-blue-800">
                <p className="font-medium">ملف كبير</p>
                <p>
                  سيتم رفع هذا الملف على مراحل لضمان الاستقرار. حجم الملف:{" "}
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
          </div>

          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              رفع الفيديو *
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
                    className="w-full max-h-64 mx-auto rounded-lg"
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
                  </div>
                  <div className="flex items-center justify-center space-x-2 space-x-reverse">
                    <Button
                      type="button"
                      onClick={() => {
                        setVideoFile(null);
                        setVideoPreview("");
                        setUploadError(null);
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
              ) : (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] rounded-full flex items-center justify-center mx-auto">
                    <Play className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900 mb-2">
                      اسحب وأفلت الفيديو هنا
                    </p>
                    <p className="text-gray-600 mb-2">
                      أو انقر لاختيار ملف من جهازك
                    </p>
                    <p className="text-sm text-gray-500 mb-2">
                      يدعم الملفات الكبيرة (1GB+) مع رفع تدريجي
                    </p>
                    <p className="text-xs text-gray-400 mb-4">
                      الصيغ المدعومة: MP4, AVI, MOV, WMV, FLV, WebM, MKV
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
                accept=".mp4,.avi,.mov,.wmv,.flv,.webm,.mkv,.3gp,.ogv,video/*"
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
                {uploadStage === "processing" && uploadProgress >= 95 && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="w-4 h-4 text-[#c44c6b] animate-spin" />
                  </div>
                )}
              </div>

              {/* Stage indicator */}
              <div className="flex items-center justify-center space-x-2 space-x-reverse text-xs text-gray-500">
                <div
                  className={`w-2 h-2 rounded-full ${
                    uploadStage === "initializing"
                      ? "bg-[#c44c6b]"
                      : "bg-gray-300"
                  }`}
                ></div>
                <div
                  className={`w-2 h-2 rounded-full ${
                    uploadStage === "uploading" ? "bg-[#c44c6b]" : "bg-gray-300"
                  }`}
                ></div>
                <div
                  className={`w-2 h-2 rounded-full ${
                    uploadStage === "processing"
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
              disabled={!videoFile || isLoading || isUploading}
              className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] disabled:opacity-50"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                  {uploadStage === "completed"
                    ? "جاري إنشاء الدرس..."
                    : "جاري الرفع..."}
                </>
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
