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
import { formatHours } from "../helpers/formatHours";
import { getCourseIntroVideoUrl } from "@/server-actions/course";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";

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
    const courseUrl = `${window.location.origin}/course/${course.id}`;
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
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-500 mb-4">
        <span>الدورات</span>
        <span>•</span>
        <div className="flex flex-wrap mx-2">
          {course.categories.map((item) => (
            <Badge
              key={item.id}
              variant="outline"
              className="border-[#c44c6b]/30 text-[#c44c6b] bg-[#c44c6b]/10 hover:bg-[#c44c6b]/20 transition-colors mr-2"
            >
              {item.name}
            </Badge>
          ))}
        </div>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Badge className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white px-3 py-1 shadow-sm">
          {course.level}
        </Badge>
      </div>

      {/* Title and Share Button */}
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-gray-900">
          {course.title}
        </h1>
        <Button
          variant="outline"
          className="border-gray-300 bg-white hover:bg-gray-50 transition-all duration-300"
          onClick={handleShare}
        >
          <Share2 className="w-4 h-4 ml-2" />
          مشاركة
        </Button>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-xs sm:text-sm mb-4 sm:mb-6">
        <div className="flex items-center space-x-1 space-x-reverse bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 px-2 sm:px-3 py-1 sm:py-2 rounded-full border border-[#c44c6b]/20">
          <Star className="w-3 h-3 sm:w-4 sm:h-4 text-[#c44c6b] fill-current" />
          <span className="font-bold text-[#c44c6b]">
            {course.rating.toFixed(2)}
          </span>
          <span className="text-[#ad445f]">({course.ratingCount} تقييم)</span>
        </div>
        <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
          <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>{formatHours(course.duration)}</span>
        </div>
        <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
          <BookOpen className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>{course.totalLessons || 0} درس</span>
        </div>
        <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
          <Globe className="w-3 h-3 sm:w-4 sm:h-4" />
          <span>{course.language}</span>
        </div>
      </div>

      {/* Intro Video */}
      {course.introVideo && (
        <div className="mb-6">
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

      {/* Instructor */}
      <div className="flex items-center space-x-3 space-x-reverse bg-white p-3 sm:p-4 rounded-xl border border-gray-200 shadow-sm">
        <Avatar className="w-10 h-10 sm:w-12 sm:h-12">
          <AvatarImage src={course.teacher?.profileImage} />
          <AvatarFallback className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white">
            {course.teacher?.firstName?.charAt(0) || "د"}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold text-gray-900 text-sm sm:text-base">
            {course.teacher?.firstName} {course.teacher?.lastName}
          </p>
        </div>
      </div>
    </div>
  );
}
