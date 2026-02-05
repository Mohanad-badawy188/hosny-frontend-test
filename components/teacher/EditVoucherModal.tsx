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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { UpdateVoucherData, Voucher, DiscountType } from "@/types/voucher";
import { getMyCourses } from "@/server-actions/teacher";
import { Course } from "@/types/course";
import {
  Ticket,
  Percent,
  DollarSign,
  Calendar,
  Users,
  Target,
  FileText,
  Sparkles,
  X,
  BookOpen,
  Loader2,
} from "lucide-react";
import Select from "react-select";

interface EditVoucherModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (voucherId: string, data: UpdateVoucherData) => Promise<void>;
  voucher: Voucher | null;
  loading?: boolean;
}

export default function EditVoucherModal({
  isOpen,
  onClose,
  onUpdate,
  voucher,
  loading = false,
}: EditVoucherModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoadingCourses, setIsLoadingCourses] = useState(false);

  // Form fields
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [discountValue, setDiscountValue] = useState("");
  const [maxDiscount, setMaxDiscount] = useState("");
  const [minOrderAmount, setMinOrderAmount] = useState("");
  const [maxUsage, setMaxUsage] = useState("");
  const [validFrom, setValidFrom] = useState("");
  const [validUntil, setValidUntil] = useState("");
  const [selectedCourses, setSelectedCourses] = useState<
    { value: string; label: string }[]
  >([]);

  // Errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen && voucher) {
      // Initialize form with voucher data
      setName(voucher.name);
      setDescription(voucher.description || "");
      setDiscountValue(voucher.discountValue.toString());
      setMaxDiscount(voucher.maxDiscount?.toString() || "");
      setMinOrderAmount(voucher.minOrderAmount?.toString() || "");
      setMaxUsage(voucher.maxUsage?.toString() || "");
      setValidFrom(voucher.validFrom.split("T")[0]);
      setValidUntil(voucher.validUntil.split("T")[0]);
      // Initialize selected courses from voucher courses if available
      if (voucher.voucherCourses && voucher.voucherCourses.length > 0) {
        setSelectedCourses(
          voucher.voucherCourses
            .filter((vc) => vc.course)
            .map((vc) => ({
              value: vc.courseId,
              label: vc.course?.title || "دورة غير معروفة",
            }))
        );
      } else {
        setSelectedCourses([]);
      }
      setErrors({});
    }
    if (isOpen && voucher?.voucherType === "SPECIFIC_COURSES") {
      loadCourses();
    }
  }, [isOpen, voucher]);

  const loadCourses = async () => {
    try {
      setIsLoadingCourses(true);
      const response = await getMyCourses({ status: "ALL", limit: 100 });
      setCourses(response.courses);
    } catch (error) {
      console.error("Error loading courses:", error);
    } finally {
      setIsLoadingCourses(false);
    }
  };

  const resetForm = () => {
    if (voucher) {
      setName(voucher.name);
      setDescription(voucher.description || "");
      setDiscountValue(voucher.discountValue.toString());
      setMaxDiscount(voucher.maxDiscount?.toString() || "");
      setMinOrderAmount(voucher.minOrderAmount?.toString() || "");
      setMaxUsage(voucher.maxUsage?.toString() || "");
      setValidFrom(voucher.validFrom.split("T")[0]);
      setValidUntil(voucher.validUntil.split("T")[0]);
      // Reset selected courses
      if (voucher.voucherCourses && voucher.voucherCourses.length > 0) {
        setSelectedCourses(
          voucher.voucherCourses
            .filter((vc) => vc.course)
            .map((vc) => ({
              value: vc.courseId,
              label: vc.course?.title || "دورة غير معروفة",
            }))
        );
      } else {
        setSelectedCourses([]);
      }
    }
    setErrors({});
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = "اسم الكوبون مطلوب";
    }

    if (!discountValue || parseFloat(discountValue) <= 0) {
      newErrors.discountValue = "قيمة الخصم مطلوبة ويجب أن تكون أكبر من صفر";
    } else if (
      voucher?.discountType === "PERCENTAGE" &&
      parseFloat(discountValue) > 100
    ) {
      newErrors.discountValue = "نسبة الخصم لا يمكن أن تتجاوز 100%";
    }

    if (
      voucher?.discountType === "PERCENTAGE" &&
      maxDiscount &&
      parseFloat(maxDiscount) <= 0
    ) {
      newErrors.maxDiscount = "الحد الأقصى للخصم يجب أن يكون أكبر من صفر";
    }

    if (minOrderAmount && parseFloat(minOrderAmount) < 0) {
      newErrors.minOrderAmount =
        "الحد الأدنى للطلب يجب أن يكون أكبر من أو يساوي صفر";
    }

    if (maxUsage && parseFloat(maxUsage) <= 0) {
      newErrors.maxUsage = "الحد الأقصى للاستخدام يجب أن يكون أكبر من صفر";
    }

    if (!validFrom) {
      newErrors.validFrom = "تاريخ البداية مطلوب";
    }

    if (!validUntil) {
      newErrors.validUntil = "تاريخ النهاية مطلوب";
    } else if (validFrom && new Date(validUntil) <= new Date(validFrom)) {
      newErrors.validUntil = "تاريخ النهاية يجب أن يكون بعد تاريخ البداية";
    }

    if (
      voucher?.voucherType === "SPECIFIC_COURSES" &&
      selectedCourses.length === 0
    ) {
      newErrors.courses = "يجب اختيار دورة واحدة على الأقل";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!voucher || !validateForm()) {
      return;
    }

    try {
      setIsSubmitting(true);

      const updateData: UpdateVoucherData = {
        name: name.trim(),
        description: description.trim() || undefined,
        discountValue: parseFloat(discountValue),
        maxDiscount: maxDiscount ? parseFloat(maxDiscount) : undefined,
        minOrderAmount: minOrderAmount ? parseFloat(minOrderAmount) : undefined,
        maxUsage: maxUsage ? parseInt(maxUsage) : undefined,
        validFrom: new Date(validFrom).toISOString(),
        validUntil: new Date(validUntil).toISOString(),
      };

      // Only include courseIds if it's SPECIFIC_COURSES and courses are selected
      if (voucher.voucherType === "SPECIFIC_COURSES") {
        updateData.courseIds = selectedCourses.map((course) => course.value);
      }

      await onUpdate(voucher.id, updateData);
    } catch (error) {
      console.error("Error updating voucher:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Load courses when modal opens and update selected courses with full course data
  useEffect(() => {
    if (isOpen && voucher?.voucherType === "SPECIFIC_COURSES") {
      loadCourses();
    }
  }, [isOpen, voucher]);

  // Update selected courses when courses are loaded (only if not already set)
  useEffect(() => {
    if (
      courses.length > 0 &&
      voucher?.voucherCourses &&
      voucher.voucherCourses.length > 0 &&
      selectedCourses.length === 0
    ) {
      const courseIds = voucher.voucherCourses.map((vc) => vc.courseId);
      const updatedSelected = courses
        .filter((course) => courseIds.includes(course.id))
        .map((course) => ({
          value: course.id,
          label: course.title,
        }));
      if (updatedSelected.length > 0) {
        setSelectedCourses(updatedSelected);
      }
    }
  }, [courses, voucher, selectedCourses.length]);

  if (!isOpen || !voucher) return null;

  // Don't allow editing inactive vouchers
  if (voucher.status === "INACTIVE") {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[500px]" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-gray-900">
              لا يمكن تعديل الكوبون
            </DialogTitle>
            <DialogDescription className="text-gray-600 mt-2">
              لا يمكن تعديل الكوبون غير النشط. يرجى تفعيل الكوبون أولاً.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end mt-6">
            <Button onClick={onClose} variant="outline">
              إغلاق
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-[700px] max-h-[95vh] overflow-y-auto"
        dir="rtl"
      >
        <DialogHeader className="pb-4 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-[#c44c6b] to-[#ad445f] rounded-xl flex items-center justify-center shadow-lg">
              <Ticket className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold text-gray-900 mb-1">
                تعديل الكوبون
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-sm">
                <span className="font-mono">{voucher.code}</span> - {voucher.name}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Name Section */}
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#c44c6b]" />
                </div>
                <Label className="text-base font-semibold text-gray-900">
                  معلومات الكوبون
                </Label>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-name" className="text-sm font-medium text-gray-700">
                  اسم الكوبون *
                </Label>
                <Input
                  id="edit-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="اسم الكوبون"
                  className={`h-11 text-base ${
                    errors.name
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                  }`}
                  required
                  disabled={isSubmitting}
                />
                {errors.name && (
                  <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                    <span>⚠️</span> {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="edit-description"
                  className="text-sm font-medium text-gray-700"
                >
                  الوصف
                  <span className="text-gray-400 font-normal mr-1">(اختياري)</span>
                </Label>
                <Textarea
                  id="edit-description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="وصف الكوبون..."
                  rows={3}
                  disabled={isSubmitting}
                />
              </div>
            </CardContent>
          </Card>

          {/* Discount Value Section */}
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-5 space-y-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 rounded-lg flex items-center justify-center">
                  {voucher.discountType === "PERCENTAGE" ? (
                    <Percent className="w-4 h-4 text-[#c44c6b]" />
                  ) : (
                    <DollarSign className="w-4 h-4 text-[#c44c6b]" />
                  )}
                </div>
                <Label className="text-base font-semibold text-gray-900">
                  قيمة الخصم ({voucher.discountType === "PERCENTAGE" ? "%" : "ريال"})
                </Label>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="edit-discountValue"
                  className="text-sm font-medium text-gray-700"
                >
                  قيمة الخصم *
                </Label>
                <div className="relative">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    {voucher.discountType === "PERCENTAGE" ? (
                      <Percent className="w-5 h-5 text-gray-400" />
                    ) : (
                      <DollarSign className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  <Input
                    id="edit-discountValue"
                    type="number"
                    min="0"
                    max={voucher.discountType === "PERCENTAGE" ? "100" : undefined}
                    step={voucher.discountType === "PERCENTAGE" ? "1" : "0.01"}
                    value={discountValue}
                    onChange={(e) => setDiscountValue(e.target.value)}
                    className={`h-11 pr-12 text-base ${
                      errors.discountValue
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                    }`}
                    required
                    disabled={isSubmitting}
                  />
                </div>
                {errors.discountValue && (
                  <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                    <span>⚠️</span> {errors.discountValue}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Limits Section */}
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 rounded-lg flex items-center justify-center">
                  <Target className="w-4 h-4 text-[#c44c6b]" />
                </div>
                <Label className="text-base font-semibold text-gray-900">
                  الحدود والقيود
                </Label>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {/* Min Order Amount */}
                <div className="space-y-2">
                  <Label
                    htmlFor="edit-minOrderAmount"
                    className="text-sm font-medium text-gray-700"
                  >
                    الحد الأدنى للشراء (ريال)
                    <span className="text-gray-400 font-normal mr-1">
                      (اختياري)
                    </span>
                  </Label>
                  <div className="relative">
                    <DollarSign className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="edit-minOrderAmount"
                      type="number"
                      min="0"
                      step="0.01"
                      value={minOrderAmount}
                      onChange={(e) => setMinOrderAmount(e.target.value)}
                      placeholder="0"
                      className={`h-11 pr-12 ${
                        errors.minOrderAmount
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                      }`}
                      disabled={isSubmitting}
                    />
                  </div>
                  {errors.minOrderAmount && (
                    <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                      <span>⚠️</span> {errors.minOrderAmount}
                    </p>
                  )}
                </div>

                {/* Max Discount (for percentage discounts) */}
                {voucher.discountType === "PERCENTAGE" && (
                  <div className="space-y-2">
                    <Label
                      htmlFor="edit-maxDiscount"
                      className="text-sm font-medium text-gray-700"
                    >
                      الحد الأقصى للخصم (ريال)
                      <span className="text-gray-400 font-normal mr-1">
                        (اختياري)
                      </span>
                    </Label>
                    <div className="relative">
                      <DollarSign className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="edit-maxDiscount"
                        type="number"
                        min="0"
                        step="0.01"
                        value={maxDiscount}
                        onChange={(e) => setMaxDiscount(e.target.value)}
                        placeholder="لا يوجد حد أقصى"
                        className={`h-11 pr-12 ${
                          errors.maxDiscount
                            ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                            : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                        }`}
                        disabled={isSubmitting}
                      />
                    </div>
                    {errors.maxDiscount && (
                      <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                        <span>⚠️</span> {errors.maxDiscount}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Date Range Section */}
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 rounded-lg flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-[#c44c6b]" />
                </div>
                <Label className="text-base font-semibold text-gray-900">
                  فترة الصلاحية
                </Label>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="edit-validFrom"
                    className="text-sm font-medium text-gray-700"
                  >
                    تاريخ البداية *
                  </Label>
                  <Input
                    id="edit-validFrom"
                    type="date"
                    value={validFrom}
                    onChange={(e) => setValidFrom(e.target.value)}
                    className={`h-11 text-base ${
                      errors.validFrom
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                    }`}
                    required
                    disabled={isSubmitting}
                  />
                  {errors.validFrom && (
                    <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                      <span>⚠️</span> {errors.validFrom}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="edit-validUntil"
                    className="text-sm font-medium text-gray-700"
                  >
                    تاريخ النهاية *
                  </Label>
                  <Input
                    id="edit-validUntil"
                    type="date"
                    value={validUntil}
                    onChange={(e) => setValidUntil(e.target.value)}
                    min={validFrom}
                    className={`h-11 text-base ${
                      errors.validUntil
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                    }`}
                    required
                    disabled={isSubmitting}
                  />
                  {errors.validUntil && (
                    <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                      <span>⚠️</span> {errors.validUntil}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Usage & Status Section */}
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-5 space-y-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-[#c44c6b]" />
                </div>
                <Label className="text-base font-semibold text-gray-900">
                  الاستخدام
                </Label>
              </div>

              {/* Usage Limit */}
              <div className="space-y-2">
                <Label
                  htmlFor="edit-maxUsage"
                  className="text-sm font-medium text-gray-700"
                >
                  حد الاستخدام
                  <span className="text-gray-400 font-normal mr-1">
                    (اختياري)
                  </span>
                </Label>
                <div className="relative">
                  <Users className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="edit-maxUsage"
                    type="number"
                    min="1"
                    value={maxUsage}
                    onChange={(e) => setMaxUsage(e.target.value)}
                    placeholder="لا يوجد حد"
                    className={`h-11 pr-12 ${
                      errors.maxUsage
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                    }`}
                    disabled={isSubmitting}
                  />
                </div>
                {errors.maxUsage && (
                  <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                    <span>⚠️</span> {errors.maxUsage}
                  </p>
                )}
              </div>

            </CardContent>
          </Card>

          {/* Course Selection (only for SPECIFIC_COURSES) */}
          {voucher.voucherType === "SPECIFIC_COURSES" && (
            <Card className="border-gray-200 shadow-sm">
              <CardContent className="p-5 space-y-5">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-[#c44c6b]" />
                  </div>
                  <Label className="text-base font-semibold text-gray-900">
                    الدورات المحددة
                  </Label>
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#c44c6b]" />
                    اختر الدورات المحددة *
                  </Label>
                  {errors.courses && (
                    <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                      <span>⚠️</span> {errors.courses}
                    </p>
                  )}

                  {isLoadingCourses ? (
                    <div className="flex items-center justify-center py-4">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#c44c6b]"></div>
                      <span className="mr-3 text-gray-600 text-sm">
                        جاري تحميل الدورات...
                      </span>
                    </div>
                  ) : (
                    <>
                      <Select
                        isMulti
                        value={selectedCourses}
                        onChange={(selected) => {
                          const selectedArray = selected as {
                            value: string;
                            label: string;
                          }[];
                          setSelectedCourses(selectedArray || []);
                          if (
                            errors.courses &&
                            selectedArray &&
                            selectedArray.length > 0
                          ) {
                            setErrors((prev) => {
                              const newErrors = { ...prev };
                              delete newErrors.courses;
                              return newErrors;
                            });
                          }
                        }}
                        options={courses.map((course) => ({
                          value: course.id,
                          label: course.title,
                        }))}
                        placeholder="اختر الدورات..."
                        isSearchable
                        isClearable
                        isLoading={isLoadingCourses}
                        noOptionsMessage={() => <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد دورات متاحة</span>}
                        loadingMessage={() => <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري التحميل...</span>}
                        className="text-right"
                        styles={{
                          control: (provided: any, state: any) => ({
                            ...provided,
                            border: errors.courses
                              ? "2px solid #ef4444"
                              : state.isFocused
                              ? "2px solid #c44c6b"
                              : "1px solid #d1d5db",
                            borderRadius: "8px",
                            boxShadow: errors.courses
                              ? "0 0 0 3px rgba(239, 68, 68, 0.1)"
                              : state.isFocused
                              ? "0 0 0 3px rgba(196, 76, 107, 0.1)"
                              : "none",
                            "&:hover": {
                              border: errors.courses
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
                          multiValue: (provided: any) => ({
                            ...provided,
                            backgroundColor: "#f3f4f6",
                            borderRadius: "6px",
                          }),
                          multiValueLabel: (provided: any) => ({
                            ...provided,
                            color: "#374151",
                            fontWeight: "500",
                          }),
                          multiValueRemove: (provided: any) => ({
                            ...provided,
                            color: "#ef4444",
                            borderRadius: "0 6px 6px 0",
                            "&:hover": {
                              backgroundColor: "#fee2e2",
                              color: "#dc2626",
                            },
                          }),
                          placeholder: (provided: any) => ({
                            ...provided,
                            color: "#9ca3af",
                          }),
                        }}
                      />

                      {/* Selected Courses Display */}
                      {selectedCourses.length > 0 && (
                        <div className="space-y-2">
                          <Label className="text-xs font-medium text-gray-600">
                            الدورات المحددة ({selectedCourses.length})
                          </Label>
                          <div className="flex flex-wrap gap-2">
                            {selectedCourses.map((course) => (
                              <Badge
                                key={course.value}
                                className="bg-gradient-to-r from-[#c44c6b]/10 to-[#ad445f]/10 text-[#c44c6b] border border-[#c44c6b]/20 px-3 py-1.5 flex items-center gap-2"
                              >
                                <BookOpen className="w-3 h-3" />
                                <span className="text-sm font-medium">
                                  {course.label}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedCourses(
                                      selectedCourses.filter(
                                        (c) => c.value !== course.value
                                      )
                                    );
                                  }}
                                  className="hover:bg-[#c44c6b]/20 rounded-full p-0.5 transition-colors"
                                  disabled={isSubmitting}
                                >
                                  <X className="w-3 h-3 text-[#c44c6b]" />
                                </button>
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500">* الحقول المطلوبة</p>
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  onClose();
                  resetForm();
                }}
                disabled={isSubmitting || loading}
                className="px-6 py-2.5 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all duration-200 font-medium"
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || loading}
                className="px-8 py-2.5 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
              >
                {isSubmitting || loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>جاري التحديث...</span>
                  </>
                ) : (
                  <>
                    <Ticket className="w-4 h-4" />
                    <span>تحديث الكوبون</span>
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

