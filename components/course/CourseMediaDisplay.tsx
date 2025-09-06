"use client";

import { useState, useEffect } from "react";
import { Play, Image as ImageIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCourseIntroVideoUrl } from "@/server-actions/course";

interface CourseMediaDisplayProps {
  thumbnail?: string;
  introVideo?: string; // S3 key for intro video
  videoDuration?: number;
  className?: string;
  courseId?: string; // Optional course ID for fetching video URL
}

export default function CourseMediaDisplay({
  thumbnail,
  introVideo,
  videoDuration,
  className = "",
  courseId,
}: CourseMediaDisplayProps) {
  const [showVideo, setShowVideo] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isLoadingVideo, setIsLoadingVideo] = useState(false);
  const [videoError, setVideoError] = useState<string | null>(null);

  // Debug logging for props
  console.log("CourseMediaDisplay props:", {
    thumbnail,
    introVideo,
    videoDuration,
    courseId,
    className,
  });

  // Fetch video URL if we have introVideo S3 key and courseId
  useEffect(() => {
    console.log("CourseMediaDisplay useEffect triggered");
    console.log("introVideo:", introVideo);
    console.log("courseId:", courseId);
    console.log("videoUrl:", videoUrl);

    const fetchVideoUrl = async () => {
      if (introVideo && courseId) {
        console.log("Starting to fetch video URL...");
        try {
          setIsLoadingVideo(true);
          setVideoError(null);
          console.log(
            "Calling getCourseIntroVideoUrl with courseId:",
            courseId
          );
          const { videoUrl: fetchedUrl } = await getCourseIntroVideoUrl(
            courseId
          );
          console.log("Fetched video URL:", fetchedUrl);
          console.log("NEXT_PUBLIC_API_URL:", process.env.NEXT_PUBLIC_API_URL);

          // Handle relative URLs by prepending the API base URL
          const fullVideoUrl = fetchedUrl.startsWith("http")
            ? fetchedUrl
            : `${process.env.NEXT_PUBLIC_API_URL}${fetchedUrl}`;

          console.log("Full video URL:", fullVideoUrl);
          setVideoUrl(fullVideoUrl);
        } catch (error) {
          console.error("Error fetching intro video:", error);
          setVideoError("فشل في تحميل فيديو التعريف");
        } finally {
          setIsLoadingVideo(false);
        }
      } else {
        console.log("Not fetching video URL because:");
        console.log("- introVideo:", !!introVideo);
        console.log("- courseId:", !!courseId);
        console.log("- videoUrl already exists:", !!videoUrl);
      }
    };

    fetchVideoUrl();
  }, [introVideo, courseId, videoUrl]);

  const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = Math.floor(minutes % 60);
    const secs = Math.floor((minutes % 1) * 60);

    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, "0")}:${secs
        .toString()
        .padStart(2, "0")}`;
    }
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (!thumbnail && !introVideo) {
    return (
      <div
        className={`bg-gray-100 rounded-lg flex items-center justify-center ${className}`}
      >
        <div className="text-center text-gray-500">
          <ImageIcon className="w-12 h-12 mx-auto mb-2" />
          <p className="text-sm">لا توجد صورة أو فيديو</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative group ${className}`}>
      {showVideo && (videoUrl || introVideo) ? (
        <div className="relative">
          {isLoadingVideo ? (
            <div className="flex items-center justify-center h-48 bg-gray-50 rounded-lg">
              <div className="text-center">
                <Loader2 className="w-8 h-8 animate-spin text-[#c44c6b] mx-auto mb-2" />
                <p className="text-sm text-gray-600">جاري تحميل الفيديو...</p>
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
          ) : (
            <video
              src={videoUrl || introVideo}
              controls
              className="w-full h-full rounded-lg"
              poster={thumbnail}
            />
          )}
          <Button
            onClick={() => setShowVideo(false)}
            variant="outline"
            size="sm"
            className="absolute top-2 left-2 bg-white/90 hover:bg-white"
          >
            <ImageIcon className="w-4 h-4 ml-1" />
            عرض الصورة
          </Button>
        </div>
      ) : (
        <div className="relative">
          {thumbnail ? (
            <img
              src={thumbnail}
              alt="Course thumbnail"
              className="w-full h-full object-cover rounded-lg"
            />
          ) : (
            <div className="bg-gray-100 rounded-lg flex items-center justify-center h-48">
              <div className="text-center text-gray-500">
                <ImageIcon className="w-12 h-12 mx-auto mb-2" />
                <p className="text-sm">لا توجد صورة</p>
              </div>
            </div>
          )}

          {introVideo && !isLoadingVideo && !videoError && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg">
              <Button
                onClick={() => setShowVideo(true)}
                className="bg-white/90 hover:bg-white text-gray-900"
                size="lg"
                disabled={isLoadingVideo}
              >
                <Play className="w-6 h-6 ml-2" />
                تشغيل فيديو التعريف
                {videoDuration && videoDuration > 0 && (
                  <span className="mr-2 text-sm">
                    ({formatDuration(videoDuration)})
                  </span>
                )}
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
