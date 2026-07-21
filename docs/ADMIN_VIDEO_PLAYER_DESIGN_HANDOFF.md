# Admin video player — pixel-perfect design handoff

**Audience:** Admin-panel frontend engineers  
**Source of truth (student / teacher platform):** `components/teacher/videos/VideoPlayer.tsx` + `components/ui/QualitySelector.tsx`  
**Scope:** Visual design and layout of the **custom course video player chrome only**. Keep existing admin APIs, upload flows, and non-player UI unchanged.

---

## 1. Scope and non-goals

### Do match (pixel-perfect)

- Player shell (16:9 black rounded container)
- Loading / empty overlays
- Center play button (paused)
- Bottom controls bar (gradient, auto-hide)
- Progress track + rose→pink fill + hover preview tooltip
- Control button order, sizes, hover states, icons
- Volume bar (green fill)
- Time display (mono, LTR)
- Settings / speed / quality dropdown shape and Arabic labels
- Fullscreen controls stacking

### Do not change / do not port unless admin already has them

- Lesson sidebar, course page layout, quiz UI
- Marketing / intro videos that use native `<video controls>`
- Admin upload, CMS, or API contracts
- Progress-milestone analytics callbacks (dots are optional chrome; see §4)
- Keyboard shortcuts (optional behavior; not required for visual match)

---

## 2. Stack (visual-relevant)

| Piece | Choice |
|-------|--------|
| Video element | Custom HTML5 `<video>` — **no** native `controls` attribute |
| Icons (player chrome) | `react-icons/md` (Material Design) — **not** Lucide |
| Menus | Radix Dropdown Menu (or equivalent styled the same) |
| Volume hit-target | Invisible slider over a custom track/fill |
| Quality menu | Show only when HLS levels exist; design of button + menu still applies |
| Direction | Container `dir="ltr"` even inside RTL admin apps |

**Dependencies to add if missing:**

```bash
npm install react-icons hls.js
# plus your existing Radix dropdown / slider if not present
```

---

## 3. Layout blueprint

```
Container (dir=ltr, 16:9, bg-black, rounded-lg, overflow-hidden)
├── <video>  — w-full h-full, no native controls
├── Loading overlay (absolute inset-0) — spinner + “جاري تحميل الفيديو...”
├── Empty state (absolute inset-0) — “لا يوجد فيديو”
├── Milestone dots (absolute top-4 right-4) — optional
├── Center play (absolute inset-0, when paused)
└── Bottom controls (.controls)
    ├── Progress bar (h-1 track + gradient fill + hover preview)
    └── Button row (flex, text-white)
        ├── Skip −10
        ├── Play / Pause
        ├── Skip +10
        ├── Volume (icon + green bar + % tooltip)
        ├── Time  current / duration
        └── ml-auto group:
            ├── Settings
            ├── Speed
            ├── Quality (HLS only)
            └── Fullscreen
```

---

## 4. Design tokens (exact classes / values)

| Token | Exact value |
|-------|-------------|
| Aspect ratio | `style={{ aspectRatio: '16/9' }}` |
| Shell | `relative w-full bg-black rounded-lg overflow-hidden` |
| Direction | `dir="ltr"` on shell |
| Controls bar | `absolute bottom-0 left-0 right-0 p-2 sm:p-4 bg-gradient-to-t from-black/80 to-transparent transition-opacity duration-300` |
| Controls visible | `opacity-100` |
| Controls hidden | `opacity-0` |
| Controls z-index | normal: `z-50`; fullscreen: `z-[9999]` |
| Auto-hide | While playing: show on mousemove, hide after **3000ms** |
| Progress track | `w-full h-1 bg-white/30 rounded-full mb-4 cursor-pointer relative` |
| Progress fill | `h-full bg-gradient-to-r from-[#e11d48] to-[#be185d] rounded-full transition-all` |
| Progress fill width | `width: ${progressPercentage}%` |
| Center play button | `w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center backdrop-blur-sm border-2 border-white/30 transition-all` |
| Center play icon | `MdPlayArrow` — `w-6 h-6 sm:w-8 sm:h-8 text-white fill-white ml-1` |
| Control hit (most) | `w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/20 rounded` |
| Control icons | `w-4 h-4 sm:w-5 sm:h-5 text-white` (+ `fill-white` on play/pause) |
| Volume icon hit | `w-5 h-5 sm:w-6 sm:h-6` |
| Fullscreen icon hit | `w-5 h-5 sm:w-6 sm:h-6 … hover:bg-white/20 rounded` |
| Volume track | `relative w-12 sm:w-16 h-1 bg-white/30 rounded-full` |
| Volume fill | `absolute left-0 top-0 h-full bg-green-500 rounded-full transition-all` |
| Volume tooltip | `absolute bottom-8 left-0 bg-black/80 text-white text-xs px-2 py-1 rounded` |
| Time | `dir="ltr" className="text-xs sm:text-sm font-mono"` |
| Row gaps | `flex items-center gap-2 sm:gap-4 text-white` |
| Right group | `flex items-center gap-2 sm:gap-4 ml-auto` |
| Milestone dots | `w-2 h-2 rounded-full`; done `bg-green-500`; pending `bg-white/30`; wrapper `absolute top-4 right-4 flex gap-1` |
| Loading spinner | `animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4` |
| Loading / empty text | `text-white text-sm` (+ loading uses `font-medium`) |
| Preview frame | `bg-black rounded overflow-hidden shadow-2xl border-2 border-white/20 mb-1` |
| Preview canvas | intrinsic `160×90`; display `w-40 h-[90px] object-cover` |
| Preview time label | `bg-black/90 text-white text-xs px-2 py-1 text-center font-mono rounded shadow-lg` |
| Preview arrow | CSS triangle: `w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90` |
| Preview position | `absolute bottom-full mb-2 -translate-x-1/2`, `left: ${previewPosition}%` |

