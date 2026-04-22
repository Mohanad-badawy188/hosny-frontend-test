"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Megaphone } from "lucide-react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { getAnnouncement, updateAnnouncement } from "@/server-actions/announcement";
import type { SiteAnnouncement } from "@/types/announcement";

const DEFAULT_BG = "#873B6F";
const DEFAULT_FG = "#ffffff";

function hexOrFallback(value: string, fallback: string): string {
  const t = value.trim();
  return /^#[0-9A-Fa-f]{6}$/.test(t) ? t : fallback;
}

function normalizeAnnouncement(a: SiteAnnouncement | null): {
  is_active: boolean;
  content_text: string;
  target_link: string;
  background_color: string;
  text_color: string;
} {
  return {
    is_active: Boolean(a?.is_active),
    content_text: a?.content_text ?? "",
    target_link: a?.target_link ?? "",
    background_color: (a?.background_color?.trim() || DEFAULT_BG) as string,
    text_color: (a?.text_color?.trim() || DEFAULT_FG) as string,
  };
}

function isValidLinkWhenActive(link: string): boolean {
  const t = link.trim();
  if (!t) return false;
  if (t.startsWith("/")) return true;
  try {
    const u = new URL(t);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export default function AnnouncementBarSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [is_active, setIsActive] = useState(false);
  const [content_text, setContentText] = useState("");
  const [target_link, setTargetLink] = useState("");
  const [background_color, setBackgroundColor] = useState(DEFAULT_BG);
  const [text_color, setTextColor] = useState(DEFAULT_FG);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const a = await getAnnouncement();
        if (cancelled) return;
        const n = normalizeAnnouncement(a);
        setIsActive(n.is_active);
        setContentText(n.content_text);
        setTargetLink(n.target_link);
        setBackgroundColor(n.background_color);
        setTextColor(n.text_color);
      } catch {
        toast.error("تعذر تحميل إعدادات الإعلان");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSave = async () => {
    if (is_active) {
      if (!content_text.trim()) {
        toast.error("أدخل نص الإعلان عند التفعيل");
        return;
      }
      if (!isValidLinkWhenActive(target_link)) {
        toast.error("أدخل رابطاً صالحاً (يبدأ بـ / أو http(s)://)");
        return;
      }
    }

    setSaving(true);
    try {
      await updateAnnouncement({
        is_active,
        content_text: content_text.trim(),
        target_link: target_link.trim(),
        background_color: background_color.trim() || null,
        text_color: text_color.trim() || null,
      });
      toast.success("تم حفظ إعدادات شريط الإعلان");
    } catch (e) {
      const msg = e instanceof Error ? e.message : "فشل الحفظ";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="mb-10"
    >
      <Card className="border-0 shadow-lg">
        <CardHeader className="flex flex-row items-center gap-3 space-y-0 pb-2">
          <div className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white">
            <Megaphone className="size-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">شريط الإعلانات</h2>
            <p className="text-sm text-gray-600">
              يظهر أعلى القائمة للزوار عند التفعيل، مع إغلاق لكل جلسة متصفح
            </p>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pt-2">
          {loading ? (
            <p className="text-sm text-gray-500">جاري التحميل...</p>
          ) : (
            <>
              <div className="flex flex-row-reverse items-center justify-between gap-4 rounded-lg border border-gray-100 bg-gray-50/80 px-4 py-3 dark:border-border dark:bg-muted/40">
                <Switch
                  id="announce-active"
                  checked={is_active}
                  onCheckedChange={setIsActive}
                />
                <Label htmlFor="announce-active" className="cursor-pointer text-base font-medium">
                  تفعيل شريط الإعلان
                </Label>
              </div>

              <div className="space-y-2">
                <Label htmlFor="announce-text">نص الإعلان</Label>
                <Textarea
                  id="announce-text"
                  dir="rtl"
                  value={content_text}
                  onChange={(e) => setContentText(e.target.value)}
                  placeholder="مثال: عرض خاص 🎉 — ادخل الرمز..."
                  rows={3}
                  className="resize-y min-h-[80px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="announce-link">رابط الإعلان</Label>
                <Input
                  id="announce-link"
                  dir="ltr"
                  type="url"
                  value={target_link}
                  onChange={(e) => setTargetLink(e.target.value)}
                  placeholder="https://... أو /all-courses"
                  className="text-left"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="announce-bg">لون الخلفية</Label>
                  <div className="flex gap-2">
                    <Input
                      id="announce-bg"
                      type="color"
                      value={hexOrFallback(background_color, DEFAULT_BG)}
                      onChange={(e) => setBackgroundColor(e.target.value)}
                      className="h-10 w-14 cursor-pointer p-1"
                    />
                    <Input
                      dir="ltr"
                      value={background_color}
                      onChange={(e) => setBackgroundColor(e.target.value)}
                      placeholder="#873B6F"
                      className="flex-1 text-left font-mono text-sm"
                    />
                  </div>
                  <p className="text-xs text-gray-500">
                    للتدرج استخدم CSS كاملاً في الحقل النصي، مثال: linear-gradient(90deg, #4a2040, #873B6F)
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="announce-fg">لون النص</Label>
                  <div className="flex gap-2">
                    <Input
                      id="announce-fg"
                      type="color"
                      value={hexOrFallback(text_color, DEFAULT_FG)}
                      onChange={(e) => setTextColor(e.target.value)}
                      className="h-10 w-14 cursor-pointer p-1"
                    />
                    <Input
                      dir="ltr"
                      value={text_color}
                      onChange={(e) => setTextColor(e.target.value)}
                      placeholder="#ffffff"
                      className="flex-1 text-left font-mono text-sm"
                    />
                  </div>
                </div>
              </div>

              <Button
                type="button"
                className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white hover:opacity-95"
                disabled={saving}
                onClick={handleSave}
              >
                {saving ? "جاري الحفظ..." : "حفظ"}
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
