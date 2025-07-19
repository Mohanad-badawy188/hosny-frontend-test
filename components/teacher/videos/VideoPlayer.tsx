"use client";

import type React from "react";

import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";

interface SecureVideoPlayerProps {
  videoUrl: string;
  onProgressMilestone?: (milestone: number) => void;
  isLoading?: boolean;
}

export default function VideoPlayer({
  videoUrl,
  onProgressMilestone,
  isLoading = true,
}: SecureVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);

  // Track progress milestones
  const [milestones, setMilestones] = useState({
    25: false,
    50: false,
    80: false,
  });

  // Auto-hide controls after 3 seconds and handle click to play/pause
  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const resetTimeout = () => {
      clearTimeout(timeout);
      setShowControls(true);
      if (isPlaying) {
        timeout = setTimeout(() => setShowControls(false), 3000);
      }
    };

    const handleContainerClick = (e: MouseEvent) => {
      // Don't toggle if clicking on controls or play button
      const target = e.target as HTMLElement;
      if (
        target.closest("button") ||
        target.closest("input") ||
        target.closest(".controls")
      ) {
        return;
      }

      // Toggle play/pause
      togglePlay();
      resetTimeout();
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", resetTimeout);
      container.addEventListener("click", handleContainerClick);
    }

    return () => {
      clearTimeout(timeout);
      if (container) {
        container.removeEventListener("mousemove", resetTimeout);
        container.removeEventListener("click", handleContainerClick);
      }
    };
  }, [isPlaying]);

  // Prevent right-click and keyboard shortcuts
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent download shortcuts
      if (
        (e.ctrlKey && e.key === "s") ||
        (e.ctrlKey && e.shiftKey && e.key === "I") ||
        e.key === "F12" ||
        (e.ctrlKey && e.key === "u")
      ) {
        e.preventDefault();
        return false;
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("contextmenu", handleContextMenu);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      if (container) {
        container.removeEventListener("contextmenu", handleContextMenu);
      }
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration;
      setCurrentTime(current);

      if (total > 0) {
        const percentage = (current / total) * 100;

        // Check milestones
        if (percentage >= 25 && !milestones[25]) {
          setMilestones((prev) => ({ ...prev, 25: true }));
          console.log("🎯 User reached 25% of the video");
          onProgressMilestone?.(25);
        }
        if (percentage >= 50 && !milestones[50]) {
          setMilestones((prev) => ({ ...prev, 50: true }));
          console.log("🎯 User reached 50% of the video");
          onProgressMilestone?.(50);
        }
        if (percentage >= 80 && !milestones[80]) {
          setMilestones((prev) => ({ ...prev, 80: true }));
          console.log("🎯 User reached 80% of the video");
          onProgressMilestone?.(80);
        }
      }
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const percentage = clickX / rect.width;
      const newTime = percentage * duration;
      videoRef.current.currentTime = newTime;
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      if (isMuted) {
        videoRef.current.volume = volume;
        setIsMuted(false);
      } else {
        videoRef.current.volume = 0;
        setIsMuted(true);
      }
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number.parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
  };

  const toggleFullscreen = () => {
    if (containerRef.current) {
      if (!document.fullscreenElement) {
        containerRef.current.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      dir="ltr"
      key={videoUrl}
      ref={containerRef}
      className="relative w-full bg-black rounded-lg overflow-hidden h-[400px] sm:h-[500px] lg:h-[700px]"
    >
      {/* Video Element */}
      {!isLoading && videoUrl && (
        <video
          ref={videoRef}
          className="w-full h-full"
          src={videoUrl}
          key={videoUrl} // 👈 force re-render cleanly
          onLoadedMetadata={() => {
            if (videoRef.current) {
              setDuration(videoRef.current.duration);
            }
          }}
          onTimeUpdate={handleTimeUpdate}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          controlsList="nodownload nofullscreen noremoteplaybook"
          disablePictureInPicture
          preload="metadata"
        />
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-white text-sm">جاري تحميل الفيديو...</p>
          </div>
        </div>
      )}

      {/* No Video State */}
      {!isLoading && !videoUrl && (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-white text-sm">لا يوجد فيديو</p>
        </div>
      )}

      {/* Milestone Indicators */}
      <div className="absolute top-4 right-4 flex gap-1">
        {[25, 50, 80].map((milestone) => (
          <div
            key={milestone}
            className={`w-2 h-2 rounded-full ${
              milestones[milestone as keyof typeof milestones]
                ? "bg-green-500"
                : "bg-white/30"
            }`}
            title={`${milestone}% ${
              milestones[milestone as keyof typeof milestones] ? "✓" : ""
            }`}
          />
        ))}
      </div>

      {/* Center Play Button */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={togglePlay}
            className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center backdrop-blur-sm border-2 border-white/30 transition-all"
          >
            <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white fill-white ml-1" />
          </button>
        </div>
      )}

      {/* Controls */}
      <div
        className={`controls absolute bottom-0 left-0 right-0 p-2 sm:p-4 bg-gradient-to-t from-black/80 to-transparent transition-opacity duration-300 ${
          showControls ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Progress Bar */}
        <div
          className="w-full h-1 bg-white/30 rounded-full mb-4 cursor-pointer"
          onClick={handleProgressClick}
        >
          <div
            className="h-full bg-blue-500 rounded-full transition-all"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Control Buttons */}
        <div className="flex items-center gap-2 sm:gap-4 text-white">
          {/* Play/Pause */}
          <button
            onClick={togglePlay}
            className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/20 rounded"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
            ) : (
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
            )}
          </button>

          {/* Volume */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={toggleMute}
              className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center"
            >
              {isMuted ? (
                <VolumeX className="w-3 h-3 sm:w-4 sm:h-4" />
              ) : (
                <Volume2 className="w-3 h-3 sm:w-4 sm:h-4" />
              )}
            </button>
            <div className="relative w-12 sm:w-16 h-1 bg-white/30 rounded-full">
              <div
                className="absolute left-0 top-0 h-full bg-green-500 rounded-full transition-all"
                style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
              />
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          </div>

          {/* Time */}
          <div className="text-xs sm:text-sm">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center ml-auto hover:bg-white/20 rounded"
          >
            <Maximize className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
        }
        .slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
}
