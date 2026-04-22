import { Card, CardContent } from "@/components/ui/card";
import { Course } from "@/types/course";
import { Star } from "lucide-react";
import { formatHours } from "../helpers/formatHours";

interface CourseInfoCardsProps {
  course: Course;
}

export default function CourseInfoCards({ course }: CourseInfoCardsProps) {
  return (
    <Card className="mb-8 shadow-lg border-0 dark:bg-card dark:text-zinc-100">
      <CardContent className="p-8">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-slate-900 mb-2 dark:text-zinc-100">
              {formatHours(course.duration)}
            </div>
            <div className="text-slate-600 dark:text-zinc-400">المدة</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900 mb-2 dark:text-zinc-100">
              {course.totalLessons || 0}
            </div>
            <div className="text-slate-600 dark:text-zinc-400">درس</div>
          </div>
          <div>
            <div className="flex items-center justify-center mb-2">
              <Star className="w-6 h-6 text-amber-400 ml-1" />
              <span className="text-3xl font-bold text-slate-900 dark:text-zinc-100">
                {(course.rating || 0).toFixed(2)}
              </span>
            </div>
            <div className="text-slate-600 dark:text-zinc-400">تقييم</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900 mb-2 dark:text-zinc-100">
              {course._count?.enrollments || 0}
            </div>
            <div className="text-slate-600 dark:text-zinc-400">طالب</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
