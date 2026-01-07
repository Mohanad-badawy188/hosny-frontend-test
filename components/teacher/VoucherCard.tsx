"use client";

import { motion } from "framer-motion";
import { Voucher } from "@/types/voucher";
import { Button } from "@/components/ui/button";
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
} from "lucide-react";
import { formatDate } from "@/components/helpers/formatDate";
import { formatMoney } from "@/components/helpers/formatMoney";

interface VoucherCardProps {
  voucher: Voucher;
  onDelete: (voucherId: string) => void;
}

export default function VoucherCard({ voucher, onDelete }: VoucherCardProps) {
  const isExpired = new Date(voucher.validUntil) < new Date();
  const isActive = voucher.status === "ACTIVE" && !isExpired;
  const usagePercentage =
    voucher.maxUsage && voucher.maxUsage > 0
      ? (voucher.usedCount / voucher.maxUsage) * 100
      : 0;

  const getStatusBadge = () => {
    if (isExpired) {
      return (
        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium flex items-center gap-1">
          <Clock className="w-3 h-3" />
          منتهية
        </span>
      );
    }
    if (voucher.status === "ACTIVE") {
      return (
        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3" />
          نشطة
        </span>
      );
    }
    return (
      <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium flex items-center gap-1">
        <XCircle className="w-3 h-3" />
        غير نشطة
      </span>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 text-white">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold mb-1">{voucher.name}</h3>
            <div className="flex items-center gap-2 mt-2">
              <Tag className="w-4 h-4" />
              <span className="font-mono text-lg font-semibold">
                {voucher.code}
              </span>
            </div>
          </div>
          {getStatusBadge()}
        </div>
        {voucher.description && (
          <p className="text-sm text-white/90 mt-2">{voucher.description}</p>
        )}
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Discount Info */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2">
            {voucher.discountType === "PERCENTAGE" ? (
              <Percent className="w-5 h-5 text-purple-500" />
            ) : (
              <DollarSign className="w-5 h-5 text-purple-500" />
            )}
            <span className="text-sm text-gray-600">الخصم</span>
          </div>
          <span className="text-lg font-bold text-purple-600">
            {voucher.discountType === "PERCENTAGE"
              ? `${voucher.discountValue}%`
              : `${formatMoney(voucher.discountValue)}`}
          </span>
        </div>

        {/* Max Discount (for percentage) */}
        {voucher.discountType === "PERCENTAGE" && voucher.maxDiscount && (
          <div className="text-sm text-gray-600">
            <span className="font-medium">حد أقصى للخصم:</span>{" "}
            {formatMoney(voucher.maxDiscount)}
          </div>
        )}

        {/* Validity Period */}
        <div className="flex items-start gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4 mt-0.5 text-gray-400" />
          <div>
            <div>
              <span className="font-medium">من:</span>{" "}
              {formatDate(voucher.validFrom)}
            </div>
            <div>
              <span className="font-medium">إلى:</span>{" "}
              {formatDate(voucher.validUntil)}
            </div>
          </div>
        </div>

        {/* Usage Stats */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Users className="w-4 h-4 text-gray-400" />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span>
                الاستخدام: {voucher.usedCount}
                {voucher.maxUsage ? ` / ${voucher.maxUsage}` : ""}
              </span>
            </div>
            {voucher.maxUsage && voucher.maxUsage > 0 && (
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-500 h-2 rounded-full transition-all"
                  style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Minimum Order */}
        {voucher.minOrderAmount && (
          <div className="text-sm text-gray-600">
            <span className="font-medium">الحد الأدنى للطلب:</span>{" "}
            {formatMoney(voucher.minOrderAmount)}
          </div>
        )}

        {/* Courses Count */}
        {voucher.voucherType === "SPECIFIC_COURSES" && (
          <div className="text-sm text-gray-600">
            <span className="font-medium">عدد الدورات:</span>{" "}
            {voucher.voucherCourses?.length || 0}
          </div>
        )}

        {/* Actions */}
        <div className="pt-4 border-t">
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onDelete(voucher.id)}
            className="w-full"
          >
            <Trash2 className="w-4 h-4 ml-2" />
            حذف الكوبون
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
