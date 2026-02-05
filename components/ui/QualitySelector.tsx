"use client";

import { Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface QualityLevel {
  height: number;
  bitrate: number;
  name: string;
}

interface QualitySelectorProps {
  qualities: QualityLevel[];
  currentQuality: number; // -1 for auto
  onQualityChange: (index: number) => void;
  children: React.ReactNode;
  container?: HTMLElement | null;
}

export default function QualitySelector({
  qualities,
  currentQuality,
  onQualityChange,
  children,
  container,
}: QualitySelectorProps) {
  const getQualityLabel = (quality: QualityLevel) => {
    if (quality.height >= 2160) return "4K";
    if (quality.height >= 1440) return "2K";
    if (quality.height >= 1080) return "1080p";
    if (quality.height >= 720) return "720p";
    if (quality.height >= 480) return "480p";
    if (quality.height >= 360) return "360p";
    return `${quality.height}p`;
  };

  const getBitrate = (bitrate: number) => {
    return `${(bitrate / 1000000).toFixed(1)} Mbps`;
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-48"
        align="center"
        container={container}
      >
        <DropdownMenuLabel>جودة الفيديو</DropdownMenuLabel>
        <DropdownMenuSeparator />

        {/* Auto Quality */}
        <DropdownMenuItem
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onQualityChange(-1);
          }}
          className={currentQuality === -1 ? "bg-accent" : ""}
        >
          <div className="flex items-center justify-between w-full">
            <span>تلقائي (مُوصى به)</span>
            {currentQuality === -1 && (
              <Check className="w-4 h-4 text-green-600" />
            )}
          </div>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Manual Quality Levels */}
        {qualities.map((quality, index) => (
          <DropdownMenuItem
            key={index}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQualityChange(index);
            }}
            className={currentQuality === index ? "bg-accent" : ""}
          >
            <div className="flex items-center justify-between w-full">
              <div className="flex flex-col">
                <span className="font-medium">{getQualityLabel(quality)}</span>
                <span className="text-xs text-gray-500">
                  {getBitrate(quality.bitrate)}
                </span>
              </div>
              {currentQuality === index && (
                <Check className="w-4 h-4 text-green-600" />
              )}
            </div>
          </DropdownMenuItem>
        ))}

        {qualities.length === 0 && (
          <DropdownMenuItem disabled>
            <span className="text-gray-500 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد جودات متاحة</span>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