**Unused legacy (do not implement for volume):** styled-jsx thumb `#c44c6b` 12×12 — present in source but volume uses the green fill + invisible slider, not that thumb.

---

## 5. Icon inventory (`react-icons/md`)

| Control | Icon | Notes |
|---------|------|--------|
| Center / play | `MdPlayArrow` | Center uses larger sizes; bar uses `w-4/5` |
| Pause | `MdPause` | |
| Skip back 10 | `MdReplay10` | Also in settings (−30s) |
| Skip forward 10 | `MdForward10` | Also in settings (+30s) |
| Volume up | `MdVolumeUp` | when not muted and volume > 0 |
| Volume mute | `MdVolumeMute` | when volume === 0 and not muted flag |
| Volume off | `MdVolumeOff` | when muted |
| Settings | `MdSettings` | |
| Speed | `MdSpeed` | |
| Quality | `MdTune` | HLS only |
| Fullscreen enter | `MdFullscreen` | |
| Fullscreen exit | `MdFullscreenExit` | |

**LTR control order (left → right):**

1. Replay 10  
2. Play / Pause  
3. Forward 10  
4. Volume block  
5. Time  
6. *(spacer `ml-auto`)*  
7. Settings  
8. Speed  
9. Quality (conditional)  
10. Fullscreen  

---

## 6. Dropdown menus (shape + copy)

### Settings

- Trigger: settings icon button (standard hit size)
- Content: `className="w-48"` `align="center"`
- In fullscreen: portal/container must be the **player shell** so the menu stays visible
- Label: `إعدادات الفيديو`
- Items:
  - رجوع 30 ثانية (+ `MdReplay10`)
  - تقديم 30 ثانية (+ `MdForward10`)
  - شاشة كاملة / خروج من الشاشة الكاملة (+ fullscreen icons)

### Speed

- Content: `className="w-36 min-w-[8.5rem] flex flex-col p-0"`
- Label: `سرعة التشغيل`
- Scroll body: `max-h-[min(45vh,240px)] overflow-y-auto overscroll-contain px-1 py-1`
- Selected row: `bg-accent`
- Options (labels exactly):

| value | label |
|------:|-------|
| 0.25 | `0.25x` |
| 0.5 | `0.5x` |
| 0.75 | `0.75x` |
| 1 | `عادي` |
| 1.25 | `1.25x` |
| 1.5 | `1.5x` |
| 1.75 | `1.75x` |
| 2 | `2x` |
| 2.25 | `2.25x` |
| 2.5 | `2.5x` |
| 2.75 | `2.75x` |
| 3 | `3x` |
| 3.25 | `3.25x` |
| 3.5 | `3.5x` |
| 3.75 | `3.75x` |
| 4 | `4x` |

### Quality (`QualitySelector`)

