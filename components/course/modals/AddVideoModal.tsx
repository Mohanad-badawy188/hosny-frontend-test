import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Upload, X, Trash2, Play } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { createLesson } from "@/server-actions/teacher";
import { toast } from "react-toastify";

interface AddVideoModalProps {
  show: boolean;
  onClose: () => void;
  moduleId: string;
  refetchCourse: () => void;
}

export default function AddVideoModal({
  show,
  onClose,
  moduleId,
  refetchCourse,
}: AddVideoModalProps) {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const handleVideoDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    setVideoFile(file);
    setVideoPreview(URL.createObjectURL(file));
  };
  const handleVideoDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };
  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data: any) => {
    try {
      setIsLoading(true);
      const response = await createLesson(moduleId, {
        ...data,
        video: videoFile,
      });
      toast.success("تم إضافة الفيديو بنجاح");
      reset();
      onClose();
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div
        className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">إضافة فيديو جديد</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label
                htmlFor="video-title"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                عنوان الفيديو *
              </Label>
              <Input
                {...register("title")}
                id="video-title"
                placeholder="أدخل عنوان الفيديو"
                required
              />
            </div>
            <div>
              <Label
                htmlFor="video-description"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                وصف الفيديو *
              </Label>
              <Textarea
                {...register("description")}
                id="video-description"
                placeholder="أدخل وصف مفصل للفيديو"
                rows={3}
                required
              />
            </div>
            <div>
              <Label
                htmlFor="video-number"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                رقم الفيديو
              </Label>
              <Input
                {...register("order", { valueAsNumber: true })}
                id="video-number"
                placeholder="مثال: 1"
              />
            </div>
          </div>
          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              رفع الفيديو *
            </Label>
            <div
              className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-300 ${
                videoPreview
                  ? "border-green-300 bg-green-50"
                  : "border-gray-300 hover:border-pink-500"
              }`}
              onDrop={handleVideoDrop}
              onDragOver={handleVideoDragOver}
            >
              {videoPreview ? (
                <div className="space-y-4">
                  <video
                    src={videoPreview}
                    controls
                    className="w-full max-h-64 mx-auto rounded-lg"
                  />
                  <div className="flex items-center justify-center space-x-2 space-x-reverse">
                    <Button
                      type="button"
                      onClick={() => {
                        setVideoFile(null);
                        setVideoPreview("");
                      }}
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4 ml-1" />
                      إزالة الفيديو
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] rounded-full flex items-center justify-center mx-auto">
                    <Play className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900 mb-2">
                      اسحب وأفلت الفيديو هنا
                    </p>
                    <p className="text-gray-600 mb-4">
                      أو انقر لاختيار ملف من جهازك
                    </p>
                    <Button
                      type="button"
                      onClick={() =>
                        document.getElementById("video-upload")?.click()
                      }
                      variant="outline"
                      className="bg-white hover:bg-gray-50"
                    >
                      <Upload className="w-4 h-4 ml-2" />
                      اختيار ملف
                    </Button>
                  </div>
                </div>
              )}
              <input
                id="video-upload"
                type="file"
                accept="video/*"
                onChange={handleVideoUpload}
                className="hidden"
              />
            </div>
          </div>
          <div className="flex items-center space-x-3 space-x-reverse pt-4">
            <Button
              type="submit"
              disabled={!videoFile || isLoading}
              className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] disabled:opacity-50"
            >
              إضافة الفيديو
            </Button>
            <Button onClick={onClose} variant="outline">
              إلغاء
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
