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
  const getFileIcon = (type?: string) => {
    if (!type) return <File className="w-8 h-8" />;

    const lowerType = type.toLowerCase();
    if (lowerType.includes("image")) return <Image className="w-8 h-8" />;
    if (lowerType.includes("video")) return <FileVideo className="w-8 h-8" />;
    if (lowerType.includes("audio")) return <FileAudio className="w-8 h-8" />;
    if (lowerType.includes("pdf") || lowerType.includes("document"))
      return <FileText className="w-8 h-8" />;
    return <File className="w-8 h-8" />;
  };

  const getFileTypeName = (type?: string) => {
    if (!type) return "ملف";

    const lowerType = type.toLowerCase();
    if (lowerType.includes("image")) return "صورة";
    if (lowerType.includes("video")) return "فيديو";
    if (lowerType.includes("audio")) return "صوت";
    if (lowerType.includes("pdf")) return "PDF";
    if (lowerType.includes("document")) return "مستند";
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
    const url = attachmentUrl || lesson.attachmentUrl;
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
  console.log(lesson);

  return (
    <div className="w-full max-w-md mx-auto p-6 space-y-6" dir="rtl">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-balance">ملف مرفق</h2>
        <p className="text-muted-foreground text-pretty">
          تحميل الملف المرفق مع الدرس
        </p>
      </div>

      <Card className="group hover:shadow-lg transition-all duration-200 border-2">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto p-4 rounded-full bg-blue-50 border-2 border-blue-200 w-fit">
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

        <CardContent className="space-y-4">
          <CardDescription className="text-center text-pretty">
            {lesson.description}
          </CardDescription>

          <Button
            onClick={handleDownload}
            className="w-full h-12 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold "
            size="lg"
          >
            <Download className="h-5 w-5 ml-3" />
            تحميل الملف
          </Button>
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