- Content: `className="w-48"` `align="center"`
- Label: `جودة الفيديو`
- Auto row: `تلقائي (مُوصى به)` — selected uses `bg-accent` + Lucide `Check` `w-4 h-4 text-green-600`
- Manual rows: primary label (4K / 2K / 1080p / 720p / 480p / 360p / `{height}p`) + secondary `text-xs text-gray-500` bitrate `X.X Mbps`
- Empty: `لا توجد جودات متاحة`
- Trigger button same chrome as other right-side icons (`MdTune`)

---

## 7. Time formatting

```ts
function formatTime(time: number) {
  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = Math.floor(time % 60);
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  }
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}
```

Display: `{formatTime(currentTime)} / {formatTime(duration)}`

---

## 8. Video element attributes (shape / UX chrome)

```tsx
<video
  className="w-full h-full"
  playsInline
  // @ts-expect-error webkit attribute
  webkit-playsinline=""
  controlsList="nodownload nofullscreen noremoteplaybook"
  disablePictureInPicture
  preload="metadata"
  crossOrigin="anonymous"
  // NO controls attribute
/>
```

---

## 9. Design-only JSX skeleton

Wire your existing play/pause/seek/volume/fullscreen handlers to these nodes. Classes must stay as written for pixel match.

```tsx
"use client";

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
import { Check } from "lucide-react";
// Use your DropdownMenu / Slider primitives

export function AdminVideoPlayerChrome(/* bind your state/handlers */) {
  const showControls = true; // toggle opacity-100 / opacity-0
  const isPlaying = false;
  const isMuted = false;
  const volume = 1;
  const progressPercentage = 0;
  const isFullscreen = false;
  const showPreview = false;
  const previewPosition = 0;
  const showVolumeTooltip = false;
  const isHlsWithQualities = false;

  return (
    <div
      dir="ltr"
      className="relative w-full bg-black rounded-lg overflow-hidden"
      style={{ aspectRatio: "16/9" }}
    >
      <video className="w-full h-full" playsInline preload="metadata" /* … */ />

      {/* Loading */}
      {/* <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4" />
          <p className="text-white text-sm font-medium">جاري تحميل الفيديو...</p>
        </div>
      </div> */}

      {/* Empty */}
      {/* <div className="absolute inset-0 flex items-center justify-center">
        <p className="text-white text-sm">لا يوجد فيديو</p>
      </div> */}

      {/* Optional milestone dots */}
      <div className="absolute top-4 right-4 flex gap-1">
        {[25, 50, 80].map((m) => (
          <div key={m} className="w-2 h-2 rounded-full bg-white/30" />
        ))}
      </div>

      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            type="button"
            className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center backdrop-blur-sm border-2 border-white/30 transition-all"
          >
            <MdPlayArrow className="w-6 h-6 sm:w-8 sm:h-8 text-white fill-white ml-1" />
          </button>
        </div>
      )}

      <div
        className={`controls absolute bottom-0 left-0 right-0 p-2 sm:p-4 bg-gradient-to-t from-black/80 to-transparent transition-opacity duration-300 ${
          showControls ? "opacity-100" : "opacity-0"
        } ${isFullscreen ? "z-[9999]" : "z-50"}`}
      >
        {/* Progress */}
        <div className="w-full h-1 bg-white/30 rounded-full mb-4 cursor-pointer relative">
          <div
            className="h-full bg-gradient-to-r from-[#e11d48] to-[#be185d] rounded-full transition-all"
            style={{ width: `${progressPercentage}%` }}
          />
          {showPreview && (
            <div
              className="absolute bottom-full mb-2 transform -translate-x-1/2 pointer-events-none z-50"
              style={{ left: `${previewPosition}%` }}
            >
              <div className="bg-black rounded overflow-hidden shadow-2xl border-2 border-white/20 mb-1">
                <canvas className="w-40 h-[90px] object-cover" style={{ display: "block" }} />
              </div>
              <div className="bg-black/90 text-white text-xs px-2 py-1 text-center font-mono rounded shadow-lg">
                0:00
              </div>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90" />
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-4 text-white">
          <button type="button" className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/20 rounded" title="رجوع 10 ثواني (←)">
            <MdReplay10 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </button>
          <button type="button" className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/20 rounded">
            {isPlaying ? (
              <MdPause className="w-4 h-4 sm:w-5 sm:h-5 text-white fill-white" />
            ) : (
              <MdPlayArrow className="w-4 h-4 sm:w-5 sm:h-5 text-white fill-white" />
            )}
          </button>
          <button type="button" className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/20 rounded" title="تقديم 10 ثواني (→)">
            <MdForward10 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </button>

          <div className="flex items-center gap-1 sm:gap-2 relative">
            <button type="button" className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center" title="كتم/إلغاء كتم (M)">
              {isMuted ? (
                <MdVolumeOff className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              ) : volume === 0 ? (
                <MdVolumeMute className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              ) : (
                <MdVolumeUp className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              )}
            </button>
            <div className="relative w-12 sm:w-16 h-1 bg-white/30 rounded-full">
              <div
                className="absolute left-0 top-0 h-full bg-green-500 rounded-full transition-all"
                style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
              />
              {/* invisible slider / input covering the track */}
            </div>
            {showVolumeTooltip && (
              <div className="absolute bottom-8 left-0 bg-black/80 text-white text-xs px-2 py-1 rounded">
                {Math.round((isMuted ? 0 : volume) * 100)}%
              </div>
            )}
          </div>

          <div dir="ltr" className="text-xs sm:text-sm font-mono">
            0:00 / 0:00
          </div>

          <div className="flex items-center gap-2 sm:gap-4 ml-auto">
            <button type="button" className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/20 rounded" title="الإعدادات">
              <MdSettings className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </button>
            <button type="button" className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/20 rounded" title="سرعة التشغيل">
              <MdSpeed className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </button>
            {isHlsWithQualities && (
              <button type="button" className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/20 rounded" title="جودة الفيديو">
                <MdTune className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </button>
            )}
            <button type="button" className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center hover:bg-white/20 rounded" title="شاشة كاملة (F)">
              {isFullscreen ? (
                <MdFullscreenExit className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              ) : (
                <MdFullscreen className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

## 10. Interaction notes (for parity, not new features)

These behaviors affect how the chrome *feels*; implement only if admin already supports them or wants parity:

| Behavior | Spec |
|----------|------|
| Controls auto-hide | Show on mousemove; if playing, hide after 3s |
| Click video (not controls) | Toggle play/pause |
| Progress hover | Show thumbnail + time tooltip above scrubber |
| Volume hover | Show `%` tooltip above volume bar |
| Fullscreen | Request fullscreen on **container**, not only `<video>`; raise controls to `z-[9999]` |
| Dropdowns in fullscreen | Render menu inside player container |

---

## 11. Acceptance checklist

- [ ] Shell is `16:9`, `bg-black`, `rounded-lg`, `overflow-hidden`, `dir="ltr"`
- [ ] No native browser video controls visible
- [ ] Progress track `h-1` `bg-white/30`; fill gradient `#e11d48` → `#be185d`
- [ ] Controls sit on `from-black/80` bottom gradient; fade `duration-300`
- [ ] Control order matches §5 (skip / play / skip / volume / time / settings / speed / quality / fullscreen)
- [ ] Icon set is Material (`react-icons/md`); sizes match mobile vs `sm:`
- [ ] Center play: frosted circle `bg-white/20` + `border-white/30` + `backdrop-blur-sm`
- [ ] Volume fill is **green** (`bg-green-500`), not the rose progress gradient
- [ ] Time is `font-mono`, LTR, `current / duration`
- [ ] Settings / speed / quality menus match widths and Arabic labels
- [ ] Quality check mark is green (`text-green-600`)
- [ ] Auto-hide while playing (~3s); controls return on mouse move
- [ ] Fullscreen keeps custom controls visible (`z-[9999]`)
- [ ] Loading spinner white ring; empty copy `لا يوجد فيديو`
- [ ] Hover scrub preview (if implemented): 160×90 thumb, black/90 time chip, CSS arrow

---

## 12. Copy-paste command (admin agent)

```
Restyle the admin course video player to match the Hosny student/teacher player chrome pixel-perfect.

Visual/shape only — do not change admin APIs, upload, or page layout outside the player.

Use docs/ADMIN_VIDEO_PLAYER_DESIGN_HANDOFF.md as the single source of truth:
- 16:9 black rounded shell, custom controls (no native controls)
- Progress: h-1 white/30 track, fill gradient #e11d48 → #be185d
- Controls: bottom gradient from-black/80, Material icons (react-icons/md), LTR order
- Volume: green fill bar; center play: frosted white/20 circle
- Settings / speed / quality menus per the handoff Arabic labels and widths

Acceptance: checklist in §11 of that doc.
```

---

*Generated from hosny-14 `VideoPlayer.tsx` / `QualitySelector.tsx`. Design tokens and class strings are taken from production source for pixel parity.*
