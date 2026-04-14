"use client";

import { useState, useEffect } from "react";
import { X, Play, Clock, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import VideoPlayer from "@/components/teacher/videos/VideoPlayer";
import { Lesson } from "@/types/course";
import { getVideoUrl } from "@/server-actions/course";
import { formatLessonDuration } from "@/components/helpers/formatHours";
import { useHomePageTheme } from "@/contexts/HomePageThemeContext";

interface VideoPreviewModalProps {
  show: boolean;
  onClose: () => void;
  lesson: Lesson | null;
}

export default function VideoPreviewModal({
  show,
  onClose,
  lesson,
}: VideoPreviewModalProps) {
  const theme = useHomePageTheme();
  const isDark = Boolean(theme?.isDark);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVideoUrl = async () => {
      if (show && lesson && lesson.type === "VIDEO") {
        try {
          setIsLoading(true);
          setError(null);

          // Always fetch playable URL from API (same behavior as student lesson flow)
          const { videoUrl } = await getVideoUrl(lesson.id);
          setVideoUrl(videoUrl);
        } catch (err) {
          console.error("Error fetching video URL:", err);
          setError("حدث خطأ في تحميل الفيديو");
        } finally {
          setIsLoading(false);
        }
      } else {
        setVideoUrl(null);
        setError(null);
      }
    };

    fetchVideoUrl();
  }, [show, lesson]);

  if (!lesson) return null;

  return (
    <Dialog open={show} onOpenChange={onClose}>
      <DialogContent
        closeButton={false}
        className={`max-w-4xl w-full h-[90vh] p-0 flex flex-col overflow-hidden ${
          isDark ? "bg-zinc-900 border-zinc-700 text-zinc-100" : "bg-white"
        }`}
        dir="rtl"
      >
        <DialogHeader className={`p-6 pb-0 ${isDark ? "bg-zinc-900" : "bg-white"}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 space-x-reverse">
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <Play className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold text-gray-900 text-right dark:text-zinc-100">
                  معاينة الدرس
                </DialogTitle>
                <p className="text-sm text-gray-600 text-right dark:text-zinc-400">
                  {lesson.title}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </DialogHeader>

        <div className={`flex-1 overflow-y-auto p-6 pt-0 ${isDark ? "bg-zinc-900" : "bg-white"}`}>
          {/* Video Player */}
          <div className="w-full bg-black rounded-lg overflow-hidden mb-4">
            {isLoading ? (
              <div className="aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
                  <p className="text-white text-sm">جاري تحميل الفيديو...</p>
                </div>
              </div>
            ) : error ? (
              <div className="aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <X className="w-8 h-8 text-red-500" />
                  </div>
                  <p className="text-white text-sm mb-2">{error}</p>
                  <Button
                    size="sm"
                    onClick={() => {
                      setError(null);
                      setIsLoading(true);
                      // Retry fetching
                      if (lesson) {
                        getVideoUrl(lesson.id)
                          .then(({ videoUrl }) => {
                            setVideoUrl(videoUrl);
                            setError(null);
                          })
                          .catch(() => setError("حدث خطأ في تحميل الفيديو"))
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
            ) : videoUrl ? (
              <VideoPlayer videoUrl={videoUrl} isLoading={isLoading} />
            ) : (
              <div className="aspect-video flex items-center justify-center">
                <p className="text-white text-sm">لا يوجد فيديو متاح</p>
              </div>
            )}
          </div>

          {/* Lesson Info */}
          <div
            className={`rounded-lg p-4 ${
              isDark ? "bg-zinc-800 border border-zinc-700" : "bg-gray-50"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3
                  className={`font-semibold text-lg mb-2 text-right ${
                    isDark ? "text-zinc-100" : "text-gray-900"
                  }`}
                >
                  {lesson.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed mb-3 text-right ${
                    isDark ? "text-zinc-300" : "text-gray-700"
                  }`}
                >
                  {lesson.description}
                </p>
                {lesson.notes && (
                  <div
                    className={`rounded-lg p-3 mb-3 border ${
                      isDark
                        ? "bg-blue-950/40 border-blue-800"
                        : "bg-blue-50 border-blue-200"
                    }`}
                  >
                    <p
                      className={`text-sm leading-relaxed text-right ${
                        isDark ? "text-blue-200" : "text-blue-800"
                      }`}
                    >
                      <strong>ملاحظات:</strong> {lesson.notes}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Lesson Stats */}
            <div
              className={`flex items-center space-x-4 space-x-reverse text-sm ${
                isDark ? "text-zinc-400" : "text-gray-600"
              }`}
            >
              <div className="flex items-center space-x-1 space-x-reverse">
                <Clock className="w-4 h-4" />
                <span>{formatLessonDuration(lesson.duration)}</span>
              </div>
              <div className="flex items-center space-x-1 space-x-reverse">
                <Eye className="w-4 h-4" />
                <span>معاينة مجانية</span>
              </div>
            </div>
          </div>

          {/* Preview Notice */}
          <div
            className={`mt-4 border rounded-lg p-4 ${
              isDark
                ? "bg-zinc-800 border-zinc-700"
                : "bg-gradient-to-r from-emerald-50 to-blue-50 border-emerald-200"
            }`}
          >
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center">
                <Eye className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-emerald-800 text-sm dark:text-emerald-200">
                  معاينة مجانية
                </h4>
                <p className="text-emerald-700 text-xs dark:text-emerald-300">
                  هذا درس معاينة مجاني. سجل في الدورة للوصول إلى جميع الدروس
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
