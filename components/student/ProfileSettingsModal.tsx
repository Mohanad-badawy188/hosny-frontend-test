"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";

interface ProfileSettings {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  university: string;
  major: string;
  year: string;
  bio: string;
}

interface ProfileSettingsModalProps {
  isOpen: boolean;
  settings: ProfileSettings;
  onSettingsChange: (field: string, value: string) => void;
  onSave: () => void;
  onCancel: () => void;
}

export default function ProfileSettingsModal({
  isOpen,
  settings,
  onSettingsChange,
  onSave,
  onCancel,
}: ProfileSettingsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div
        className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">
            إعدادات الملف الشخصي
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label
                htmlFor="firstName"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                الاسم الأول *
              </Label>
              <Input
                id="firstName"
                placeholder="أدخل الاسم الأول"
                value={settings.firstName}
                onChange={(e) => onSettingsChange("firstName", e.target.value)}
                required
              />
            </div>

            <div>
              <Label
                htmlFor="lastName"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                اسم العائلة *
              </Label>
              <Input
                id="lastName"
                placeholder="أدخل اسم العائلة"
                value={settings.lastName}
                onChange={(e) => onSettingsChange("lastName", e.target.value)}
                required
              />
            </div>

            <div>
              <Label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                البريد الإلكتروني *
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="أدخل البريد الإلكتروني"
                value={settings.email}
                onChange={(e) => onSettingsChange("email", e.target.value)}
                required
              />
            </div>

            <div>
              <Label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                رقم الهاتف
              </Label>
              <Input
                id="phone"
                placeholder="أدخل رقم الهاتف"
                value={settings.phone}
                onChange={(e) => onSettingsChange("phone", e.target.value)}
              />
            </div>

            <div>
              <Label
                htmlFor="university"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                الجامعة
              </Label>
              <Input
                id="university"
                placeholder="أدخل اسم الجامعة"
                value={settings.university}
                onChange={(e) => onSettingsChange("university", e.target.value)}
              />
            </div>

            <div>
              <Label
                htmlFor="major"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                التخصص
              </Label>
              <Input
                id="major"
                placeholder="أدخل التخصص"
                value={settings.major}
                onChange={(e) => onSettingsChange("major", e.target.value)}
              />
            </div>

            <div>
              <Label
                htmlFor="year"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                السنة الدراسية
              </Label>
              <select
                id="year"
                value={settings.year}
                onChange={(e) => onSettingsChange("year", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#c44c6b] focus:border-transparent"
              >
                <option value="الأولى">الأولى</option>
                <option value="الثانية">الثانية</option>
                <option value="الثالث">الثالث</option>
                <option value="الرابعة">الرابعة</option>
                <option value="الخامسة">الخامسة</option>
              </select>
            </div>
          </div>

          <div>
            <Label
              htmlFor="bio"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              نبذة شخصية
            </Label>
            <Textarea
              id="bio"
              placeholder="اكتب نبذة مختصرة عن نفسك"
              value={settings.bio}
              onChange={(e) => onSettingsChange("bio", e.target.value)}
              rows={4}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3 space-x-reverse pt-4">
            <Button
              onClick={onSave}
              disabled={
                !settings.firstName || !settings.lastName || !settings.email
              }
              className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] disabled:opacity-50"
            >
              حفظ الإعدادات
            </Button>
            <Button onClick={onCancel} variant="outline">
              إلغاء
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
