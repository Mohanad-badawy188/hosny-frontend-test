"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { CreateNotificationData } from "@/types/notification";
import { getMyCourses } from "@/server-actions/teacher";
import { Course } from "@/types/course";
import {
  Bell,
  FileText,
  BookOpen,
  Loader2,
} from "lucide-react";
import Select from "react-select";

interface CreateNotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (courseId: string, data: CreateNotificationData) => Promise<void>;
  loading?: boolean;
}

export default function CreateNotificationModal({
  isOpen,
  onClose,
  onCreate,
  loading = false,
}: CreateNotificationModalProps) {
  const [formData, setFormData] = useState<{
    courseId: string;
    header: string;
    description: string;
  }>({
    courseId: "",
    header: "",
    description: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [courses, setCourses] = useState<Course[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<{
    value: string;
    label: string;
  } | null>(null);

  // Fetch courses when modal opens
  useEffect(() => {
    const fetchCourses = async () => {
      if (isOpen && courses.length === 0) {
        try {
          setCoursesLoading(true);
          const response = await getMyCourses({
            status: "ALL",
            limit: 100,
          });
          setCourses(response.courses);
        } catch (error) {
          console.error("Error fetching courses:", error);
          setCourses([]);
        } finally {
          setCoursesLoading(false);
        }
      }
    };

    fetchCourses();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      // Reset form when modal closes
      setFormData({
        courseId: "",
        header: "",
        description: "",
      });
      setErrors({});
      setSelectedCourse(null);
    }
  }, [isOpen]);

  // Update courseId when selectedCourse changes
  useEffect(() => {
    if (selectedCourse) {
      setFormData((prev) => ({
        ...prev,
        courseId: selectedCourse.value,
      }));
    }
  }, [selectedCourse]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.courseId || !formData.courseId.trim()) {
      newErrors.courseId = "يجب اختيار الدورة";
    }

    if (!formData.header || !formData.header.trim()) {
      newErrors.header = "العنوان مطلوب";
    }

    if (!formData.description || !formData.description.trim()) {
      newErrors.description = "الوصف مطلوب";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm() || !formData.courseId) return;

    const submitData: CreateNotificationData = {
      header: formData.header.trim(),
      description: formData.description.trim(),
    };

    await onCreate(formData.courseId, submitData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-[700px] max-h-[95vh] overflow-y-auto"
        dir="rtl"
      >
        <DialogHeader className="pb-4 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-[#c44c6b] to-[#ad445f] rounded-xl flex items-center justify-center shadow-lg">
              <Bell className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold text-gray-900 mb-1">
                إنشاء إشعار جديد
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-sm">
                قم بملء المعلومات أدناه لإنشاء إشعار جديد للدورة
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Course Selection Section */}
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-[#c44c6b]" />
                </div>
                <Label className="text-base font-semibold text-gray-900">
                  اختيار الدورة
                </Label>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">
                  الدورة *
                </Label>
                {coursesLoading ? (
                  <div className="flex items-center justify-center py-4">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#c44c6b]"></div>
                    <span className="mr-3 text-gray-600 text-sm">
                      جاري تحميل الدورات...
                    </span>
                  </div>
                ) : (
                  <>
                    <Select
                      value={selectedCourse}
                      onChange={(selected) => {
                        setSelectedCourse(selected);
                        if (errors.courseId && selected) {
                          setErrors((prev) => {
                            const newErrors = { ...prev };
                            delete newErrors.courseId;
                            return newErrors;
                          });
                        }
                      }}
                      options={courses.map((course) => ({
                        value: course.id,
                        label: course.title,
                      }))}
                      placeholder="اختر الدورة..."
                      isSearchable
                      isClearable
                      isLoading={coursesLoading}
                      noOptionsMessage={() => <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد دورات متاحة</span>}
                      loadingMessage={() => <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري التحميل...</span>}
                      className="text-right"
                      styles={{
                        control: (provided: any, state: any) => ({
                          ...provided,
                          border: errors.courseId
                            ? "2px solid #ef4444"
                            : state.isFocused
                            ? "2px solid #c44c6b"
                            : "1px solid #d1d5db",
                          borderRadius: "8px",
                          boxShadow: errors.courseId
                            ? "0 0 0 3px rgba(239, 68, 68, 0.1)"
                            : state.isFocused
                            ? "0 0 0 3px rgba(196, 76, 107, 0.1)"
                            : "none",
                          "&:hover": {
                            border: errors.courseId
                              ? "2px solid #ef4444"
                              : "1px solid #c44c6b",
                          },
                          minHeight: "44px",
                          backgroundColor: "white",
                          cursor: "pointer",
                        }),
                        option: (provided: any, state: any) => ({
                          ...provided,
                          backgroundColor: state.isSelected
                            ? "#c44c6b"
                            : state.isFocused
                            ? "#f3f4f6"
                            : "white",
                          color: state.isSelected ? "white" : "#374151",
                          "&:hover": {
                            backgroundColor: state.isSelected
                              ? "#ad445f"
                              : "#f3f4f6",
                          },
                          padding: "10px 12px",
                          cursor: "pointer",
                        }),
                        menu: (provided: any) => ({
                          ...provided,
                          zIndex: 9999,
                          borderRadius: "8px",
                          boxShadow:
                            "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                        }),
                        placeholder: (provided: any) => ({
                          ...provided,
                          color: "#9ca3af",
                        }),
                      }}
                    />
                    {errors.courseId && (
                      <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                        <span>⚠️</span> {errors.courseId}
                      </p>
                    )}
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Header Section */}
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 rounded-lg flex items-center justify-center">
                  <Bell className="w-4 h-4 text-[#c44c6b]" />
                </div>
                <Label className="text-base font-semibold text-gray-900">
                  معلومات الإشعار
                </Label>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="header"
                  className="text-sm font-medium text-gray-700"
                >
                  العنوان *
                </Label>
                <Input
                  id="header"
                  value={formData.header || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, header: e.target.value })
                  }
                  placeholder="مثال: إعلان مهم - تأجيل الدرس القادم"
                  className={`h-11 text-base ${
                    errors.header
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                  }`}
                  required
                />
                {errors.header && (
                  <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                    <span>⚠️</span> {errors.header}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Description Section */}
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-[#c44c6b]" />
                </div>
                <Label className="text-base font-semibold text-gray-900">
                  الوصف
                </Label>
              </div>
              <Textarea
                id="description"
                value={formData.description || ""}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="أدخل تفاصيل الإشعار..."
                rows={6}
                className={`border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b] resize-none ${
                  errors.description
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                    : ""
                }`}
                required
              />
              {errors.description && (
                <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                  <span>⚠️</span> {errors.description}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500">* الحقول المطلوبة</p>
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={loading}
                className="px-6 py-2.5 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all duration-200 font-medium"
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="px-8 py-2.5 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>جاري الإنشاء...</span>
                  </>
                ) : (
                  <>
                    <Bell className="w-4 h-4" />
                    <span>إنشاء الإشعار</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

