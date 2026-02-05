"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Voucher } from "@/types/voucher";
import { BookOpen, X, DollarSign } from "lucide-react";
import { formatMoney } from "@/components/helpers/formatMoney";
import { Button } from "@/components/ui/button";

interface VoucherCoursesModalProps {
  isOpen: boolean;
  onClose: () => void;
  voucher: Voucher | null;
}

export default function VoucherCoursesModal({
  isOpen,
  onClose,
  voucher,
}: VoucherCoursesModalProps) {
  if (!voucher) return null;

  const courses = voucher.voucherCourses || [];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        closeButton={false}
        className="sm:max-w-3xl max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <DialogHeader className="pb-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#c44c6b] to-[#ad445f] rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold text-gray-900">
                  دورات الكوبون: {voucher.name}
                </DialogTitle>
                <DialogDescription className="text-gray-600 mt-1">
                  <span className="font-mono text-sm">{voucher.code}</span> -{" "}
                  {courses.length} دورة
                </DialogDescription>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </DialogHeader>

        <div className="mt-6">
          {courses.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد دورات مرتبطة بهذا الكوبون</p>
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="font-semibold text-gray-900">
                        #
                      </TableHead>
                      <TableHead className="font-semibold text-gray-900">
                        اسم الدورة
                      </TableHead>
                      <TableHead className="font-semibold text-gray-900">
                        السعر
                      </TableHead>
                      <TableHead className="font-semibold text-gray-900">
                        الخصم
                      </TableHead>
                      <TableHead className="font-semibold text-gray-900">
                        السعر بعد الخصم
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {courses.map((vc, index) => {
                      const course = vc.course;
                      const originalPrice = course?.price || 0;
                      let discountAmount = 0;
                      let finalPrice = originalPrice;

                      if (voucher.discountType === "PERCENTAGE") {
                        discountAmount =
                          (originalPrice * voucher.discountValue) / 100;
                        if (
                          voucher.maxDiscount &&
                          discountAmount > voucher.maxDiscount
                        ) {
                          discountAmount = voucher.maxDiscount;
                        }
                        finalPrice = originalPrice - discountAmount;
                      } else {
                        discountAmount = Math.min(
                          voucher.discountValue,
                          originalPrice
                        );
                        finalPrice = originalPrice - discountAmount;
                      }

                      return (
                        <TableRow
                          key={vc.id}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <TableCell>
                            <span className="text-gray-600 font-medium">
                              {index + 1}
                            </span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <BookOpen className="w-4 h-4 text-gray-400" />
                              <span className="font-medium text-gray-900">
                                {course?.title || "دورة غير معروفة"}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4 text-gray-400" />
                              <span className="text-gray-900">
                                {formatMoney(originalPrice)} ر.س
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                voucher.discountType === "PERCENTAGE"
                                  ? "bg-purple-100 text-purple-700 border-purple-200"
                                  : "bg-blue-100 text-blue-700 border-blue-200"
                              }
                            >
                              {voucher.discountType === "PERCENTAGE"
                                ? `${voucher.discountValue}%`
                                : `${formatMoney(voucher.discountValue)} ر.س`}
                            </Badge>
                            <div className="text-xs text-gray-500 mt-1">
                              {formatMoney(discountAmount)} ر.س
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <span className="font-semibold text-green-600">
                                {formatMoney(finalPrice)} ر.س
                              </span>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}

          {/* Summary */}
          {courses.length > 0 && (
            <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-600 mb-1">
                    إجمالي الدورات
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    {courses.length} دورة
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">نوع الخصم</div>
                  <div className="text-lg font-bold text-gray-900">
                    {voucher.discountType === "PERCENTAGE"
                      ? "نسبة مئوية"
                      : "مبلغ ثابت"}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
