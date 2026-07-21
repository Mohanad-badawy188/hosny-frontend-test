"use client";

import {
  Star,
  Users,
  Clock,
  BookOpen,
  Globe,
  Play,
  Loader2,
  Share2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Award, TrendingUp } from "lucide-react";
import { Course } from "@/types/course";
import { coursePublicPath } from "@/lib/course-url";
import { formatHours } from "../helpers/formatHours";
import { getCourseIntroVideoUrl } from "@/server-actions/course";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Image from "next/image";

interface CourseOverviewProps {
  course: Course;
}

export default function CourseOverview({ course }: CourseOverviewProps) {
  const [introVideoUrl, setIntroVideoUrl] = useState<string | null>(null);
  const [isLoadingVideo, setIsLoadingVideo] = useState(false);
  const [videoError, setVideoError] = useState<string | null>(null);

  // Fetch intro video URL if course has introVideo
  useEffect(() => {
    const fetchIntroVideo = async () => {
      if (course.introVideo) {
        try {
          setIsLoadingVideo(true);
          setVideoError(null);
          const { videoUrl } = await getCourseIntroVideoUrl(course.id);
          setIntroVideoUrl(videoUrl);
        } catch (error) {
          console.error("Error fetching intro video:", error);
          setVideoError("فشل في تحميل فيديو التعريف");
        } finally {
          setIsLoadingVideo(false);
        }
      }
    };

    fetchIntroVideo();
  }, [course.id, course.introVideo]);

  const handleShare = async () => {
    const courseUrl = `${window.location.origin}${coursePublicPath(course)}`;
    const shareText = `تحقق من هذه الدورة الرائعة: ${course.title}`;
    
    const shareData = {
      title: course.title,
      text: shareText,
      url: courseUrl,
    };

    try {
      // Check if Web Share API is supported
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
        toast.success("تم مشاركة الدورة بنجاح!");
      } else {
        // Fallback: Copy to clipboard
        await navigator.clipboard.writeText(`${shareText}\n${courseUrl}`);
        toast.success("تم نسخ رابط الدورة إلى الحافظة!");
      }
    } catch (error) {
      console.error("Error sharing:", error);
      // Final fallback: Copy to clipboard without async/await
      try {
        const textArea = document.createElement("textarea");
        textArea.value = `${shareText}\n${courseUrl}`;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        toast.success("تم نسخ رابط الدورة إلى الحافظة!");
      } catch (fallbackError) {
        console.error("Fallback copy failed:", fallbackError);
        toast.error("حدث خطأ في مشاركة الدورة");
      }
    }
  };

  return (
    <div>
      {/* Intro Video */}
      {course.introVideo && (
        <div className="mb-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden dark:bg-card dark:border-border">
            <div className="p-4 border-b border-gray-100 dark:border-border">
              <div className="flex items-center space-x-2 space-x-reverse">
                <Play className="w-5 h-5 text-gray-700 dark:text-zinc-300" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-zinc-100">
                  فيديو التعريف بالدورة
                </h3>
              </div>
            </div>
            <div className="p-4">
              {isLoadingVideo ? (
                <div className="flex items-center justify-center h-48 bg-gray-50 rounded-lg dark:bg-muted">
                  <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin text-gray-700 mx-auto mb-2 dark:text-zinc-300" />
                    <p className="text-gray-600 text-sm dark:text-zinc-400">
                      جاري تحميل الفيديو...
                    </p>
                  </div>
                </div>
              ) : videoError ? (
                <div className="flex items-center justify-center h-48 bg-red-50 rounded-lg dark:bg-red-950/30">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2 dark:bg-red-900/40">
                      <Play className="w-6 h-6 text-red-600 dark:text-red-400" />
                    </div>
                    <p className="text-red-600 text-sm dark:text-red-400">{videoError}</p>
                  </div>
                </div>
              ) : introVideoUrl ? (
                <div className="relative">
                  <video
                    src={introVideoUrl}
                    controls
                    className="w-full h-auto max-h-96 rounded-lg"
                    poster={course.thumbnail}
                  >
                    متصفحك لا يدعم تشغيل الفيديو
                  </video>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
