"use client";

import { Notification } from "@/types/notification";
import {
  NOTIFICATION_COLOR_HEX,
  getNotificationLucideIcon,
  type NotificationColorKey,
} from "@/lib/notification-appearance";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Trash2,
  Calendar,
  Edit,
  BookOpen,
  Bell,
} from "lucide-react";
import { formatDate } from "@/components/helpers/formatDate";

function calendarDayLabel(notification: Notification): string {
  const raw = notification.scheduledDate?.trim();
  if (raw) {
    return formatDate(`${raw.slice(0, 10)}T12:00:00`);
  }
  return formatDate(notification.createdAt);
}

interface NotificationsTableProps {
  notifications: Notification[];
  onDelete: (notificationId: string) => void;
  onEdit?: (notification: Notification) => void;
}

export default function NotificationsTable({
  notifications,
  onDelete,
  onEdit,
}: NotificationsTableProps) {
  if (notifications.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
        <p className="text-gray-600 mb-4 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد إشعارات حتى الآن</p>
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
                العنوان
              </TableHead>
              <TableHead className="font-semibold text-gray-900">
                الوصف
              </TableHead>
              <TableHead className="font-semibold text-gray-900">
                الدورة
              </TableHead>
              <TableHead className="font-semibold text-gray-900">
                يوم الظهور
              </TableHead>
              <TableHead className="font-semibold text-gray-900 text-center">
                اللون
              </TableHead>
              <TableHead className="font-semibold text-gray-900 text-center">
                الأيقونة
              </TableHead>
              <TableHead className="font-semibold text-gray-900">
                تاريخ الإنشاء
              </TableHead>
              <TableHead className="font-semibold text-gray-900 text-center">
                الإجراءات
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {notifications.map((notification) => (
              <TableRow
                key={notification.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-gray-400" />
                    <span className="font-semibold text-gray-900">
                      {notification.header}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="max-w-md">
                    <p className="text-sm text-gray-700 line-clamp-2">
                      {notification.description}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-900">
                      {notification.course?.title || "دورة غير معروفة"}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-900 whitespace-nowrap">
                      {calendarDayLabel(notification)}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <span
                    className="inline-block h-4 w-4 rounded-full ring-1 ring-black/10"
                    style={{
                      backgroundColor:
                        NOTIFICATION_COLOR_HEX[
                          (notification.colorKey ?? "purple") as NotificationColorKey
                        ],
                    }}
                    title={notification.colorKey ?? "purple"}
                  />
                </TableCell>
                <TableCell className="text-center">
                  {(() => {
                    const Icon = getNotificationLucideIcon(
                      notification.iconKey
                    );
                    const hex =
                      NOTIFICATION_COLOR_HEX[
                        (notification.colorKey ?? "purple") as NotificationColorKey
                      ];
                    return (
                      <Icon
                        className="mx-auto h-5 w-5"
                        style={{ color: hex }}
                        aria-hidden
                      />
                    );
                  })()}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-900">
                      {formatDate(notification.createdAt)}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-center gap-2">
                    {onEdit && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(notification)}
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        title="تعديل الإشعار"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(notification.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      title="حذف الإشعار"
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
    </div>
  );
}

