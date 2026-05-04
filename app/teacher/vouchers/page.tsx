"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Suspense } from "react";
import { toast } from "react-toastify";
import {
  getMyVouchers,
  createVoucher,
  updateVoucher,
  deleteVoucher,
} from "@/server-actions/teacher";
import { Voucher, CreateVoucherData, UpdateVoucherData } from "@/types/voucher";
import VouchersTable from "@/components/teacher/VouchersTable";
import CreateVoucherModal from "@/components/teacher/CreateVoucherModal";
import EditVoucherModal from "@/components/teacher/EditVoucherModal";
import DeleteConfirmDialog from "@/components/teacher/DeleteConfirmDialog";
import { Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function VouchersPage() {
  const [vouchers, setVouchers] = useState<Voucher[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingVoucher, setEditingVoucher] = useState<Voucher | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteVoucherId, setDeleteVoucherId] = useState<string | null>(null);

  useEffect(() => {
    loadVouchers();
  }, []);

  const loadVouchers = async () => {
    try {
      setIsLoading(true);
      const data = await getMyVouchers();
      // Ensure we always have an array
      if (Array.isArray(data)) {
        setVouchers(data);
      } else if (
        data &&
        typeof data === "object" &&
        "vouchers" in data &&
        Array.isArray((data as any).vouchers)
      ) {
        setVouchers((data as any).vouchers);
      } else if (
        data &&
        typeof data === "object" &&
        "data" in data &&
        Array.isArray((data as any).data)
      ) {
        setVouchers((data as any).data);
      } else {
        console.error("Unexpected response format:", data);
        setVouchers([]);
        toast.error("تنسيق البيانات غير متوقع");
      }
    } catch (error) {
      console.error("Error loading vouchers:", error);
      toast.error("حدث خطأ أثناء تحميل الكوبونات");
      setVouchers([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateVoucher = async (data: CreateVoucherData) => {
    try {
      setIsCreating(true);
      await createVoucher(data);
      toast.success("تم إنشاء الكوبون بنجاح");
      setShowCreateModal(false);
      loadVouchers();
    } catch (error: any) {
      console.error("Error creating voucher:", error);
      toast.error(error.message || "حدث خطأ أثناء إنشاء الكوبون");
    } finally {
      setIsCreating(false);
    }
  };

  const handleEditVoucher = (voucher: Voucher) => {
    setEditingVoucher(voucher);
    setShowEditModal(true);
  };

  const handleUpdateVoucher = async (
    voucherId: string,
    data: UpdateVoucherData
  ) => {
    try {
      await updateVoucher(voucherId, data);
      toast.success("تم تحديث الكوبون بنجاح");
      setShowEditModal(false);
      setEditingVoucher(null);
      loadVouchers();
    } catch (error: any) {
      console.error("Error updating voucher:", error);
      toast.error(error.message || "حدث خطأ أثناء تحديث الكوبون");
    }
  };

  const handleToggleStatus = async (voucher: Voucher) => {
    try {
      const newStatus = voucher.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";
      await updateVoucher(voucher.id, { status: newStatus });
      toast.success(
        `تم ${newStatus === "ACTIVE" ? "تفعيل" : "تعطيل"} الكوبون بنجاح`
      );
      loadVouchers();
    } catch (error: any) {
      console.error("Error toggling voucher status:", error);
      toast.error(error.message || "حدث خطأ أثناء تغيير حالة الكوبون");
    }
  };

  const handleDeleteVoucher = (voucherId: string) => {
    const voucher = vouchers.find((v) => v.id === voucherId);
    if (voucher && voucher.usedCount > 0) {
      toast.error("لا يمكن حذف الكوبون المستخدم");
      return;
    }
    setDeleteVoucherId(voucherId);
    setShowDeleteConfirm(true);
  };

  const confirmDeleteVoucher = async () => {
    if (!deleteVoucherId) return;

    try {
      await deleteVoucher(deleteVoucherId);
      toast.success("تم حذف الكوبون بنجاح");
      setVouchers((prev) => prev.filter((v) => v.id !== deleteVoucherId));
      setShowDeleteConfirm(false);
      setDeleteVoucherId(null);
    } catch (error: any) {
      console.error("Error deleting voucher:", error);
      toast.error(error.message || "حدث خطأ أثناء حذف الكوبون");
    }
  };

  return (
    <div
      className=" bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:bg-none dark:bg-background dark:text-foreground"
      dir="rtl"
    >
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-[var(--header-offset-24)] min-h-[calc(100vh-295px)]">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              إدارة الكوبونات
            </h1>
            <p className="text-gray-600">
              قم بإنشاء وإدارة كوبونات الخصم لدوراتك
            </p>
          </div>
          <Button
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            إنشاء كوبون جديد
          </Button>
        </div>

        {/* Vouchers List */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin text-pink-500 mx-auto mb-4" />
              <p className="text-gray-600 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري تحميل الكوبونات...</p>
            </div>
          </div>
        ) : vouchers.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
            <p className="text-gray-600 mb-4 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد كوبونات حتى الآن</p>
            <Button
              onClick={() => setShowCreateModal(true)}
              className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
            >
              إنشاء كوبون جديد
            </Button>
          </div>
        ) : Array.isArray(vouchers) && vouchers.length > 0 ? (
          <VouchersTable
            vouchers={vouchers}
            onDelete={handleDeleteVoucher}
            onEdit={handleEditVoucher}
            onToggleStatus={handleToggleStatus}
          />
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
            <p className="text-gray-600 mb-4 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد كوبونات حتى الآن</p>
            <Button
              onClick={() => setShowCreateModal(true)}
              className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
            >
              إنشاء كوبون جديد
            </Button>
          </div>
        )}
      </div>

      {/* Create Voucher Modal */}
      <CreateVoucherModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateVoucher}
        loading={isCreating}
      />

      {/* Edit Voucher Modal */}
      <EditVoucherModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setEditingVoucher(null);
        }}
        onUpdate={handleUpdateVoucher}
        voucher={editingVoucher}
      />

      {/* Delete Confirm Dialog */}
      <DeleteConfirmDialog
        isOpen={showDeleteConfirm}
        onConfirm={confirmDeleteVoucher}
        onCancel={() => {
          setShowDeleteConfirm(false);
          setDeleteVoucherId(null);
        }}
        title="تأكيد حذف الكوبون"
        message="هل أنت متأكد أنك تريد حذف هذا الكوبون؟ لا يمكن التراجع عن هذا الإجراء."
      />

      {/* Footer */}
      <Suspense fallback={<div className="h-32 bg-gray-900"></div>}>
        <Footer />
      </Suspense>
    </div>
  );
}
