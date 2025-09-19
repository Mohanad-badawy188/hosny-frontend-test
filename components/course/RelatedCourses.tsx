"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Course } from "@/types/course";
import { formatMoney } from "../helpers/formatMoney";

interface RelatedCoursesProps {
  courses: Course[];
}

export default function RelatedCourses({ courses }: RelatedCoursesProps) {
  const router = useRouter();

  return (
    <section className="mt-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">دورات ذات صلة</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((relatedCourse, index) => (
          <Card
            key={relatedCourse.id}
            className="hover:shadow-xl transition-all duration-500 hover:scale-105 cursor-pointer border-gray-200 bg-white"
            onClick={() => router.push(`/course/${relatedCourse.id}`)}
          >
            <div className="aspect-video bg-gray-100 overflow-hidden">
              <img
                src={
                  relatedCourse.thumbnail ||
                  relatedCourse.image ||
                  "/placeholder.svg"
                }
                alt={relatedCourse.title}
                className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
              />
            </div>
            <CardContent className="p-6">
              <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">
                {relatedCourse.title}
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                {relatedCourse.teacher?.firstName &&
                relatedCourse.teacher?.lastName
                  ? `${relatedCourse.teacher.firstName} ${relatedCourse.teacher.lastName}`
                  : "مدرس غير محدد"}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 space-x-reverse">
                  <Star className="w-4 h-4 text-[#c44c6b] fill-current" />
                  <span className="text-sm font-medium">
                    {relatedCourse.rating}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-lg font-bold text-gray-900">
                    {formatMoney(relatedCourse.price)}
                  </span>
                  <img src="/SAR.svg" alt="SAR" className="w-4 h-4" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
