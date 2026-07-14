"use client";

import type React from "react";

import { useState, useRef, useEffect } from "react";
import Hls from "hls.js";
import {
  MdPlayArrow,
  MdPause,
  MdVolumeUp,
  MdVolumeOff,
  MdVolumeMute,
  MdFullscreen,
  MdFullscreenExit,
  MdSettings,
  MdReplay10,
  MdForward10,
  MdSpeed,
  MdTune,
} from "react-icons/md";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Slider } from "@/components/ui/slider";
import { getVideoSourceUrl, isBunnyStreamUrl } from "@/lib/bunny-stream";
import QualitySelector, { QualityLevel } from "@/components/ui/QualitySelector";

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
  const hlsRef = useRef<Hls | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [previewTime, setPreviewTime] = useState<number | null>(null);
  const [previewPosition, setPreviewPosition] = useState<number>(0);
  const [showPreview, setShowPreview] = useState(false);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);

  // Process video URL to support Bunny Stream and other sources
  const processedVideoUrl = getVideoSourceUrl(videoUrl);
  const isBunnyStream = isBunnyStreamUrl(processedVideoUrl);

  // HLS and Quality states
  const [qualities, setQualities] = useState<QualityLevel[]>([]);
  const [currentQuality, setCurrentQuality] = useState(-1); // -1 = auto
  const [isHls, setIsHls] = useState(false);

  // Track progress milestones
  const [milestones, setMilestones] = useState({
    25: false,
    50: false,
    80: false,
  });

  // Speed options
  const speedOptions = [
    { value: 0.25, label: "0.25x" },
    { value: 0.5, label: "0.5x" },
    { value: 0.75, label: "0.75x" },
    { value: 1, label: "عادي" },
    { value: 1.25, label: "1.25x" },
    { value: 1.5, label: "1.5x" },
    { value: 1.75, label: "1.75x" },
    { value: 2, label: "2x" },
    { value: 2.25, label: "2.25x" },
    { value: 2.5, label: "2.5x" },
    { value: 2.75, label: "2.75x" },
    { value: 3, label: "3x" },
    { value: 3.25, label: "3.25x" },
    { value: 3.5, label: "3.5x" },
    { value: 3.75, label: "3.75x" },
    { value: 4, label: "4x" },
  ];

  // Initialize HLS for .m3u8 streams
  useEffect(() => {
    if (!videoRef.current || !processedVideoUrl || isLoading) return;

    const video = videoRef.current;
    const isM3u8 = processedVideoUrl.includes(".m3u8");

    // Clean up previous HLS instance
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    if (isM3u8) {
      setIsHls(true);

      if (Hls.isSupported()) {
        const hls = new Hls({
          enableWorker: true,
          lowLatencyMode: false,
          backBufferLength: 90,
        });

        hls.loadSource(processedVideoUrl);
        hls.attachMedia(video);

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          // Extract quality levels
          const levels = hls.levels.map((level, index) => ({
            height: level.height,
            bitrate: level.bitrate,
            name: `${level.height}p`,
          }));
          setQualities(levels);

          // Set to auto by default
          hls.currentLevel = -1;
          setCurrentQuality(-1);
        });

        hls.on(Hls.Events.ERROR, (event, data) => {
          if (data.fatal) {
            switch (data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                console.error("HLS network error, trying to recover...");
                hls.startLoad();
                break;
              case Hls.ErrorTypes.MEDIA_ERROR:
                console.error("HLS media error, trying to recover...");
                hls.recoverMediaError();
                break;
              default:
                console.error("HLS fatal error, cannot recover");
                hls.destroy();
                break;
            }
          }
        });

        hlsRef.current = hls;
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        // Native HLS support (Safari)
        video.src = processedVideoUrl;
        setIsHls(true);
      }
    } else {
      // Regular MP4 or other video
      setIsHls(false);
      video.src = processedVideoUrl;
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [processedVideoUrl, isLoading]);

  // Handle quality changes
  const handleQualityChange = (qualityIndex: number) => {
    if (hlsRef.current && videoRef.current) {
      // Store current playing state directly from video element
      const wasPlaying = !videoRef.current.paused;
      
      hlsRef.current.currentLevel = qualityIndex; // -1 for auto
      setCurrentQuality(qualityIndex);
      
      // Resume playback if it was playing before quality change
      if (wasPlaying) {
        // Use multiple attempts to ensure playback resumes in fullscreen
        const resumePlayback = () => {
          if (videoRef.current && videoRef.current.paused && wasPlaying) {
            videoRef.current.play().catch(() => {
              // Ignore play errors (e.g., if user paused manually)
            });
          }
        };
        
        // Try immediately
        requestAnimationFrame(() => {
          resumePlayback();
          // Try again after a short delay for HLS processing
          setTimeout(resumePlayback, 50);
          // Try once more after dropdown closes
          setTimeout(resumePlayback, 200);
        });
      }
    }
  };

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

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!videoRef.current) return;

      // Ignore keyboard shortcuts when user is typing in an input field
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      const video = videoRef.current;
      
      switch (e.key) {
        case " ":
          e.preventDefault();
          e.stopPropagation();
          if (video.paused) {
            video.play();
          } else {
            video.pause();
          }
          break;
        case "ArrowLeft":
          e.preventDefault();
          e.stopPropagation();
          video.currentTime = Math.max(0, video.currentTime - 10);
          break;
        case "ArrowRight":
          e.preventDefault();
          e.stopPropagation();
          video.currentTime = Math.min(video.duration || 0, video.currentTime + 10);
          break;
        case "ArrowUp":
          e.preventDefault();
          e.stopPropagation();
          const newVolumeUp = Math.min(1, video.volume + 0.1);
          video.volume = newVolumeUp;
          setVolume(newVolumeUp);
          setIsMuted(newVolumeUp === 0);
          break;
        case "ArrowDown":
          e.preventDefault();
          e.stopPropagation();
          const newVolumeDown = Math.max(0, video.volume - 0.1);
          video.volume = newVolumeDown;
          setVolume(newVolumeDown);
          setIsMuted(newVolumeDown === 0);
          break;
        case "m":
          e.preventDefault();
          e.stopPropagation();
          if (video.muted) {
            video.muted = false;
            setIsMuted(false);
          } else {
            video.muted = true;
            setIsMuted(true);
          }
          break;
        case "f":
          e.preventDefault();
          e.stopPropagation();
          toggleFullscreen();
          break;
        case "j":
          e.preventDefault();
          e.stopPropagation();
          video.currentTime = Math.max(0, video.currentTime - 10);
          break;
        case "l":
          e.preventDefault();
          e.stopPropagation();
          video.currentTime = Math.min(video.duration || 0, video.currentTime + 10);
          break;
        case "k":
          e.preventDefault();
          e.stopPropagation();
          if (video.paused) {
            video.play();
          } else {
            video.pause();
          }
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);
    return () => document.removeEventListener("keydown", handleKeyDown, true);
  }, []);

  // Fullscreen change listener (standard + WebKit for iPad Safari)
  useEffect(() => {
    const handleFullscreenChange = () => {
      const doc = document as Document & {
        webkitFullscreenElement?: Element | null;
      };
      setIsFullscreen(
        !!(document.fullscreenElement || doc.webkitFullscreenElement)
      );
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener(
        "webkitfullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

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

  const skipTime = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(
        0,
        Math.min(duration, currentTime + seconds)
      );
    }
  };

  const adjustVolume = (delta: number) => {
    const newVolume = Math.max(0, Math.min(1, volume + delta));
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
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

  const handleProgressHover = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current && duration > 0) {
      const rect = e.currentTarget.getBoundingClientRect();
      const hoverX = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, hoverX / rect.width));
      const hoverTime = percentage * duration;
      setPreviewTime(hoverTime);
      setPreviewPosition(percentage * 100);
      setShowPreview(true);
      
      // Capture frame using hidden preview video (doesn't affect main video)
      capturePreviewFrame(hoverTime);
    }
  };

  const handleProgressLeave = () => {
    setShowPreview(false);
    setPreviewTime(null);
  };

  const capturePreviewFrame = async (time: number) => {
    if (!previewVideoRef.current || !previewCanvasRef.current) return;
    
    try {
      const previewVideo = previewVideoRef.current;
      const canvas = previewCanvasRef.current;
      const ctx = canvas.getContext('2d');
      
      if (!ctx) return;
      
      // Set canvas size
      canvas.width = 160;
      canvas.height = 90;
      
      // Use hidden preview video element to seek without affecting main video
      if (previewVideo.readyState < 2) {
        // Wait for video to be ready
        await new Promise((resolve) => {
          const onLoadedData = () => {
            previewVideo.removeEventListener('loadeddata', onLoadedData);
            resolve(null);
          };
          previewVideo.addEventListener('loadeddata', onLoadedData);
          setTimeout(() => resolve(null), 1000); // Timeout fallback
        });
      }
      
      // Seek preview video to the preview time (this doesn't affect main video)
      previewVideo.currentTime = time;
      
      // Wait for seek to complete
      await new Promise((resolve) => {
        const onSeeked = () => {
          previewVideo.removeEventListener('seeked', onSeeked);
          resolve(null);
        };
        previewVideo.addEventListener('seeked', onSeeked);
        
        // Timeout fallback
        setTimeout(() => {
          previewVideo.removeEventListener('seeked', onSeeked);
          resolve(null);
        }, 500);
      });
      
      // Small delay to ensure frame is loaded
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Draw frame to canvas from preview video
      if (previewVideo.readyState >= 2) { // HAVE_CURRENT_DATA
        ctx.drawImage(previewVideo, 0, 0, canvas.width, canvas.height);
      }
    } catch (error) {
      console.error('Error capturing preview frame:', error);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const percentage = clickX / rect.width;
      const newTime = percentage * duration;
      videoRef.current.currentTime = newTime;
      setShowPreview(false);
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

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
  };

  const handleSpeedChange = (speed: number) => {
    if (videoRef.current) {
      // Store current playing state directly from video element
      const wasPlaying = !videoRef.current.paused;
      
      setPlaybackRate(speed);
      videoRef.current.playbackRate = speed;
      
      // Resume playback if it was playing before speed change
      // Use requestAnimationFrame for better timing in fullscreen
      if (wasPlaying) {
        const resumePlayback = () => {
          if (videoRef.current && videoRef.current.paused && wasPlaying) {
            videoRef.current.play().catch(() => {
              // Ignore play errors (e.g., if user paused manually)
            });
          }
        };
        
        // Try immediately
        requestAnimationFrame(() => {
          resumePlayback();
          // Try again after dropdown closes
          setTimeout(resumePlayback, 100);
        });
      }
    }
  };

  const toggleFullscreen = () => {
    const container = containerRef.current;
    if (!container) return;

    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
    };
    const el = container as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };

    const isFs = !!(document.fullscreenElement || doc.webkitFullscreenElement);

    if (!isFs) {
      if (el.requestFullscreen) {
        el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (doc.webkitExitFullscreen) {
      doc.webkitExitFullscreen();
    }
  };

  const formatTime = (time: number) => {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = Math.floor(time % 60);

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      dir="ltr"
      key={videoUrl}
      ref={containerRef}
      className="relative w-full bg-black rounded-lg overflow-hidden"
      style={{ aspectRatio: '16/9' }}
    >
      {/* Video Element */}
      {!isLoading && videoUrl && (
        <>
          <video
            ref={videoRef}
            className="w-full h-full"
            key={processedVideoUrl}
            onLoadedMetadata={() => {
              if (videoRef.current) {
                setDuration(videoRef.current.duration);
              }
            }}
            onTimeUpdate={handleTimeUpdate}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            playsInline
            webkit-playsinline=""
            controlsList="nodownload nofullscreen noremoteplaybook"
            disablePictureInPicture
            preload="metadata"
            crossOrigin="anonymous"
          />
          {/* Hidden preview video for thumbnail generation */}
          <video
            ref={previewVideoRef}
            className="hidden"
            src={processedVideoUrl}
            preload="metadata"
            crossOrigin="anonymous"
            muted
            playsInline
          />
        </>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-white text-sm font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري تحميل الفيديو...</p>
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
            <MdPlayArrow className="w-6 h-6 sm:w-8 sm:h-8 text-white fill-white ml-1" />
          </button>
        </div>
      )}

      {/* Controls */}
      <div
        className={`controls absolute bottom-0 left-0 right-0 p-2 sm:p-4 bg-gradient-to-t from-black/80 to-transparent transition-opacity duration-300 ${
          showControls ? "opacity-100" : "opacity-0"
        } ${isFullscreen ? "z-[9999]" : "z-50"}`}
        style={isFullscreen ? { pointerEvents: "auto" } : undefined}
      >
        {/* Progress Bar */}
        <div
          className="w-full h-1 bg-white/30 rounded-full mb-4 cursor-pointer relative"
          onClick={handleProgressClick}
          onMouseMove={handleProgressHover}
          onMouseLeave={handleProgressLeave}
        >
          <div
            className="h-full bg-gradient-to-r from-[#e11d48] to-[#be185d] rounded-full transition-all"
            style={{ width: `${progressPercentage}%` }}
          />
          
          {/* Preview Tooltip */}
          {showPreview && previewTime !== null && duration > 0 && (
            <div
              className="absolute bottom-full mb-2 transform -translate-x-1/2 pointer-events-none z-50"
              style={{ left: `${previewPosition}%` }}
            >
              {/* Preview Thumbnail */}
              <div className="bg-black rounded overflow-hidden shadow-2xl border-2 border-white/20 mb-1">
                <canvas
                  ref={previewCanvasRef}
                  className="w-40 h-[90px] object-cover"
                  style={{ display: 'block' }}
                />
              </div>
              {/* Time Label */}
              <div className="bg-black/90 text-white text-xs px-2 py-1 text-center font-mono rounded shadow-lg">
                {formatTime(previewTime)}
              </div>
              {/* Arrow */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90"></div>
              </div>
            </div>
          )}
        </div>

        {/* Control Buttons */}
        <div className="flex items-center gap-2 sm:gap-4 text-white">
          {/* Skip Backward */}
          <button
            onClick={() => skipTime(-10)}
            className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/20 rounded"
            title="رجوع 10 ثواني (←)"
          >
            <MdReplay10 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </button>

          {/* Play/Pause */}
          <button
            onClick={togglePlay}
            className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/20 rounded"
          >
            {isPlaying ? (
              <MdPause className="w-4 h-4 sm:w-5 sm:h-5 text-white fill-white" />
            ) : (
              <MdPlayArrow className="w-4 h-4 sm:w-5 sm:h-5 text-white fill-white" />
            )}
          </button>

          {/* Skip Forward */}
          <button
            onClick={() => skipTime(10)}
            className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/20 rounded"
            title="تقديم 10 ثواني (→)"
          >
            <MdForward10 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </button>

          {/* Volume */}
          <div className="flex items-center gap-1 sm:gap-2 relative">
            <button
              onClick={toggleMute}
              className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center"
              title="كتم/إلغاء كتم (M)"
            >
              {isMuted ? (
                <MdVolumeOff className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              ) : volume === 0 ? (
                <MdVolumeMute className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              ) : (
                <MdVolumeUp className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              )}
            </button>
            <div
              className="relative w-12 sm:w-16 h-1 bg-white/30 rounded-full"
              onMouseEnter={() => setShowVolumeSlider(true)}
              onMouseLeave={() => setShowVolumeSlider(false)}
            >
              <div
                className="absolute left-0 top-0 h-full bg-green-500 rounded-full transition-all"
                style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
              />
              <Slider
                value={[isMuted ? 0 : volume]}
                onValueChange={handleVolumeChange}
                max={1}
                min={0}
                step={0.1}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
            {showVolumeSlider && (
              <div className="absolute bottom-8 left-0 bg-black/80 text-white text-xs px-2 py-1 rounded">
                {Math.round((isMuted ? 0 : volume) * 100)}%
              </div>
            )}
          </div>

          {/* Time Display */}
          <div
            dir="ltr"
            className="text-xs sm:text-sm font-mono"
          >
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>

          {/* Right side controls group */}
          <div className="flex items-center gap-2 sm:gap-4 ml-auto">
            {/* Settings Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/20 rounded"
                  title="الإعدادات"
                >
                  <MdSettings className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-48"
                align="center"
                container={isFullscreen ? containerRef.current : undefined}
              >
                <DropdownMenuLabel>إعدادات الفيديو</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => skipTime(-30)}>
                  <MdReplay10 className="w-4 h-4 ml-2" />
                  رجوع 30 ثانية
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => skipTime(30)}>
                  <MdForward10 className="w-4 h-4 ml-2" />
                  تقديم 30 ثانية
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={toggleFullscreen}>
                  {isFullscreen ? (
                    <MdFullscreenExit className="w-4 h-4 ml-2" />
                  ) : (
                    <MdFullscreen className="w-4 h-4 ml-2" />
                  )}
                  {isFullscreen ? "خروج من الشاشة الكاملة" : "شاشة كاملة"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Speed Control */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/20 rounded"
                  title="سرعة التشغيل"
                >
                  <MdSpeed className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-36 min-w-[8.5rem] flex flex-col p-0"
                align="center"
                container={isFullscreen ? containerRef.current : undefined}
              >
                <div className="px-2 py-1.5">
                  <DropdownMenuLabel className="p-0">سرعة التشغيل</DropdownMenuLabel>
                </div>
                <DropdownMenuSeparator className="m-0" />
                <div className="max-h-[min(45vh,240px)] overflow-y-auto overscroll-contain px-1 py-1">
                  {speedOptions.map((option) => (
                    <DropdownMenuItem
                      key={String(option.value)}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleSpeedChange(option.value);
                      }}
                      className={playbackRate === option.value ? "bg-accent" : ""}
                    >
                      {option.label}
                    </DropdownMenuItem>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Quality Selector */}
            {isHls && qualities.length > 0 && (
              <QualitySelector
                qualities={qualities}
                currentQuality={currentQuality}
                onQualityChange={handleQualityChange}
                container={isFullscreen ? containerRef.current : undefined}
              >
                <button
                  className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/20 rounded"
                  title="جودة الفيديو"
                >
                  <MdTune className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </button>
              </QualitySelector>
            )}

            {/* Fullscreen */}
            <button
              onClick={toggleFullscreen}
              className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center hover:bg-white/20 rounded"
              title="شاشة كاملة (F)"
            >
              {isFullscreen ? (
                <MdFullscreenExit className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              ) : (
                <MdFullscreen className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #c44c6b;
          cursor: pointer;
        }
        .slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #c44c6b;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
}
