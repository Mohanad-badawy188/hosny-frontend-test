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
import EnhancedVideoPlayer from "./EnhancedVideoPlayer";
import { Lesson } from "@/types/course";
import { getVideoUrl } from "@/server-actions/course";
import { formatLessonDuration } from "@/components/helpers/formatHours";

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
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVideoUrl = async () => {
      if (show && lesson && lesson.type === "VIDEO") {
        try {
          setIsLoading(true);
          setError(null);

          // Check if lesson has videoLesson data directly
          if (lesson.videoLesson?.videoUrl) {
            setVideoUrl(lesson.videoLesson.videoUrl);
          } else {
            // Fallback to API call
            const { videoUrl } = await getVideoUrl(lesson.id);
            setVideoUrl(videoUrl);
          }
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
        className="max-w-4xl w-full h-[90vh] p-0"
        dir="rtl"
      >
        <DialogHeader className="p-6 pb-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 space-x-reverse">
              <div className="w-10 h-10 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white rounded-full flex items-center justify-center">
                <Play className="w-5 h-5" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold text-gray-900 text-right">
                  معاينة الدرس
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

        <div className="flex-1 p-6 pt-0">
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
              <EnhancedVideoPlayer videoUrl={videoUrl} isLoading={isLoading} />
            ) : (
              <div className="aspect-video flex items-center justify-center">
                <p className="text-white text-sm">لا يوجد فيديو متاح</p>
              </div>
            )}
          </div>

          {/* Lesson Info */}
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

            {/* Lesson Stats */}
            <div className="flex items-center space-x-4 space-x-reverse text-sm text-gray-600">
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
          <div className="mt-4 bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center">
                <Eye className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-emerald-800 text-sm">
                  معاينة مجانية
                </h4>
                <p className="text-emerald-700 text-xs">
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
