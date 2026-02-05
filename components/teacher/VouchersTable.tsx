"use client";

import { Voucher } from "@/types/voucher";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Trash2,
  Calendar,
  Users,
  Percent,
  DollarSign,
  Tag,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  BookOpen,
  Copy,
  Check,
  Edit,
  Power,
  PowerOff,
} from "lucide-react";
import { useState } from "react";
import { formatDate } from "@/components/helpers/formatDate";
import { formatMoney } from "@/components/helpers/formatMoney";
import VoucherCoursesModal from "./VoucherCoursesModal";

interface VouchersTableProps {
  vouchers: Voucher[];
  onDelete: (voucherId: string) => void;
  onEdit?: (voucher: Voucher) => void;
  onToggleStatus?: (voucher: Voucher) => void;
}

export default function VouchersTable({
  vouchers,
  onDelete,
  onEdit,
  onToggleStatus,
}: VouchersTableProps) {
  const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleShowCourses = (voucher: Voucher) => {
    setSelectedVoucher(voucher);
    setIsModalOpen(true);
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      toast.success(`تم نسخ الكود: ${code}`, {
        position: "top-center",
        autoClose: 2000,
      });
      setTimeout(() => {
        setCopiedCode(null);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy code:", error);
      toast.error("فشل نسخ الكود", {
        position: "top-center",
        autoClose: 2000,
      });
    }
  };

  const getStatusBadge = (voucher: Voucher) => {
    const isExpired = new Date(voucher.validUntil) < new Date();
    const isActive = voucher.status === "ACTIVE" && !isExpired;

    if (isExpired) {
      return (
        <Badge className="bg-gray-100 text-gray-600 hover:bg-gray-100">
          <Clock className="w-3 h-3 ml-1" />
          منتهية
        </Badge>
      );
    }
    if (voucher.status === "ACTIVE") {
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
          <CheckCircle2 className="w-3 h-3 ml-1" />
          نشطة
        </Badge>
      );
    }
    return (
      <Badge className="bg-gray-100 text-gray-600 hover:bg-gray-100">
        <XCircle className="w-3 h-3 ml-1" />
        غير نشطة
      </Badge>
    );
  };

  const getDiscountDisplay = (voucher: Voucher) => {
    if (voucher.discountType === "PERCENTAGE") {
      return (
        <div className="flex items-center gap-1">
          <Percent className="w-4 h-4 text-purple-500" />
          <span className="font-semibold text-purple-600">
            {voucher.discountValue}%
          </span>
          {voucher.maxDiscount && (
            <span className="text-xs text-gray-500 mr-1">
              (حد أقصى: {formatMoney(voucher.maxDiscount)} ر.س)
            </span>
          )}
        </div>
      );
    } else {
      return (
        <div className="flex items-center gap-1">
          <DollarSign className="w-4 h-4 text-purple-500" />
          <span className="font-semibold text-purple-600">
            {formatMoney(voucher.discountValue)} ر.س
          </span>
        </div>
      );
    }
  };

  if (vouchers.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
        <p className="text-gray-600 mb-4 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد كوبونات حتى الآن</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="font-semibold text-gray-900">
                الكود
              </TableHead>
              <TableHead className="font-semibold text-gray-900">
                الاسم
              </TableHead>
              <TableHead className="font-semibold text-gray-900">
                نوع الخصم
              </TableHead>
              <TableHead className="font-semibold text-gray-900">
                قيمة الخصم
              </TableHead>
              <TableHead className="font-semibold text-gray-900">
                فترة الصلاحية
              </TableHead>
              <TableHead className="font-semibold text-gray-900">
                الاستخدام
              </TableHead>
              <TableHead className="font-semibold text-gray-900">
                الحالة
              </TableHead>
              <TableHead className="font-semibold text-gray-900">
                الدورات
              </TableHead>
              <TableHead className="font-semibold text-gray-900 text-center">
                الإجراءات
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vouchers.map((voucher) => (
              <TableRow
                key={voucher.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-gray-400" />
                    <span className="font-mono font-semibold text-gray-900">
                      {voucher.code}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopyCode(voucher.code)}
                      className="h-7 w-7 p-0 hover:bg-gray-100"
                      title="نسخ الكود"
                    >
                      {copiedCode === voucher.code ? (
                        <Check className="w-3.5 h-3.5 text-green-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-gray-500" />
                      )}
                    </Button>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium text-gray-900">
                      {voucher.name}
                    </div>
                    {voucher.description && (
                      <div className="text-sm text-gray-500 mt-1">
                        {voucher.description}
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      voucher.discountType === "PERCENTAGE"
                        ? "border-purple-200 text-purple-700"
                        : "border-blue-200 text-blue-700"
                    }
                  >
                    {voucher.discountType === "PERCENTAGE"
                      ? "نسبة مئوية"
                      : "مبلغ ثابت"}
                  </Badge>
                </TableCell>
                <TableCell>{getDiscountDisplay(voucher)}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <div>
                      <div className="text-gray-900">
                        {formatDate(voucher.validFrom)}
                      </div>
                      <div className="text-gray-500 text-xs">
                        إلى {formatDate(voucher.validUntil)}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {voucher.usedCount}
                        {voucher.maxUsage ? ` / ${voucher.maxUsage}` : ""}
                      </div>
                      {voucher.maxUsage && voucher.maxUsage > 0 && (
                        <div className="w-20 bg-gray-200 rounded-full h-1.5 mt-1">
                          <div
                            className="bg-purple-500 h-1.5 rounded-full transition-all"
                            style={{
                              width: `${Math.min(
                                (voucher.usedCount / voucher.maxUsage) * 100,
                                100
                              )}%`,
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell>{getStatusBadge(voucher)}</TableCell>
                <TableCell>
                  {voucher.voucherType === "SPECIFIC_COURSES" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleShowCourses(voucher)}
                      className="border-gray-200 hover:border-[#c44c6b] hover:bg-[#c44c6b]/5"
                    >
                      <BookOpen className="w-3 h-3 ml-1" />
                      {voucher.voucherCourses?.length || 0} دورة
                      {voucher.voucherCourses &&
                        voucher.voucherCourses.length > 0 && (
                          <Eye className="w-3 h-3 mr-1" />
                        )}
                    </Button>
                  ) : (
                    <Badge
                      variant="outline"
                      className="border-blue-200 text-blue-700"
                    >
                      جميع الدورات
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-center gap-2">
                    {onToggleStatus && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onToggleStatus(voucher)}
                        className={
                          voucher.status === "ACTIVE"
                            ? "text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                            : "text-green-600 hover:text-green-700 hover:bg-green-50"
                        }
                        title={
                          voucher.status === "ACTIVE"
                            ? "تعطيل الكوبون"
                            : "تفعيل الكوبون"
                        }
                      >
                        {voucher.status === "ACTIVE" ? (
                          <PowerOff className="w-4 h-4" />
                        ) : (
                          <Power className="w-4 h-4" />
                        )}
                      </Button>
                    )}
                    {onEdit && voucher.status === "ACTIVE" && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(voucher)}
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        title="تعديل الكوبون"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(voucher.id)}
                      disabled={voucher.usedCount > 0}
                      className={
                        voucher.usedCount > 0
                          ? "text-gray-400 cursor-not-allowed"
                          : "text-red-600 hover:text-red-700 hover:bg-red-50"
                      }
                      title={
                        voucher.usedCount > 0
                          ? "لا يمكن حذف الكوبون المستخدم"
                          : "حذف الكوبون"
                      }
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Courses Modal */}
      <VoucherCoursesModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedVoucher(null);
        }}
        voucher={selectedVoucher}
      />
    </div>
  );
}
