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
import { CreateVoucherData } from "@/types/voucher";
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
} from "lucide-react";
import Select from "react-select";

interface CreateVoucherModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (data: CreateVoucherData) => Promise<void>;
  loading?: boolean;
}

export default function CreateVoucherModal({
  isOpen,
  onClose,
  onCreate,
  loading = false,
}: CreateVoucherModalProps) {
  const [formData, setFormData] = useState<CreateVoucherData>({
    code: "",
    name: "",
    description: "",
    discountType: "PERCENTAGE",
    discountValue: 0,
    maxDiscount: undefined,
    minOrderAmount: undefined,
    maxUsage: undefined,
    validFrom: new Date().toISOString().split("T")[0] + "T00:00:00Z",
    validUntil: "",
    voucherType: "SPECIFIC_COURSES",
    courseIds: undefined,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [courses, setCourses] = useState<Course[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(false);
  const [selectedCourses, setSelectedCourses] = useState<
    { value: string; label: string }[]
  >([]);

  // Fetch courses when modal opens or when SPECIFIC_COURSES is selected
  useEffect(() => {
    const fetchCourses = async () => {
      if (
        isOpen &&
        formData.voucherType === "SPECIFIC_COURSES" &&
        courses.length === 0
      ) {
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
  }, [isOpen, formData.voucherType]);

  useEffect(() => {
    if (!isOpen) {
      // Reset form when modal closes
      setFormData({
        code: "",
        name: "",
        description: "",
        discountType: "PERCENTAGE",
        discountValue: 0,
        maxDiscount: undefined,
        minOrderAmount: undefined,
        maxUsage: undefined,
        validFrom: new Date().toISOString().split("T")[0] + "T00:00:00Z",
        validUntil: "",
        voucherType: "SPECIFIC_COURSES",
        courseIds: undefined,
      });
      setErrors({});
      setSelectedCourses([]);
      setCourses([]);
    }
  }, [isOpen]);

  // Update courseIds when selectedCourses changes
  useEffect(() => {
    if (formData.voucherType === "SPECIFIC_COURSES") {
      setFormData((prev) => ({
        ...prev,
        courseIds: selectedCourses.map((course) => course.value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        courseIds: undefined,
      }));
    }
  }, [selectedCourses, formData.voucherType]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name || !formData.name.trim()) {
      newErrors.name = "اسم الكوبون مطلوب";
    }

    if (!formData.discountValue || formData.discountValue <= 0) {
      newErrors.discountValue = "قيمة الخصم مطلوبة ويجب أن تكون أكبر من صفر";
    }

    if (
      formData.discountType === "PERCENTAGE" &&
      formData.discountValue > 100
    ) {
      newErrors.discountValue = "نسبة الخصم لا يمكن أن تكون أكثر من 100%";
    }

    if (formData.minOrderAmount && formData.minOrderAmount < 0) {
      newErrors.minOrderAmount =
        "الحد الأدنى للشراء يجب أن يكون أكبر من أو يساوي صفر";
    }

    if (formData.maxDiscount && formData.maxDiscount < 0) {
      newErrors.maxDiscount =
        "الحد الأقصى للخصم يجب أن يكون أكبر من أو يساوي صفر";
    }

    if (!formData.validFrom) {
      newErrors.validFrom = "تاريخ البداية مطلوب";
    }

    if (!formData.validUntil) {
      newErrors.validUntil = "تاريخ النهاية مطلوب";
    }

    if (formData.validFrom && formData.validUntil) {
      const start = new Date(formData.validFrom);
      const end = new Date(formData.validUntil);
      if (end <= start) {
        newErrors.validUntil = "تاريخ النهاية يجب أن يكون بعد تاريخ البداية";
      }
    }

    if (formData.maxUsage && formData.maxUsage < 1) {
      newErrors.maxUsage = "حد الاستخدام يجب أن يكون على الأقل 1";
    }

    // Validate courses selection
    if (formData.voucherType === "SPECIFIC_COURSES") {
      if (!formData.courseIds || formData.courseIds.length === 0) {
        newErrors.courseIds = "يجب اختيار دورات محددة على الأقل";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Convert date strings to ISO datetime format
    const validFromISO = formData.validFrom.includes("T")
      ? formData.validFrom
      : new Date(formData.validFrom + "T00:00:00").toISOString();

    const validUntilISO = formData.validUntil.includes("T")
      ? formData.validUntil
      : new Date(formData.validUntil + "T23:59:59").toISOString();

    const submitData: CreateVoucherData = {
      ...formData,
      code: formData.code?.trim() || undefined,
      name: formData.name.trim(),
      description: formData.description?.trim() || undefined,
      maxDiscount:
        formData.maxDiscount && formData.maxDiscount > 0
          ? formData.maxDiscount
          : undefined,
      minOrderAmount:
        formData.minOrderAmount && formData.minOrderAmount > 0
          ? formData.minOrderAmount
          : undefined,
      maxUsage:
        formData.maxUsage && formData.maxUsage > 0
          ? formData.maxUsage
          : undefined,
      validFrom: validFromISO,
      validUntil: validUntilISO,
      courseIds:
        formData.voucherType === "SPECIFIC_COURSES"
          ? formData.courseIds && formData.courseIds.length > 0
            ? formData.courseIds
            : undefined
          : undefined,
    };

    await onCreate(submitData);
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
              <Ticket className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold text-gray-900 mb-1">
                إنشاء كوبون خصم جديد
              </DialogTitle>
              <DialogDescription className="text-gray-600 text-sm">
                قم بملء المعلومات أدناه لإنشاء كوبون خصم جديد
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Code & Name Section */}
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

              {/* Name Field */}
              <div className="space-y-2">
                <Label
                  htmlFor="name"
                  className="text-sm font-medium text-gray-700"
                >
                  اسم الكوبون *
                </Label>
                <Input
                  id="name"
                  value={formData.name || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="مثال: خصم الصيف 2024"
                  className={`h-11 text-base ${
                    errors.name
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                  }`}
                  required
                />
                {errors.name && (
                  <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                    <span>⚠️</span> {errors.name}
                  </p>
                )}
              </div>

              {/* Code Field */}
              <div className="space-y-2">
                <Label
                  htmlFor="code"
                  className="text-sm font-medium text-gray-700"
                >
                  كود الكوبون
                  <span className="text-gray-400 font-normal mr-1">
                    (اختياري)
                  </span>
                </Label>
                <Input
                  id="code"
                  value={formData.code || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      code: e.target.value.toUpperCase(),
                    })
                  }
                  placeholder="مثال: SUMMER2024"
                  className={`h-11 text-base font-mono ${
                    errors.code
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                  }`}
                />
                {errors.code && (
                  <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                    <span>⚠️</span> {errors.code}
                  </p>
                )}
                <p className="text-gray-500 text-xs flex items-center gap-1">
                  <span>💡</span> اتركه فارغاً لإنشاء كود تلقائي تلقائياً
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Discount Type & Value Section */}
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-5 space-y-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 rounded-lg flex items-center justify-center">
                  {formData.discountType === "PERCENTAGE" ? (
                    <Percent className="w-4 h-4 text-[#c44c6b]" />
                  ) : (
                    <DollarSign className="w-4 h-4 text-[#c44c6b]" />
                  )}
                </div>
                <Label className="text-base font-semibold text-gray-900">
                  نوع وقيمة الخصم
                </Label>
              </div>

              {/* Type Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-medium text-gray-700">
                  نوع الخصم
                </Label>
                <RadioGroup
                  value={formData.discountType}
                  onValueChange={(value: "PERCENTAGE" | "FIXED_AMOUNT") =>
                    setFormData({ ...formData, discountType: value })
                  }
                  className="grid grid-cols-2 gap-4"
                >
                  <label
                    htmlFor="percentage"
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      formData.discountType === "PERCENTAGE"
                        ? "border-[#c44c6b] bg-gradient-to-br from-[#c44c6b]/5 to-[#ad445f]/5"
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    }`}
                  >
                    <RadioGroupItem
                      value="PERCENTAGE"
                      id="percentage"
                      className="ml-auto"
                    />
                    <div className="flex items-center gap-2">
                      <Percent
                        className={`w-5 h-5 ${
                          formData.discountType === "PERCENTAGE"
                            ? "text-[#c44c6b]"
                            : "text-gray-400"
                        }`}
                      />
                      <span
                        className={`font-medium ${
                          formData.discountType === "PERCENTAGE"
                            ? "text-[#c44c6b]"
                            : "text-gray-700"
                        }`}
                      >
                        نسبة مئوية
                      </span>
                    </div>
                  </label>
                  <label
                    htmlFor="fixed"
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      formData.discountType === "FIXED_AMOUNT"
                        ? "border-[#c44c6b] bg-gradient-to-br from-[#c44c6b]/5 to-[#ad445f]/5"
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    }`}
                  >
                    <RadioGroupItem
                      value="FIXED_AMOUNT"
                      id="fixed"
                      className="ml-auto"
                    />
                    <div className="flex items-center gap-2">
                      <DollarSign
                        className={`w-5 h-5 ${
                          formData.discountType === "FIXED_AMOUNT"
                            ? "text-[#c44c6b]"
                            : "text-gray-400"
                        }`}
                      />
                      <span
                        className={`font-medium ${
                          formData.discountType === "FIXED_AMOUNT"
                            ? "text-[#c44c6b]"
                            : "text-gray-700"
                        }`}
                      >
                        مبلغ ثابت
                      </span>
                    </div>
                  </label>
                </RadioGroup>
              </div>

              {/* Value Input */}
              <div className="space-y-2">
                <Label
                  htmlFor="discountValue"
                  className="text-sm font-medium text-gray-700"
                >
                  قيمة الخصم{" "}
                  {formData.discountType === "PERCENTAGE" ? "(%)" : "(ريال)"} *
                </Label>
                <div className="relative">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    {formData.discountType === "PERCENTAGE" ? (
                      <Percent className="w-5 h-5 text-gray-400" />
                    ) : (
                      <DollarSign className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  <Input
                    id="discountValue"
                    type="number"
                    min="0"
                    max={
                      formData.discountType === "PERCENTAGE" ? "100" : undefined
                    }
                    step={formData.discountType === "PERCENTAGE" ? "1" : "0.01"}
                    value={formData.discountValue || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        discountValue: parseFloat(e.target.value) || 0,
                      })
                    }
                    className={`h-11 pr-12 text-base ${
                      errors.discountValue
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                    }`}
                    required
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
                    htmlFor="minOrderAmount"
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
                      id="minOrderAmount"
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.minOrderAmount || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          minOrderAmount:
                            parseFloat(e.target.value) || undefined,
                        })
                      }
                      placeholder="0"
                      className={`h-11 pr-12 ${
                        errors.minOrderAmount
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                      }`}
                    />
                  </div>
                  {errors.minOrderAmount && (
                    <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                      <span>⚠️</span> {errors.minOrderAmount}
                    </p>
                  )}
                  <p className="text-gray-500 text-xs">
                    الحد الأدنى لمبلغ الشراء لاستخدام الكوبون
                  </p>
                </div>

                {/* Max Discount (for percentage discounts) */}
                {formData.discountType === "PERCENTAGE" && (
                  <div className="space-y-2">
                    <Label
                      htmlFor="maxDiscount"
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
                        id="maxDiscount"
                        type="number"
                        min="0"
                        step="0.01"
                        value={formData.maxDiscount || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            maxDiscount:
                              parseFloat(e.target.value) || undefined,
                          })
                        }
                        placeholder="لا يوجد حد أقصى"
                        className={`h-11 pr-12 ${
                          errors.maxDiscount
                            ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                            : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                        }`}
                      />
                    </div>
                    {errors.maxDiscount && (
                      <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                        <span>⚠️</span> {errors.maxDiscount}
                      </p>
                    )}
                    <p className="text-gray-500 text-xs">
                      الحد الأقصى لمبلغ الخصم (مفيد للخصومات المئوية)
                    </p>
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
                    htmlFor="validFrom"
                    className="text-sm font-medium text-gray-700"
                  >
                    تاريخ البداية *
                  </Label>
                  <Input
                    id="validFrom"
                    type="date"
                    value={
                      formData.validFrom ? formData.validFrom.split("T")[0] : ""
                    }
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        validFrom: e.target.value + "T00:00:00Z",
                      })
                    }
                    className={`h-11 text-base ${
                      errors.validFrom
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                    }`}
                    required
                  />
                  {errors.validFrom && (
                    <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                      <span>⚠️</span> {errors.validFrom}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="validUntil"
                    className="text-sm font-medium text-gray-700"
                  >
                    تاريخ النهاية *
                  </Label>
                  <Input
                    id="validUntil"
                    type="date"
                    value={
                      formData.validUntil
                        ? formData.validUntil.split("T")[0]
                        : ""
                    }
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        validUntil: e.target.value + "T23:59:59Z",
                      })
                    }
                    min={
                      formData.validFrom
                        ? formData.validFrom.split("T")[0]
                        : undefined
                    }
                    className={`h-11 text-base ${
                      errors.validUntil
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                    }`}
                    required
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

          {/* Usage & Applicability Section */}
          <Card className="border-gray-200 shadow-sm">
            <CardContent className="p-5 space-y-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-[#c44c6b]" />
                </div>
                <Label className="text-base font-semibold text-gray-900">
                  الاستخدام والتطبيق
                </Label>
              </div>

              {/* Usage Limit */}
              <div className="space-y-2">
                <Label
                  htmlFor="maxUsage"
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
                    id="maxUsage"
                    type="number"
                    min="1"
                    value={formData.maxUsage || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        maxUsage: parseInt(e.target.value) || undefined,
                      })
                    }
                    placeholder="لا يوجد حد"
                    className={`h-11 pr-12 ${
                      errors.maxUsage
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b]"
                    }`}
                  />
                </div>
                {errors.maxUsage && (
                  <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                    <span>⚠️</span> {errors.maxUsage}
                  </p>
                )}
                <p className="text-gray-500 text-xs">
                  عدد المرات التي يمكن استخدام الكوبون فيها (اتركه فارغاً
                  لاستخدام غير محدود)
                </p>
              </div>

              {/* Applicable To */}
              <div className="space-y-4">
                <Label className="text-sm font-medium text-gray-700">
                  ينطبق على
                </Label>
                <RadioGroup
                  value={formData.voucherType || "SPECIFIC_COURSES"}
                  onValueChange={(
                    value: "ALL_COURSES" | "SPECIFIC_COURSES"
                  ) => {
                    setFormData({
                      ...formData,
                      voucherType: value,
                      courseIds:
                        value !== "SPECIFIC_COURSES"
                          ? undefined
                          : formData.courseIds,
                    });
                    if (value !== "SPECIFIC_COURSES") {
                      setSelectedCourses([]);
                    }
                  }}
                  className="space-y-2"
                >
                  <label
                    htmlFor="specific"
                    className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      formData.voucherType === "SPECIFIC_COURSES"
                        ? "border-[#c44c6b] bg-gradient-to-br from-[#c44c6b]/5 to-[#ad445f]/5"
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    }`}
                  >
                    <RadioGroupItem
                      value="SPECIFIC_COURSES"
                      id="specific"
                      className="ml-auto"
                    />
                    <span
                      className={`font-medium ${
                        formData.voucherType === "SPECIFIC_COURSES"
                          ? "text-[#c44c6b]"
                          : "text-gray-700"
                      }`}
                    >
                      دورات محددة
                    </span>
                  </label>
                </RadioGroup>

                {/* Courses Dropdown - Show when SPECIFIC_COURSES is selected */}
                {formData.voucherType === "SPECIFIC_COURSES" && (
                  <div className="space-y-3 mt-4 pt-4 border-t border-gray-200">
                    <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#c44c6b]" />
                      اختر الدورات المحددة *
                    </Label>
                    {errors.courseIds && (
                      <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                        <span>⚠️</span> {errors.courseIds}
                      </p>
                    )}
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
                          isMulti
                          value={selectedCourses}
                          onChange={(selected) => {
                            const selectedArray = selected as {
                              value: string;
                              label: string;
                            }[];
                            setSelectedCourses(selectedArray || []);
                            if (
                              errors.courseIds &&
                              selectedArray &&
                              selectedArray.length > 0
                            ) {
                              setErrors((prev) => {
                                const newErrors = { ...prev };
                                delete newErrors.courseIds;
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
                          isLoading={coursesLoading}
                          noOptionsMessage={() => <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد دورات متاحة</span>}
                          loadingMessage={() => <span className="font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري التحميل...</span>}
                          className="text-right"
                          styles={{
                            control: (provided: any, state: any) => ({
                              ...provided,
                              border: errors.courseIds
                                ? "2px solid #ef4444"
                                : state.isFocused
                                ? "2px solid #c44c6b"
                                : "1px solid #d1d5db",
                              borderRadius: "8px",
                              boxShadow: errors.courseIds
                                ? "0 0 0 3px rgba(239, 68, 68, 0.1)"
                                : state.isFocused
                                ? "0 0 0 3px rgba(196, 76, 107, 0.1)"
                                : "none",
                              "&:hover": {
                                border: errors.courseIds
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
                <Label
                  htmlFor="description"
                  className="text-base font-semibold text-gray-900"
                >
                  الوصف والملاحظات
                  <span className="text-gray-400 font-normal mr-1 text-sm">
                    (اختياري)
                  </span>
                </Label>
              </div>
              <Textarea
                id="description"
                value={formData.description || ""}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="أدخل وصف الكوبون أو أي ملاحظات إضافية..."
                rows={4}
                className="border-gray-300 focus:border-[#c44c6b] focus:ring-[#c44c6b] resize-none"
              />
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
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>جاري الإنشاء...</span>
                  </>
                ) : (
                  <>
                    <Ticket className="w-4 h-4" />
                    <span>إنشاء الكوبون</span>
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
