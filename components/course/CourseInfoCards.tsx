import { Card, CardContent } from "@/components/ui/card";
import { Course } from "@/types/course";
import { Star } from "lucide-react";
import { formatHours } from "../helpers/formatHours";

interface CourseInfoCardsProps {
  course: Course;
}

export default function CourseInfoCards({ course }: CourseInfoCardsProps) {
  return (
    <Card className="mb-8 shadow-lg border-0">
      <CardContent className="p-8">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-slate-900 mb-2">
              {formatHours(course.duration)}
            </div>
            <div className="text-slate-600">المدة</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900 mb-2">
              {course.lessonsCount || 0}
            </div>
            <div className="text-slate-600">درس</div>
          </div>
          <div>
            <div className="flex items-center justify-center mb-2">
              <Star className="w-6 h-6 text-amber-400 ml-1" />
              <span className="text-3xl font-bold text-slate-900">
                {(course.rating || 0).toFixed(2)}
              </span>
            </div>
            <div className="text-slate-600">تقييم</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900 mb-2">
              {course._count?.enrollments || 0}
            </div>
            <div className="text-slate-600">طالب</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
