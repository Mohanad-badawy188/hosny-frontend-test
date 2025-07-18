import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";

interface EditVideoModalProps {
  show: boolean;
  onClose: () => void;
  editVideo: { title: string; description: string; videoNumber: string };
  setEditVideo: (val: {
    title: string;
    description: string;
    videoNumber: string;
  }) => void;
  onSaveEditVideo: () => void;
}

export default function EditVideoModal({
  show,
  onClose,
  editVideo,
  setEditVideo,
  onSaveEditVideo,
}: EditVideoModalProps) {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div
        className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">تعديل الفيديو</h3>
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
          <div className="space-y-4">
            <div>
              <Label
                htmlFor="edit-video-title"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                عنوان الفيديو *
              </Label>
              <Input
                id="edit-video-title"
                placeholder="أدخل عنوان الفيديو"
                value={editVideo.title}
                onChange={(e) =>
                  setEditVideo({ ...editVideo, title: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label
                htmlFor="edit-video-description"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                وصف الفيديو *
              </Label>
              <Textarea
                id="edit-video-description"
                placeholder="أدخل وصف مفصل للفيديو"
                value={editVideo.description}
                onChange={(e) =>
                  setEditVideo({ ...editVideo, description: e.target.value })
                }
                rows={3}
                required
              />
            </div>
            <div>
              <Label
                htmlFor="edit-video-number"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                رقم الفيديو
              </Label>
              <Input
                id="edit-video-number"
                type="number"
                placeholder="مثال: 1"
                value={editVideo.videoNumber}
                onChange={(e) =>
                  setEditVideo({ ...editVideo, videoNumber: e.target.value })
                }
              />
            </div>
          </div>
          <div className="flex items-center space-x-3 space-x-reverse pt-4">
            <Button
              onClick={onSaveEditVideo}
              disabled={!editVideo.title || !editVideo.description}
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
