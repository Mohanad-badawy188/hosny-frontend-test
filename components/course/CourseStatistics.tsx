import { Card, CardHeader, CardContent } from "@/components/ui/card";

export default function CourseStatistics() {
  return (
    <div className="mb-8">
      <Card className="shadow-md border-0">
        <CardHeader>
          <h3 className="text-lg font-bold text-slate-900">إحصائيات الدورة</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-slate-600">إجمالي المشاهدات</span>
            <span className="font-bold">1,234</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">معدل الإكمال</span>
            <span className="font-bold text-emerald-600">78%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">الأرباح الشهرية</span>
            <span className="font-bold text-red-600">13,500 ريال</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
