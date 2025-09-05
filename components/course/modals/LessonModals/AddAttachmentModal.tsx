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
  File,
  Loader2,
  AlertCircle,
  Crown,
  FileText,
  Image,
  FileSpreadsheet,
  FileVideo,
  Archive,
} from "lucide-react";
import { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
// JSZip will be imported dynamically

import { Lesson } from "@/types/course";

interface AddAttachmentModalProps {
  show: boolean;
  onClose: () => void;
  moduleId: string;
  refetchCourse: () => void;
  editLesson?: Lesson;
}

// Direct S3 uploader class for handling attachment uploads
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

  async uploadAttachment(file: Blob): Promise<string> {
    try {
      // Step 1: Generate signed URL
      this.onProgress?.(10, "generating-url");
      const { signedUrl, s3Key } = await this.generateSignedUrl(file);

      // Step 2: Upload attachment directly to S3
      this.onProgress?.(30, "uploading-to-s3");
      await this.uploadToS3(signedUrl, file);

      // Step 3: Return S3 key for lesson creation
      this.onProgress?.(100, "completed");
      return s3Key;
    } catch (error) {
      throw error;
    }
  }

  private async generateSignedUrl(file: Blob & { name?: string }) {
    const response = await fetch(
      `${this.baseUrl}/teacher/attachments/signed-url`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.authToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fileName: file?.name,
          contentType: file.type,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Failed to generate signed URL");
    }

    return response.json();
  }

  private async uploadToS3(signedUrl: string, file: Blob): Promise<void> {
    const response = await fetch(signedUrl, {
      method: "PUT",
      body: file,
      headers: {
        "Content-Type": file.type,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to upload attachment to S3");
    }
  }
}

// Helper function to get file icon based on file type
const getFileIcon = (file: Blob & { name?: string }) => {
  const type = file.type.toLowerCase();
  const extension = file.name?.toLowerCase().split(".").pop();

  if (type.includes("pdf") || extension === "pdf") {
    return FileText;
  } else if (
    type.includes("image") ||
    ["jpg", "jpeg", "png", "gif", "bmp", "webp"].includes(extension || "")
  ) {
    return Image;
  } else if (
    type.includes("spreadsheet") ||
    type.includes("excel") ||
    ["xls", "xlsx", "csv"].includes(extension || "")
  ) {
    return FileSpreadsheet;
  } else if (
    type.includes("video") ||
    ["mp4", "avi", "mov", "wmv"].includes(extension || "")
  ) {
    return FileVideo;
  } else if (
    type.includes("zip") ||
    type.includes("rar") ||
    ["zip", "rar", "7z", "tar", "gz"].includes(extension || "")
  ) {
    return Archive;
  } else {
    return File;
  }
};

// Helper function to format file size
const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

export default function AddAttachmentModal({
  show,
  onClose,
  moduleId,
  refetchCourse,
  editLesson,
}: AddAttachmentModalProps) {
  const [attachmentFiles, setAttachmentFiles] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStage, setUploadStage] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isPreview, setIsPreview] = useState(false);
  const [isCreatingZip, setIsCreatingZip] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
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

  // Function to handle attachment file selection (no validation)
  const handleAttachmentFileSelection = (files: FileList) => {
    const newFiles = Array.from(files);
    setAttachmentFiles((prev) => [...prev, ...newFiles]);
    setUploadError(null);
    toast.success(`تم اختيار ${newFiles.length} ملف`);
  };

  const handleAttachmentDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleAttachmentFileSelection(files);
    }
  };

  const handleAttachmentDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleAttachmentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleAttachmentFileSelection(files);
    }
  };

  // Function to create ZIP file from multiple files
  const createZipFile = async (files: File[]): Promise<Blob> => {
    setIsCreatingZip(true);
    setUploadStage("creating-zip");

    try {
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();

      for (const file of files) {
        const content = await file.arrayBuffer(); // safer
        zip.file(file.name, content);
      }

      const zipBlob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 6 },
      });

      const fileName = `attachments-${Date.now()}.zip`;
      (zipBlob as any).name = fileName; // preserve a name if needed

      setIsCreatingZip(false);
      return zipBlob;
    } catch (error: any) {
      setIsCreatingZip(false);
      throw new Error(`Failed to create ZIP file: ${error.message}`);
    }
  };

  const uploadAttachmentDirectly = async (
    zipFile: Blob,
    data: any
  ): Promise<any> => {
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

    // Upload the ZIP file to S3 and get S3 key
    const s3Key = await uploader.uploadAttachment(zipFile);

    // Calculate total size of all files
    const totalSize = attachmentFiles.reduce((sum, file) => sum + file.size, 0);

    // Now create the lesson with the S3 key
    const payload = {
      title: data.title,
      description: data.description,
      type: "ATTACHMENT",
      order: +data.order,
      isPreview: isPreview,
      notes: data.notes,
      duration: 0,
      attachment: {
        attachmentUrl: s3Key,
        attachmentSize: zipFile.size,
      },
    };
    console.log(payload);
    const lessonResponse = await fetch(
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

  const onSubmit = async (data: any) => {
    try {
      setIsLoading(true);
      setIsUploading(true);
      setUploadError(null);
      setUploadProgress(0);
      setUploadStage("");

      if (attachmentFiles.length === 0) {
        throw new Error("يرجى اختيار ملف واحد على الأقل");
      }

      // Create ZIP file from all selected files
      const zipFile = await createZipFile(attachmentFiles);

      // Upload the ZIP file
      await uploadAttachmentDirectly(zipFile, data);

      toast.success("تم إضافة المرفقات بنجاح");
      reset();
      setAttachmentFiles([]);
      setUploadProgress(0);
      setUploadStage("");
      setIsPreview(false);
      onClose();
      refetchCourse();
    } catch (error: any) {
      const errorMessage = error.message || "حدث خطأ أثناء رفع المرفقات";
      setUploadError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
      setIsUploading(false);
    }
  };

  const getStageText = (stage: string) => {
    switch (stage) {
      case "creating-zip":
        return "جاري إنشاء ملف ZIP...";
      case "generating-url":
        return "جاري إنشاء رابط الرفع...";
      case "uploading-to-s3":
        return "جاري رفع المرفقات...";
      case "completed":
        return "تم الرفع بنجاح!";
      default:
        return "جاري الرفع...";
    }
  };

  if (!show) return null;

  // Calculate total size of all files
  const totalSize = attachmentFiles.reduce((sum, file) => sum + file.size, 0);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div
        className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">إضافة مرفق جديد</h3>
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
        {attachmentFiles.length > 0 && totalSize > 50 * 1024 * 1024 && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-blue-600 ml-2" />
              <div className="text-sm text-blue-800">
                <p className="font-medium">ملفات كبيرة</p>
                <p>
                  سيتم ضغط الملفات في ملف ZIP ورفعها مباشرة إلى التخزين السحابي.
                  الحجم الإجمالي: {formatFileSize(totalSize)}
                </p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label
                htmlFor="attachment-title"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                عنوان المرفق *
              </Label>
              <Input
                {...register("title", { required: "عنوان المرفق مطلوب" })}
                id="attachment-title"
                placeholder="أدخل عنوان المرفق"
                disabled={isUploading}
              />
              {errors.title && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.title.message as string}
                </p>
              )}
            </div>
            <div>
              <Label
                htmlFor="attachment-description"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                وصف المرفق
              </Label>
              <Textarea
                {...register("description")}
                id="attachment-description"
                placeholder="أدخل وصف مفصل للمرفق"
                rows={3}
                disabled={isUploading}
              />
            </div>
            <div>
              <Label
                htmlFor="attachment-number"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                الترتيب
              </Label>
              <Input
                {...register("order", {
                  pattern: {
                    value: /^[0-9]+$/,
                    message: "يجب إدخال أرقام إنجليزية فقط",
                  },
                  required: "يجب إدخال أرقام إنجليزية فقط",
                })}
                id="attachment-number"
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
                htmlFor="attachment-notes"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                ملاحظات إضافية
              </Label>
              <Textarea
                {...register("notes")}
                id="attachment-notes"
                placeholder="ملاحظات إضافية للمرفق (اختياري)"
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
                      مرفق مجاني (معاينة)
                    </Label>
                  </div>
                  <p className="text-yellow-700 text-sm">
                    السماح للطلاب بتحميل هذا المرفق مجاناً قبل شراء الكورس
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
          </div>

          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              رفع المرفقات * (متعدد)
            </Label>
            <div
              className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-300 ${
                attachmentFiles.length > 0
                  ? "border-green-300 bg-green-50"
                  : "border-gray-300 hover:border-pink-500"
              }`}
              onDrop={handleAttachmentDrop}
              onDragOver={handleAttachmentDragOver}
            >
              {attachmentFiles.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                      <Archive className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p className="font-medium">
                      عدد الملفات: {attachmentFiles.length}
                    </p>
                    <p>الحجم الإجمالي: {formatFileSize(totalSize)}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      سيتم ضغط الملفات في ملف ZIP
                    </p>
                  </div>

                  {/* File list */}
                  <div className="max-h-32 overflow-y-auto space-y-2">
                    {attachmentFiles.map((file, index) => {
                      const FileIcon = getFileIcon(file);
                      return (
                        <div
                          key={index}
                          className="flex items-center justify-between bg-white p-2 rounded border"
                        >
                          <div className="flex items-center space-x-2 space-x-reverse">
                            <FileIcon className="w-4 h-4 text-gray-500" />
                            <span className="text-xs text-gray-700 truncate max-w-48">
                              {file.name}
                            </span>
                            <span className="text-xs text-gray-500">
                              ({formatFileSize(file.size)})
                            </span>
                          </div>
                          <Button
                            type="button"
                            onClick={() => {
                              setAttachmentFiles((prev) =>
                                prev.filter((_, i) => i !== index)
                              );
                            }}
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700 p-1 h-6 w-6"
                            disabled={isUploading}
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-center space-x-2 space-x-reverse">
                    <Button
                      type="button"
                      onClick={() => {
                        setAttachmentFiles([]);
                        setUploadError(null);
                      }}
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                      disabled={isUploading}
                    >
                      <Trash2 className="w-4 h-4 ml-1" />
                      إزالة الكل
                    </Button>
                    <Button
                      type="button"
                      onClick={() =>
                        document.getElementById("attachment-upload")?.click()
                      }
                      variant="outline"
                      size="sm"
                      disabled={isUploading}
                    >
                      <Upload className="w-4 h-4 ml-1" />
                      إضافة ملفات
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] rounded-full flex items-center justify-center mx-auto">
                    <File className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900 mb-2">
                      اسحب وأفلت الملفات هنا
                    </p>
                    <p className="text-gray-600 mb-2">
                      أو انقر لاختيار ملفات من جهازك
                    </p>
                    <p className="text-xs text-gray-400 mb-4">
                      يمكن اختيار ملفات متعددة - سيتم ضغطها في ملف ZIP
                    </p>
                    <Button
                      type="button"
                      onClick={() =>
                        document.getElementById("attachment-upload")?.click()
                      }
                      variant="outline"
                      className="bg-white hover:bg-gray-50"
                      disabled={isUploading}
                    >
                      <Upload className="w-4 h-4 ml-2" />
                      اختيار ملفات
                    </Button>
                  </div>
                </div>
              )}
              <input
                id="attachment-upload"
                type="file"
                multiple
                onChange={handleAttachmentUpload}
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
                    uploadStage === "creating-zip"
                      ? "bg-[#c44c6b]"
                      : "bg-gray-300"
                  }`}
                ></div>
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
              disabled={
                attachmentFiles.length === 0 || isLoading || isUploading
              }
              className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] disabled:opacity-50"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-4 h-4 ml-2 animate-spin" />
                  {uploadStage === "creating-zip"
                    ? "جاري إنشاء ZIP..."
                    : uploadStage === "completed"
                    ? "جاري إنشاء الدرس..."
                    : "جاري الرفع..."}
                </>
              ) : (
                "إضافة المرفقات"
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
