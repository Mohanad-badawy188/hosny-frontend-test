"use client";

import { Button } from "@/components/ui/button";
import { logout } from "@/server-actions/auth";
import { Plus, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

interface TeacherHeaderProps {
  onCreateCourse: () => void;
}

export default function TeacherHeader({ onCreateCourse }: TeacherHeaderProps) {
  const router = useRouter();
  
  return (
    <div className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center">
              <img
                src="/icon2.png"
                alt="Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="mr-4">
              <h1 
                onClick={() => router.push("/teacher/dashboard")}
                className="text-2xl font-bold text-gray-900 cursor-pointer transition-colors"
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#873b6f';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '';
                }}
              >
                لوحة تحكم المدرس
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={onCreateCourse}
              className="text-white"
              style={{ backgroundColor: '#873b6f' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#6d2f5a';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#873b6f';
              }}
            >
              <Plus className="w-4 h-4 ml-2" />
              إنشاء دورة جديدة
            </Button>
            <Button
              onClick={() => logout()}
              variant="outline"
              className="text-red-600 border-red-600 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 ml-2" />
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
