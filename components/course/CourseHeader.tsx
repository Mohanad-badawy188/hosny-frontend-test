import { Button } from "@/components/ui/button";
import { Edit3, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

interface CourseHeaderProps {
  onEditCourse: () => void;
}

export default function CourseHeader({ onEditCourse }: CourseHeaderProps) {
  const router = useRouter();
  return (
    <div className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden">
              <img
                src="/logoo.png"
                alt="Logo"
                className="w-full h-full object-cover scale-150"
              />
            </div>
            <div className="mr-4">
              <h1 className="text-2xl font-bold text-gray-900">إدارة الدورة</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={onEditCourse}
              className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] text-white"
            >
              <Edit3 className="w-4 h-4 ml-2" />
              تعديل الدورة
            </Button>
            <Button
              variant="outline"
              className="text-red-600 border-red-600 hover:bg-red-50"
              onClick={() => router.push("/teacher/dashboard")}
            >
              <ArrowRight className="w-4 h-4 ml-2" />
              العودة للوحة التحكم
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
