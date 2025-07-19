import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Upload, X, Trash2, Play, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { createLesson } from "@/server-actions/teacher";
import { toast } from "react-toastify";

interface AddVideoModalProps {
  show: boolean;
  onClose: () => void;
  moduleId: string;
  refetchCourse: () => void;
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
  const [isUploading, setIsUploading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleVideoDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    setVideoFile(file);
    setVideoPreview(URL.createObjectURL(file));
  };
  const handleVideoDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };
  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  // Custom upload function with progress tracking
  const uploadVideoWithProgress = async (formData: FormData): Promise<any> => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      // Get auth token from cookies
      const getAuthToken = () => {
        const cookies = document.cookie.split(";");
        const tokenCookie = cookies.find((cookie) =>
          cookie.trim().startsWith("token=")
        );
        return tokenCookie ? tokenCookie.split("=")[1] : null;
      };

      const token = getAuthToken();
      if (!token) {
        reject(new Error("Authentication required"));
        return;
      }

      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
      const url = `${baseUrl}/teacher/modules/${moduleId}/lessons`;

      xhr.open("POST", url, true);
      xhr.setRequestHeader("Authorization", `Bearer ${token}`);

      // Track upload progress
      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable) {
          // Only go up to 90% during upload, save 10% for processing
          const uploadProgress = Math.round((event.loaded / event.total) * 90);
          setUploadProgress(uploadProgress);

          // When upload reaches 90%, switch to processing state
          if (uploadProgress >= 90) {
            setIsProcessing(true);
          }
        }
      });

      // Handle response
      xhr.onload = () => {
        // Set progress to 100% only when the entire request is complete
        setUploadProgress(100);

        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const response = JSON.parse(xhr.responseText);
            resolve(response);
          } catch (error) {
            resolve(xhr.responseText);
          }
        } else {
          try {
            const error = JSON.parse(xhr.responseText);
            reject(
              new Error(error.message || `HTTP error! status: ${xhr.status}`)
            );
          } catch (error) {
            reject(new Error(`HTTP error! status: ${xhr.status}`));
          }
        }
      };

      // Handle errors
      xhr.onerror = () => {
        reject(new Error("Network error occurred"));
      };

      xhr.ontimeout = () => {
        reject(new Error("Request timeout"));
      };
      console.log(formData);
      // Send the request
      xhr.send(formData);
    });
  };

  const onSubmit = async (data: any) => {
    try {
      setIsLoading(true);
      setIsUploading(true);
      setIsProcessing(false);
      setUploadProgress(0);

      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("order", data.order?.toString() || "1");
      formData.append("duration", data.duration?.toString() || "0");

      if (videoFile) {
        formData.append("video", videoFile);
      }

      const response = await uploadVideoWithProgress(formData);

      toast.success("تم إضافة الفيديو بنجاح");
      reset();
      setVideoFile(null);
      setVideoPreview(null);
      setUploadProgress(0);
      onClose();
      refetchCourse();
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ أثناء رفع الفيديو");
    } finally {
      setIsLoading(false);
      setIsUploading(false);
      setIsProcessing(false);
      setUploadProgress(0);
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
            disabled={isUploading || isProcessing}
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
                disabled={isUploading || isProcessing}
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
                disabled={isUploading || isProcessing}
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
                disabled={isUploading || isProcessing}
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
                htmlFor="video-number"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                مدة الفيديو
              </Label>
              <Input
                {...register("duration", {
                  pattern: {
                    value: /^[0-9]+$/,
                    message: "يجب إدخال أرقام إنجليزية فقط",
                  },
                  required: "يجب إدخال أرقام إنجليزية فقط",
                })}
                id="video-duration"
                placeholder="مثال: 10"
                disabled={isUploading || isProcessing}
              />
              {errors.duration && (
                <p className="text-red-500 text-sm">
                  {errors.duration.message as string}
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
                  <div className="flex items-center justify-center space-x-2 space-x-reverse">
                    <Button
                      type="button"
                      onClick={() => {
                        setVideoFile(null);
                        setVideoPreview("");
                      }}
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                      disabled={isUploading || isProcessing}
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
                      disabled={isUploading || isProcessing}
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
                accept="video/*"
                onChange={handleVideoUpload}
                className="hidden"
                disabled={isUploading || isProcessing}
              />
            </div>
          </div>

          {/* Upload Progress */}
          {(isUploading || isProcessing) && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>
                  {isProcessing
                    ? "جاري معالجة الفيديو..."
                    : "جاري رفع الفيديو..."}
                </span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="relative">
                <Progress
                  value={uploadProgress}
                  className="h-2"
                  indicatorClassName="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b]"
                  rtl={true}
                />
                {isProcessing && uploadProgress === 100 && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="w-4 h-4 text-[#c44c6b] animate-spin" />
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="flex items-center space-x-3 space-x-reverse pt-4">
            <Button
              type="submit"
              disabled={!videoFile || isLoading || isUploading || isProcessing}
              className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                  جاري المعالجة...
                </>
              ) : isUploading ? (
                "جاري الرفع..."
              ) : (
                "إضافة الفيديو"
              )}
            </Button>
            <Button
              onClick={onClose}
              variant="outline"
              disabled={isUploading || isProcessing}
            >
              إلغاء
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
