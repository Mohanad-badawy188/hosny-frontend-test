"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Suspense } from "react";
import { toast } from "react-toastify";
import {
  getMyNotifications,
  createNotification,
  updateNotification,
  deleteNotification,
} from "@/server-actions/teacher";
import {
  Notification,
  CreateNotificationData,
  UpdateNotificationData,
} from "@/types/notification";
import NotificationsTable from "@/components/teacher/NotificationsTable";
import CreateNotificationModal from "@/components/teacher/CreateNotificationModal";
import EditNotificationModal from "@/components/teacher/EditNotificationModal";
import DeleteConfirmDialog from "@/components/teacher/DeleteConfirmDialog";
import { Loader2, Plus, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingNotification, setEditingNotification] =
    useState<Notification | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteNotificationId, setDeleteNotificationId] = useState<
    string | null
  >(null);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      setIsLoading(true);
      const data = await getMyNotifications();
      // Ensure we always have an array
      if (Array.isArray(data)) {
        setNotifications(data);
      } else if (
        data &&
        typeof data === "object" &&
        "notifications" in data &&
        Array.isArray((data as any).notifications)
      ) {
        setNotifications((data as any).notifications);
      } else if (
        data &&
        typeof data === "object" &&
        "data" in data &&
        Array.isArray((data as any).data)
      ) {
        setNotifications((data as any).data);
      } else {
        console.error("Unexpected response format:", data);
        setNotifications([]);
        toast.error("تنسيق البيانات غير متوقع");
      }
    } catch (error) {
      console.error("Error loading notifications:", error);
      toast.error("حدث خطأ أثناء تحميل الإشعارات");
      setNotifications([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateNotification = async (
    courseId: string,
    data: CreateNotificationData
  ) => {
    try {
      setIsCreating(true);
      await createNotification(courseId, data);
      toast.success("تم إنشاء الإشعار بنجاح");
      setShowCreateModal(false);
      loadNotifications();
    } catch (error: any) {
      console.error("Error creating notification:", error);
      toast.error(error.message || "حدث خطأ أثناء إنشاء الإشعار");
    } finally {
      setIsCreating(false);
    }
  };

  const handleEditNotification = (notification: Notification) => {
    setEditingNotification(notification);
    setShowEditModal(true);
  };

  const handleUpdateNotification = async (
    notificationId: string,
    data: UpdateNotificationData
  ) => {
    try {
      await updateNotification(notificationId, data);
      toast.success("تم تحديث الإشعار بنجاح");
      setShowEditModal(false);
      setEditingNotification(null);
      loadNotifications();
    } catch (error: any) {
      console.error("Error updating notification:", error);
      toast.error(error.message || "حدث خطأ أثناء تحديث الإشعار");
    }
  };

  const handleDeleteNotification = (notificationId: string) => {
    setDeleteNotificationId(notificationId);
    setShowDeleteConfirm(true);
  };

  const confirmDeleteNotification = async () => {
    if (!deleteNotificationId) return;

    try {
      await deleteNotification(deleteNotificationId);
      toast.success("تم حذف الإشعار بنجاح");
      setNotifications((prev) =>
        prev.filter((n) => n.id !== deleteNotificationId)
      );
      setShowDeleteConfirm(false);
      setDeleteNotificationId(null);
    } catch (error: any) {
      console.error("Error deleting notification:", error);
      toast.error(error.message || "حدث خطأ أثناء حذف الإشعار");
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
              إدارة الإشعارات
            </h1>
            <p className="text-gray-600">
              قم بإنشاء وإدارة إشعارات الدورات الخاصة بك
            </p>
          </div>
          <Button
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            إنشاء إشعار جديد
          </Button>
        </div>

        {/* Notifications List */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin text-pink-500 mx-auto mb-4" />
              <p className="text-gray-600 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>جاري تحميل الإشعارات...</p>
            </div>
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
            <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد إشعارات حتى الآن</p>
            <Button
              onClick={() => setShowCreateModal(true)}
              className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
            >
              إنشاء إشعار جديد
            </Button>
          </div>
        ) : Array.isArray(notifications) && notifications.length > 0 ? (
          <NotificationsTable
            notifications={notifications}
            onDelete={handleDeleteNotification}
            onEdit={handleEditNotification}
          />
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
            <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد إشعارات حتى الآن</p>
            <Button
              onClick={() => setShowCreateModal(true)}
              className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
            >
              إنشاء إشعار جديد
            </Button>
          </div>
        )}
      </div>

      {/* Create Notification Modal */}
      <CreateNotificationModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateNotification}
        loading={isCreating}
      />

      {/* Edit Notification Modal */}
      <EditNotificationModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setEditingNotification(null);
        }}
        onUpdate={handleUpdateNotification}
        notification={editingNotification}
      />

      {/* Delete Confirm Dialog */}
      <DeleteConfirmDialog
        isOpen={showDeleteConfirm}
        onConfirm={confirmDeleteNotification}
        onCancel={() => {
          setShowDeleteConfirm(false);
          setDeleteNotificationId(null);
        }}
        title="تأكيد حذف الإشعار"
        message="هل أنت متأكد أنك تريد حذف هذا الإشعار؟ لا يمكن التراجع عن هذا الإجراء."
      />

      {/* Footer */}
      <Suspense fallback={<div className="h-32 bg-gray-900"></div>}>
        <Footer />
      </Suspense>
    </div>
  );
}
