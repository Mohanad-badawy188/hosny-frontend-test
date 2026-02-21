"use client";

import {
  Download,
  File,
  FileText,
  Image,
  FileVideo,
  FileAudio,
} from "lucide-react";
import { Lesson } from "@/types/course";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface AttachmentViewerProps {
  lesson: Lesson;
  attachmentUrl?: string | null;
}

export default function AttachmentViewer({
  lesson,
  attachmentUrl,
}: AttachmentViewerProps) {
  const url = attachmentUrl || lesson.attachmentUrl || lesson.attachmentLesson?.attachmentUrl;

  const iconClass = "w-8 h-8 text-yellow-600";
  const getFileIcon = (type?: string) => {
    if (!type) return <File className={iconClass} />;
    const lowerType = type.toLowerCase();
    if (lowerType.includes("image")) return <Image className={iconClass} />;
    if (lowerType.includes("video")) return <FileVideo className={iconClass} />;
    if (lowerType.includes("audio")) return <FileAudio className={iconClass} />;
    if (lowerType.includes("pdf") || lowerType.includes("document"))
      return <FileText className={iconClass} />;
    if (lowerType.includes("zip")) return <File className={iconClass} />;
    return <File className={iconClass} />;
  };

  const getFileTypeName = (type?: string) => {
    if (!type) return "ملف";
    const lowerType = type.toLowerCase();
    if (lowerType.includes("image")) return "صورة";
    if (lowerType.includes("video")) return "فيديو";
    if (lowerType.includes("audio")) return "صوت";
    if (lowerType.includes("pdf")) return "PDF";
    if (lowerType.includes("document")) return "مستند";
    if (lowerType.includes("zip")) return "ملف مضغوط";
    return "ملف";
  };

  const formatFileSize = (size?: number) => {
    if (!size) return "";
    const units = ["بايت", "كيلوبايت", "ميجابايت", "جيجابايت"];
    let unitIndex = 0;
    let fileSize = size;
    while (fileSize >= 1024 && unitIndex < units.length - 1) {
      fileSize /= 1024;
      unitIndex++;
    }
    return `${fileSize.toFixed(1)} ${units[unitIndex]}`;
  };

  const handleDownload = () => {
    if (url) {
      // Create a temporary link to download the file
      const link = document.createElement("a");
      link.href = url;
      link.download = lesson.title || "attachment";
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const isZip =
    (lesson.attachmentType?.toLowerCase().includes("zip") ?? false) ||
    (typeof url === "string" && url.toLowerCase().endsWith(".zip"));
  const canPreviewInIframe = url && !isZip;

  return (
    <div className="w-full max-w-md mx-auto p-6 space-y-6" dir="rtl">
      <Card className="group hover:shadow-lg transition-all duration-200 border-2">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto w-fit">
            {getFileIcon(lesson.attachmentType)}
          </div>
          <CardTitle className="text-lg font-semibold text-balance mt-3">
            {lesson.title}
          </CardTitle>
          <div className="flex items-center justify-center gap-3 mt-2">
            <Badge variant="secondary" className="text-sm font-medium">
              {getFileTypeName(lesson.attachmentType)}
            </Badge>
            {lesson.attachmentLesson?.attachmentSize && (
              <span className="text-sm text-muted-foreground font-medium">
                {formatFileSize(lesson.attachmentLesson.attachmentSize)}
              </span>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          {/* Embedded preview only for viewable types (PDF, etc.). ZIP is not viewable in iframe. */}
          {canPreviewInIframe && (
            <div className="w-full rounded-lg border bg-muted/30 overflow-hidden">
              <iframe
                src={`https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(url)}`}
                title={lesson.title || "معاينة الملف"}
                className="w-full aspect-[3/4] min-h-[320px] border-0"
              />
            </div>
          )}

          {lesson.description && (
            <CardDescription className="text-center text-pretty block">
              {lesson.description}
            </CardDescription>
          )}

          {/* Download button */}
          <div className="flex justify-center">
            <Button
              onClick={handleDownload}
              size="sm"
              className="shrink-0 gap-1.5 text-white"
              style={{ backgroundColor: '#873b6f' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#7a3563';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#873b6f';
              }}
            >
              <Download className="h-3.5 w-3.5" />
              تحميل الملف
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      {lesson.notes && (
        <Card className="border border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center">
              <FileText className="w-4 h-4 ml-2 text-gray-600" />
              ملاحظات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-700 leading-relaxed">
              {lesson.notes}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
