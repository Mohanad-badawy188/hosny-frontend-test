// CourseBanner component - displays course thumbnail with overlay information
import { Course } from "@/types/course";
import getStatusName from "../helpers/getStatusName";
import getStatusColor from "../helpers/getStatusColor";

interface CourseBannerProps {
  course: Course;
}

export default function CourseBanner({ course }: CourseBannerProps) {
  return (
    <div className="relative h-80 overflow-hidden">
      <img
        src={course.thumbnail || "/placeholder.svg"}
        alt={course.title}
        className="w-full h-full object-contain"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-4">
            {course.categories.map((category, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm border border-white/30"
              >
                {category.name}
              </span>
            ))}
            <span
              className={`px-3 py-1 ${getStatusColor(
                course.status
              )} text-white rounded-full text-sm border border-white/30 ${getStatusColor(
                course.status
              )}`}
            >
              {getStatusName(course.status)}
            </span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">{course.title}</h1>
          <p className="text-xl text-white/90 max-w-3xl font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
            {course.description}
          </p>
        </div>
      </div>
    </div>
  );
}
