"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import Link from "next/link"

export default function DemoLinks() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-20 dark:bg-none dark:bg-background dark:text-foreground">
      <div className="container mx-auto px-4">
        <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              روابط التنقل للمنصة التعليمية
            </h1>
            <p className="text-gray-600 mt-2">استخدم الروابط أدناه للتنقل بين صفحات المنصة المختلفة</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/" className="w-full">
                <Button variant="outline" className="w-full h-16 text-lg">
                  الصفحة الرئيسية
                </Button>
              </Link>

              <Link href="/login" className="w-full">
                <Button variant="outline" className="w-full h-16 text-lg">
                  صفحة تسجيل الدخول
                </Button>
              </Link>

              <Link href="/signup" className="w-full">
                <Button variant="outline" className="w-full h-16 text-lg">
                  صفحة إنشاء حساب
                </Button>
              </Link>

              <Link href="/dashboard/student" className="w-full">
                <Button variant="outline" className="w-full h-16 text-lg">
                  لوحة تحكم الطالب
                </Button>
              </Link>

              <Link href="/dashboard/teacher" className="w-full">
                <Button variant="outline" className="w-full h-16 text-lg">
                  لوحة تحكم المدرس
                </Button>
              </Link>

              <Link href="/course/1" className="w-full">
                <Button variant="outline" className="w-full h-16 text-lg">
                  صفحة عرض الدورة (مثال)
                </Button>
              </Link>
            </div>

            <div className="bg-pink-50 p-4 rounded-lg mt-6">
              <h3 className="font-bold text-pink-600 mb-2">ملاحظة:</h3>
              <p className="text-gray-700">
                هذه الصفحة مخصصة للتنقل بين صفحات المشروع المختلفة أثناء التطوير. في الإصدار النهائي، سيتم التنقل بين
                الصفحات من خلال الروابط والأزرار المضمنة في واجهة المستخدم.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
//gadaou.aiii
//gadaouuuuuuuu