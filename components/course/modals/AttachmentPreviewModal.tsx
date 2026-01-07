"use client";

import { useState, useEffect } from "react";
import {
  X,
  Clock,
  Eye,
  Download,
  FileText,
  Image,
  File,
  FileVideo,
  FileAudio,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Lesson } from "@/types/course";
import { getAttachmentUrl } from "@/server-actions/course";

interface AttachmentPreviewModalProps {
  show: boolean;
  onClose: () => void;
  lesson: Lesson | null;
}

export default function AttachmentPreviewModal({
  show,
  onClose,
  lesson,
}: AttachmentPreviewModalProps) {
  const [attachmentUrl, setAttachmentUrl] = useState<string | null>(null);
  const [attachmentType, setAttachmentType] = useState<string | null>(null);
  const [attachmentSize, setAttachmentSize] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAttachment = async () => {
      if (show && lesson && lesson.type === "ATTACHMENT") {
        try {
          setIsLoading(true);
          setError(null);

          // Check if lesson has attachment data directly

          // Fallback to API call
          const { attachmentUrl, attachmentType, attachmentSize } =
            await getAttachmentUrl(lesson.id);
          setAttachmentUrl(attachmentUrl);
          setAttachmentType(attachmentType || null);
          setAttachmentSize(attachmentSize || null);
        } catch (err) {
          console.error("Error fetching attachment:", err);
          setError("حدث خطأ في تحميل المرفق");
        } finally {
          setIsLoading(false);
        }
      } else {
        setAttachmentUrl(null);
        setAttachmentType(null);
        setAttachmentSize(null);
        setError(null);
      }
    };

    fetchAttachment();
  }, [show, lesson]);

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = Math.floor(minutes % 60);
    if (hours > 0) {
      return `${hours}س ${mins}د`;
    }
    return `${mins}د`;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 بايت";
    const k = 1024;
    const sizes = ["بايت", "كيلوبايت", "ميجابايت", "جيجابايت"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getFileIcon = (type: string | null) => {
    if (!type) return <File className="w-8 h-8" />;

    if (type.startsWith("image/")) {
      return <Image className="w-8 h-8 text-blue-500" />;
    } else if (type.startsWith("video/")) {
      return <FileVideo className="w-8 h-8 text-red-500" />;
    } else if (type.startsWith("audio/")) {
      return <FileAudio className="w-8 h-8 text-green-500" />;
    } else if (type.includes("pdf") || type.includes("document")) {
      return <FileText className="w-8 h-8 text-red-500" />;
    } else {
      return <File className="w-8 h-8 text-gray-500" />;
    }
  };

  const getFileTypeText = (type: string | null) => {
    if (!type) return "ملف";

    if (type.startsWith("image/")) {
      return "صورة";
    } else if (type.startsWith("video/")) {
      return "فيديو";
    } else if (type.startsWith("audio/")) {
      return "صوت";
    } else if (type.includes("pdf")) {
      return "PDF";
    } else if (type.includes("document")) {
      return "مستند";
    } else {
      return type.split("/")[1]?.toUpperCase() || "ملف";
    }
  };

  const handleDownload = () => {
    if (attachmentUrl) {
      const link = document.createElement("a");
      link.href = attachmentUrl;
      link.download = lesson?.title || "attachment";
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const canPreview =
    attachmentType &&
    (attachmentType.startsWith("image/") ||
      attachmentType.includes("pdf") ||
      attachmentType.startsWith("text/"));

  if (!lesson) return null;

  return (
    <Dialog open={show} onOpenChange={onClose}>
      <DialogContent
        closeButton={false}
        className="max-w-4xl w-full h-[80vh] p-0"
        dir="rtl"
      >
        <DialogHeader className="p-6 pb-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 space-x-reverse">
              <div className="w-10 h-10 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white rounded-full flex items-center justify-center">
                {getFileIcon(attachmentType)}
              </div>
              <div>
                <DialogTitle className="text-xl font-bold text-gray-900 text-right">
                  معاينة المرفق
                </DialogTitle>
                <p className="text-sm text-gray-600 text-right">
                  {lesson.title}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="p-2 hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </DialogHeader>

        <div className="flex-1 p-6 pt-0 overflow-y-auto">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#c44c6b] mx-auto mb-4"></div>
                <p className="text-gray-600 text-sm">جاري تحميل المرفق...</p>
              </div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <X className="w-8 h-8 text-red-500" />
                </div>
                <p className="text-gray-600 text-sm mb-2">{error}</p>
                <Button
                  size="sm"
                  onClick={() => {
                    setError(null);
                    setIsLoading(true);
                    // Retry fetching
                    if (lesson) {
                      getAttachmentUrl(lesson.id)
                        .then(
                          ({
                            attachmentUrl,
                            attachmentType,
                            attachmentSize,
                          }) => {
                            setAttachmentUrl(attachmentUrl);
                            setAttachmentType(attachmentType || null);
                            setAttachmentSize(attachmentSize || null);
                            setError(null);
                          }
                        )
                        .catch(() => setError("حدث خطأ في تحميل المرفق"))
                        .finally(() => setIsLoading(false));
                    }
                  }}
                  className="text-white"
                  style={{ backgroundColor: '#873b6f' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#7a3563';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#873b6f';
                  }}
                >
                  إعادة المحاولة
                </Button>
              </div>
            </div>
          ) : attachmentUrl ? (
            <div className="space-y-6">
              {/* Attachment Info */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg mb-2 text-right">
                      {lesson.title}
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed mb-3 text-right">
                      {lesson.description}
                    </p>
                    {lesson.notes && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                        <p className="text-blue-800 text-sm leading-relaxed text-right">
                          <strong>ملاحظات:</strong> {lesson.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Attachment Stats */}
                <div className="flex items-center space-x-4 space-x-reverse text-sm text-gray-600">
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <Clock className="w-4 h-4" />
                    <span>{formatDuration(lesson.duration)}</span>
                  </div>
                  <div className="flex items-center space-x-1 space-x-reverse">
                    {getFileIcon(attachmentType)}
                    <span>{getFileTypeText(attachmentType)}</span>
                  </div>
                  {attachmentSize && (
                    <div className="flex items-center space-x-1 space-x-reverse">
                      <span>{formatFileSize(attachmentSize)}</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <Eye className="w-4 h-4" />
                    <span>معاينة مجانية</span>
                  </div>
                </div>
              </div>

              {/* File Preview */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900 text-right">
                    معاينة الملف
                  </h4>
                  <Button
                    onClick={handleDownload}
                    size="sm"
                    className="flex items-center space-x-1 space-x-reverse"
                  >
                    <Download className="w-4 h-4" />
                    <span>تحميل</span>
                  </Button>
                </div>

                {canPreview ? (
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    {attachmentType?.startsWith("image/") ? (
                      <img
                        src={attachmentUrl}
                        alt={lesson.title}
                        className="w-full h-auto max-h-96 object-contain"
                      />
                    ) : attachmentType?.includes("pdf") ? (
                      <iframe
                        src={attachmentUrl}
                        className="w-full h-96 border-0"
                        title={lesson.title}
                      />
                    ) : attachmentType?.startsWith("text/") ? (
                      <div className="p-4 bg-gray-50">
                        <p className="text-sm text-gray-600 text-center">
                          يمكنك تحميل الملف لمعاينة المحتوى
                        </p>
                      </div>
                    ) : (
                      <div className="p-8 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          {getFileIcon(attachmentType)}
                        </div>
                        <p className="text-gray-600 text-sm mb-2">
                          {getFileTypeText(attachmentType)}
                        </p>
                        <p className="text-gray-500 text-xs">
                          اضغط على تحميل لفتح الملف
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-8 text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      {getFileIcon(attachmentType)}
                    </div>
                    <p className="text-gray-600 text-sm mb-2">
                      {getFileTypeText(attachmentType)}
                    </p>
                    <p className="text-gray-500 text-xs mb-4">
                      لا يمكن معاينة هذا النوع من الملفات
                    </p>
                    <Button
                      onClick={handleDownload}
                      size="sm"
                      className="flex items-center space-x-1 space-x-reverse mx-auto"
                    >
                      <Download className="w-4 h-4" />
                      <span>تحميل الملف</span>
                    </Button>
                  </div>
                )}
              </div>

              {/* File Details */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3 text-right">
                  تفاصيل الملف
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <File className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-700">
                      النوع: {getFileTypeText(attachmentType)}
                    </span>
                  </div>
                  {attachmentSize && (
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <span className="text-sm text-gray-700">
                        الحجم: {formatFileSize(attachmentSize)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-700">
                      مدة الدرس: {formatDuration(lesson.duration)}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Eye className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-700">معاينة مجانية</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64">
              <p className="text-gray-500 text-sm">لا يوجد مرفق متاح</p>
            </div>
          )}

          {/* Preview Notice */}
          <div className="mt-6 bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center">
                <Eye className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-emerald-800 text-sm">
                  معاينة مجانية
                </h4>
                <p className="text-emerald-700 text-xs">
                  هذا مرفق معاينة مجاني. سجل في الدورة للوصول إلى جميع المرفقات
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
