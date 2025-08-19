"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Quiz } from "./QuizModal";

interface SettingsStepProps {
  quiz: Quiz;
  setQuiz: (quiz: Quiz) => void;
}

export function SettingsStep({ quiz, setQuiz }: SettingsStepProps) {
  const updateSettings = (key: keyof typeof quiz.settings, value: any) => {
    setQuiz({
      ...quiz,
      settings: {
        ...quiz.settings,
        [key]: value,
      },
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-4 text-gray-900">إعدادات الاختبار</h3>
        <div className="space-y-6">
          <Card className="border-2 border-gray-200">
            <CardHeader>
              <CardTitle className="text-base text-gray-900">الوقت المحدد</CardTitle>
              <CardDescription>حدد وقت محدد لإكمال الاختبار</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2 space-x-reverse">
                <Switch
                  checked={quiz.settings.timeLimit !== undefined}
                  onCheckedChange={(checked) => updateSettings("timeLimit", checked ? 30 : undefined)}
                  className="data-[state=checked]:bg-[#c44c6b]"
                />
                <Label>تفعيل الوقت المحدد</Label>
              </div>

              {quiz.settings.timeLimit !== undefined && (
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Input
                    type="number"
                    min="1"
                    value={quiz.settings.timeLimit}
                    onChange={(e) => updateSettings("timeLimit", Number.parseInt(e.target.value) || 30)}
                    className="w-20 border-2 border-gray-200 focus:border-[#c44c6b]"
                  />
                  <Label>دقيقة</Label>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-2 border-gray-200">
            <CardHeader>
              <CardTitle className="text-base text-gray-900">عدد المحاولات</CardTitle>
              <CardDescription>عدد المحاولات المسموحة لكل طالب</CardDescription>
            </CardHeader>
            <CardContent>
              <Select
                value={quiz.settings.attempts.toString()}
                onValueChange={(value) => updateSettings("attempts", Number.parseInt(value))}
              >
                <SelectTrigger className="w-48 border-2 border-gray-200 focus:border-[#c44c6b]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">محاولة واحدة</SelectItem>
                  <SelectItem value="2">محاولتان</SelectItem>
                  <SelectItem value="3">3 محاولات</SelectItem>
                  <SelectItem value="-1">محاولات غير محدودة</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card className="border-2 border-gray-200">
            <CardHeader>
              <CardTitle className="text-base text-gray-900">النتائج والتعليقات</CardTitle>
              <CardDescription>تحكم في متى وكيف يرى الطلاب نتائجهم</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>إظهار النتائج فوراً</Label>
                  <p className="text-sm text-gray-600">
                    يرى الطلاب درجاتهم والإجابات الصحيحة بعد التقديم
                  </p>
                </div>
                <Switch
                  checked={quiz.settings.showResults}
                  onCheckedChange={(checked) => updateSettings("showResults", checked)}
                  className="data-[state=checked]:bg-[#c44c6b]"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-gray-200">
            <CardHeader>
              <CardTitle className="text-base text-gray-900">ترتيب الأسئلة</CardTitle>
              <CardDescription>تحكم في ترتيب الأسئلة لكل طالب</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>ترتيب عشوائي للأسئلة</Label>
                  <p className="text-sm text-gray-600">تظهر الأسئلة بترتيب عشوائي لكل طالب</p>
                </div>
                <Switch
                  checked={quiz.settings.randomizeQuestions}
                  onCheckedChange={(checked) => updateSettings("randomizeQuestions", checked)}
                  className="data-[state=checked]:bg-[#c44c6b]"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
