"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { QuizFormData } from "./AddQuizModal";
import { Quiz } from "@/types/course";

interface SettingsStepProps {
  quiz?: Quiz;
  setQuiz?: (quiz: Quiz) => void;
  quizData?: QuizFormData;
  setQuizData?: (quizData: QuizFormData) => void;
}

export function SettingsStep({
  quiz,
  setQuiz,
  quizData,
  setQuizData,
}: SettingsStepProps) {
  // Support both old and new formats
  if (quizData && setQuizData) {
    const updateSettings = (key: keyof QuizFormData, value: any) => {
      setQuizData({
        ...quizData,
        [key]: value,
      });
    };

    return (
      <div className="space-y-6" dir="rtl">
        <div>
          <h3 className="text-lg font-medium mb-4 text-gray-900 dark:text-zinc-100">
            إعدادات الاختبار
          </h3>
          <div className="space-y-6">
            {/* <Card className="border-2 border-gray-200">
              <CardHeader>
                <CardTitle className="text-base text-gray-900">
                  الوقت المحدد
                </CardTitle>
                <CardDescription>حدد وقت محدد لإكمال الاختبار</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Switch
                    checked={quizData.timeLimit !== undefined}
                    onCheckedChange={(checked) =>
                      updateSettings("timeLimit", checked ? 30 : undefined)
                    }
                    className="data-[state=checked]:bg-[#c44c6b]"
                  />
                  <Label>تفعيل الوقت المحدد</Label>
                </div>

                {quizData.timeLimit !== undefined && (
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Input
                      type="number"
                      min="1"
                      value={quizData.timeLimit}
                      onChange={(e) =>
                        updateSettings(
                          "timeLimit",
                          Number.parseInt(e.target.value) || 30
                        )
                      }
                      className="w-20 border-2 border-gray-200 focus:border-[#c44c6b]"
                    />
                    <Label>دقيقة</Label>
                  </div>
                )}
              </CardContent>
            </Card> */}

            <Card className="border-2 border-gray-200 dark:border-border dark:bg-card">
              <CardHeader>
                <CardTitle className="text-base text-gray-900 dark:text-zinc-100">
                  درجة النجاح
                </CardTitle>
                <CardDescription className="dark:text-zinc-400">
                  الحد الأدنى للنجاح في الاختبار
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={quizData.passingScore || ""}
                    onChange={(e) =>
                      updateSettings(
                        "passingScore",
                        Number.parseInt(e.target.value) || undefined
                      )
                    }
                    className="w-20 border-2 border-gray-200 focus:border-[#c44c6b]"
                  />
                  <Label className="dark:text-zinc-300">%</Label>
                </div>
              </CardContent>
            </Card>

            {/* <Card className="border-2 border-gray-200">
              <CardHeader>
                <CardTitle className="text-base text-gray-900">
                  المحاولات المتكررة
                </CardTitle>
                <CardDescription>السماح للطلاب بإعادة الاختبار</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Switch
                    checked={quizData.allowRetakes}
                    onCheckedChange={(checked) =>
                      updateSettings("allowRetakes", checked)
                    }
                    className="data-[state=checked]:bg-[#c44c6b]"
                  />
                  <Label>السماح بالإعادة</Label>
                </div>

                {quizData.allowRetakes && (
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Input
                      type="number"
                      min="1"
                      max="10"
                      value={quizData.maxAttempts || ""}
                      onChange={(e) =>
                        updateSettings(
                          "maxAttempts",
                          Number.parseInt(e.target.value) || undefined
                        )
                      }
                      className="w-20 border-2 border-gray-200 focus:border-[#c44c6b]"
                    />
                    <Label>محاولة كحد أقصى</Label>
                  </div>
                )}
              </CardContent>
            </Card> */}

            {/* <Card className="border-2 border-gray-200">
              <CardHeader>
                <CardTitle className="text-base text-gray-900">
                  النتائج والتعليقات
                </CardTitle>
                <CardDescription>
                  تحكم في متى وكيف يرى الطلاب نتائجهم
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>إظهار النتائج فوراً</Label>
                    <p className="text-sm text-gray-600">
                      يرى الطلاب درجاتهم بعد التقديم
                    </p>
                  </div>
                  <Switch
                    checked={quizData.showResults}
                    onCheckedChange={(checked) =>
                      updateSettings("showResults", checked)
                    }
                    className="data-[state=checked]:bg-[#c44c6b]"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>إظهار الإجابات الصحيحة</Label>
                    <p className="text-sm text-gray-600">
                      يرى الطلاب الإجابات الصحيحة والتعليقات
                    </p>
                  </div>
                  <Switch
                    checked={quizData.showCorrectAnswers}
                    onCheckedChange={(checked) =>
                      updateSettings("showCorrectAnswers", checked)
                    }
                    className="data-[state=checked]:bg-[#c44c6b]"
                  />
                </div>
              </CardContent>
            </Card> */}

            {/* <Card className="border-2 border-gray-200">
              <CardHeader>
                <CardTitle className="text-base text-gray-900">
                  ترتيب الأسئلة والخيارات
                </CardTitle>
                <CardDescription>
                  تحكم في ترتيب الأسئلة والخيارات لكل طالب
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>ترتيب عشوائي للأسئلة</Label>
                    <p className="text-sm text-gray-600">
                      تظهر الأسئلة بترتيب عشوائي لكل طالب
                    </p>
                  </div>
                  <Switch
                    checked={quizData.shuffleQuestions}
                    onCheckedChange={(checked) =>
                      updateSettings("shuffleQuestions", checked)
                    }
                    className="data-[state=checked]:bg-[#c44c6b]"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>ترتيب عشوائي للخيارات</Label>
                    <p className="text-sm text-gray-600">
                      تظهر خيارات الأسئلة بترتيب عشوائي
                    </p>
                  </div>
                  <Switch
                    checked={quizData.shuffleAnswers}
                    onCheckedChange={(checked) =>
                      updateSettings("shuffleAnswers", checked)
                    }
                    className="data-[state=checked]:bg-[#c44c6b]"
                  />
                </div>
              </CardContent>
            </Card> */}
          </div>
        </div>
      </div>
    );
  }

  // // Original format for backward compatibility
  // if (quiz && setQuiz) {
  //   const updateSettings = (key: keyof typeof quiz.settings, value: any) => {
  //     setQuiz({
  //       ...quiz,
  //       settings: {
  //         ...quiz.settings,
  //         [key]: value,
  //       },
  //     });
  //   };

  //   return (
  //     <div className="space-y-6" dir="rtl">
  //       <div>
  //         <h3 className="text-lg font-medium mb-4 text-gray-900">
  //           إعدادات الاختبار
  //         </h3>
  //         <div className="space-y-6">
  //           <Card className="border-2 border-gray-200">
  //             <CardHeader>
  //               <CardTitle className="text-base text-gray-900">
  //                 الوقت المحدد
  //               </CardTitle>
  //               <CardDescription>حدد وقت محدد لإكمال الاختبار</CardDescription>
  //             </CardHeader>
  //             <CardContent className="space-y-4">
  //               <div className="flex items-center space-x-2 space-x-reverse">
  //                 <Switch
  //                   checked={quiz.settings.timeLimit !== undefined}
  //                   onCheckedChange={(checked) =>
  //                     updateSettings("timeLimit", checked ? 30 : undefined)
  //                   }
  //                   className="data-[state=checked]:bg-[#c44c6b]"
  //                 />
  //                 <Label>تفعيل الوقت المحدد</Label>
  //               </div>

  //               {quiz.settings.timeLimit !== undefined && (
  //                 <div className="flex items-center space-x-2 space-x-reverse">
  //                   <Input
  //                     type="number"
  //                     min="1"
  //                     value={quiz.settings.timeLimit}
  //                     onChange={(e) =>
  //                       updateSettings(
  //                         "timeLimit",
  //                         Number.parseInt(e.target.value) || 30
  //                       )
  //                     }
  //                     className="w-20 border-2 border-gray-200 focus:border-[#c44c6b]"
  //                   />
  //                   <Label>دقيقة</Label>
  //                 </div>
  //               )}
  //             </CardContent>
  //           </Card>

  //           <Card className="border-2 border-gray-200">
  //             <CardHeader>
  //               <CardTitle className="text-base text-gray-900">
  //                 عدد المحاولات
  //               </CardTitle>
  //               <CardDescription>
  //                 عدد المحاولات المسموحة لكل طالب
  //               </CardDescription>
  //             </CardHeader>
  //             <CardContent>
  //               <Select
  //                 value={quiz.settings.attempts.toString()}
  //                 onValueChange={(value) =>
  //                   updateSettings("attempts", Number.parseInt(value))
  //                 }
  //               >
  //                 <SelectTrigger className="w-48 border-2 border-gray-200 focus:border-[#c44c6b]">
  //                   <SelectValue />
  //                 </SelectTrigger>
  //                 <SelectContent>
  //                   <SelectItem value="1">محاولة واحدة</SelectItem>
  //                   <SelectItem value="2">محاولتان</SelectItem>
  //                   <SelectItem value="3">3 محاولات</SelectItem>
  //                   <SelectItem value="-1">محاولات غير محدودة</SelectItem>
  //                 </SelectContent>
  //               </Select>
  //             </CardContent>
  //           </Card>

  //           <Card className="border-2 border-gray-200">
  //             <CardHeader>
  //               <CardTitle className="text-base text-gray-900">
  //                 النتائج والتعليقات
  //               </CardTitle>
  //               <CardDescription>
  //                 تحكم في متى وكيف يرى الطلاب نتائجهم
  //               </CardDescription>
  //             </CardHeader>
  //             <CardContent className="space-y-4">
  //               <div className="flex items-center justify-between">
  //                 <div className="space-y-0.5">
  //                   <Label>إظهار النتائج فوراً</Label>
  //                   <p className="text-sm text-gray-600">
  //                     يرى الطلاب درجاتهم والإجابات الصحيحة بعد التقديم
  //                   </p>
  //                 </div>
  //                 <Switch
  //                   checked={quiz.settings.showResults}
  //                   onCheckedChange={(checked) =>
  //                     updateSettings("showResults", checked)
  //                   }
  //                   className="data-[state=checked]:bg-[#c44c6b]"
  //                 />
  //               </div>
  //             </CardContent>
  //           </Card>

  //           <Card className="border-2 border-gray-200">
  //             <CardHeader>
  //               <CardTitle className="text-base text-gray-900">
  //                 ترتيب الأسئلة
  //               </CardTitle>
  //               <CardDescription>
  //                 تحكم في ترتيب الأسئلة لكل طالب
  //               </CardDescription>
  //             </CardHeader>
  //             <CardContent>
  //               <div className="flex items-center justify-between">
  //                 <div className="space-y-0.5">
  //                   <Label>ترتيب عشوائي للأسئلة</Label>
  //                   <p className="text-sm text-gray-600">
  //                     تظهر الأسئلة بترتيب عشوائي لكل طالب
  //                   </p>
  //                 </div>
  //                 <Switch
  //                   checked={quiz.settings.randomizeQuestions}
  //                   onCheckedChange={(checked) =>
  //                     updateSettings("randomizeQuestions", checked)
  //                   }
  //                   className="data-[state=checked]:bg-[#c44c6b]"
  //                 />
  //               </div>
  //             </CardContent>
  //           </Card>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  // return null;
}
