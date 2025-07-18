import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";

interface EditCourseModalProps {
  show: boolean;
  onClose: () => void;
  editCourse: {
    title: string;
    subtitle: string;
    category: string;
    duration: string;
    price: string;
    tags: string;
    status: string;
  };
  setEditCourse: (val: any) => void;
  onSaveEditCourse: () => void;
}

export default function EditCourseModal({
  show,
  onClose,
  editCourse,
  setEditCourse,
  onSaveEditCourse,
}: EditCourseModalProps) {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div
        className="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">
            تعديل معلومات الدورة
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label
                htmlFor="course-title"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                عنوان الدورة *
              </Label>
              <Input
                id="course-title"
                placeholder="أدخل عنوان الدورة"
                value={editCourse.title}
                onChange={(e) =>
                  setEditCourse({ ...editCourse, title: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label
                htmlFor="course-category"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                التصنيف *
              </Label>
              <Input
                id="course-category"
                placeholder="مثال: تطوير البرمجيات"
                value={editCourse.category}
                onChange={(e) =>
                  setEditCourse({ ...editCourse, category: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label
                htmlFor="course-duration"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                مدة الدورة *
              </Label>
              <Input
                id="course-duration"
                placeholder="مثال: 8 ساعات"
                value={editCourse.duration}
                onChange={(e) =>
                  setEditCourse({ ...editCourse, duration: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label
                htmlFor="course-price"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                السعر (ريال) *
              </Label>
              <Input
                id="course-price"
                type="number"
                placeholder="مثال: 13500"
                value={editCourse.price}
                onChange={(e) =>
                  setEditCourse({ ...editCourse, price: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label
                htmlFor="course-status"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                حالة الدورة
              </Label>
              <select
                id="course-status"
                value={editCourse.status}
                onChange={(e) =>
                  setEditCourse({ ...editCourse, status: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              >
                <option value="منشور-مؤكد">منشور-مؤكد</option>
                <option value="منشور-غير مؤكد">منشور-غير مؤكد</option>
                <option value="مسودة">مسودة</option>
              </select>
            </div>
            <div>
              <Label
                htmlFor="course-tags"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                العلامات (مفصولة بفواصل)
              </Label>
              <Input
                id="course-tags"
                placeholder="مثال: العربية, متقدم, تطوير البرمجيات"
                value={editCourse.tags}
                onChange={(e) =>
                  setEditCourse({ ...editCourse, tags: e.target.value })
                }
              />
            </div>
          </div>
          <div>
            <Label
              htmlFor="course-subtitle"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              وصف الدورة *
            </Label>
            <Textarea
              id="course-subtitle"
              placeholder="أدخل وصف مفصل للدورة"
              value={editCourse.subtitle}
              onChange={(e) =>
                setEditCourse({ ...editCourse, subtitle: e.target.value })
              }
              rows={4}
              required
            />
          </div>
          <div className="flex items-center space-x-3 space-x-reverse pt-4">
            <Button
              onClick={onSaveEditCourse}
              disabled={
                !editCourse.title ||
                !editCourse.subtitle ||
                !editCourse.category ||
                !editCourse.duration ||
                !editCourse.price
              }
              className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] disabled:opacity-50"
            >
              حفظ التعديلات
            </Button>
            <Button onClick={onClose} variant="outline">
              إلغاء
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
