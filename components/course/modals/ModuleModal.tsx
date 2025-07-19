import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2, X } from "lucide-react";
import { Module } from "@/types/course";
import { useForm } from "react-hook-form";
import { createModule, updateModule } from "@/server-actions/teacher";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";

interface ModuleModalProps {
  show: boolean;
  onClose: () => void;
  courseId: string;
  moduleData?: Module;
  refetchCourse: () => void;
}
interface ModuleFormData {
  title: string;
  description: string;
  order: number;
}
export default function ModuleModal({
  show,
  onClose,
  courseId,
  refetchCourse,
  moduleData,
}: ModuleModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, watch, setValue, reset } =
    useForm<ModuleFormData>();

  useEffect(() => {
    if (moduleData) {
      setValue("title", moduleData.title);
      setValue("description", moduleData.description);
      setValue("order", moduleData.order);
    } else {
      reset({
        title: "",
        description: "",
        order: 0,
      });
    }
  }, [moduleData, show]);

  const onAddModule = async (data: ModuleFormData) => {
    try {
      setIsLoading(true);
      const response = moduleData
        ? await updateModule(moduleData.id, data)
        : await createModule(courseId, data);
      if (response) {
        onClose();
        toast.success(
          moduleData ? "تم تعديل المستوى بنجاح" : "تم إضافة المستوى بنجاح"
        );
        refetchCourse();
      }
    } catch (error: any) {
      console.error(error);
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
          <h3 className="text-2xl font-bold text-gray-800">إضافة مستوى جديد</h3>
          <Button
            variant="ghost"
            size="sm"
            disabled={isLoading}
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        <form onSubmit={handleSubmit(onAddModule)} className="space-y-6">
          <div>
            <Label
              htmlFor="module-title"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              عنوان المستوى *
            </Label>
            <Input
              {...register("title")}
              id="module-title"
              placeholder="مثال: المستوى الثالث: البرمجة المتقدمة"
              required
            />
          </div>
          <div>
            <Label
              htmlFor="module-description"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              وصف المستوى *
            </Label>
            <Textarea
              {...register("description")}
              id="module-description"
              placeholder="وصف مختصر لمحتوى هذا المستوى"
              rows={3}
              required
            />
          </div>
          <div>
            <Label
              htmlFor="module-order"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              الترتيب *
            </Label>
            <Input
              {...register("order", { valueAsNumber: true })}
              id="module-order"
              placeholder="مثال: 1"
              required
            />
          </div>
          <div className="flex items-center space-x-3 space-x-reverse pt-4">
            <Button
              type="submit"
              disabled={!watch("title") || !watch("description")}
              className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : moduleData ? (
                "تعديل المستوى"
              ) : (
                "إضافة المستوى"
              )}
            </Button>
            <Button
              onClick={onClose}
              variant="outline"
              disabled={isLoading}
              className="hover:bg-slate-100"
            >
              إلغاء
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
