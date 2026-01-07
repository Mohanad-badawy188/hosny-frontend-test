"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Edit2, Save, X, Loader2 } from "lucide-react";
import { getTeacherBio, updateTeacherBio } from "@/server-actions/teacher";
import { toast } from "react-toastify";

export default function TeacherBioSection() {
  const [bio, setBio] = useState<string>("");
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [editBio, setEditBio] = useState<string>("");

  useEffect(() => {
    loadBio();
  }, []);

  const loadBio = async () => {
    try {
      setIsLoading(true);
      const response = await getTeacherBio();
      setBio(response.bio || "");
      setEditBio(response.bio || "");
    } catch (error) {
      console.error("Error loading bio:", error);
      toast.error("حدث خطأ أثناء تحميل الوصف");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = () => {
    setEditBio(bio);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setEditBio(bio);
    setIsEditing(false);
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      const response = await updateTeacherBio(editBio);
      setBio(response.user.bio || "");
      setIsEditing(false);
      toast.success("تم تحديث الوصف بنجاح");
    } catch (error: any) {
      console.error("Error updating bio:", error);
      toast.error(
        error?.message || "حدث خطأ أثناء تحديث الوصف"
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-purple-500" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold">وصف المعلم</CardTitle>
          {!isEditing && (
            <Button
              onClick={handleEdit}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Edit2 className="w-4 h-4" />
              تعديل
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <div className="space-y-4">
            <Textarea
              value={editBio}
              onChange={(e) => setEditBio(e.target.value)}
              placeholder="اكتب وصفك هنا... سيظهر هذا الوصف للطلاب عند زيارة صفحتك"
              className="min-h-[120px]"
              dir="rtl"
            />
            <div className="flex items-center justify-end gap-2">
              <Button
                onClick={handleCancel}
                variant="outline"
                disabled={isSaving}
                className="flex items-center gap-2"
              >
                <X className="w-4 h-4" />
                إلغاء
              </Button>
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    جاري الحفظ...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    حفظ
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {bio ? (
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap" dir="rtl">
                {bio}
              </p>
            ) : (
              <p className="text-gray-400 italic" dir="rtl">
                لا يوجد وصف. اضغط على تعديل لإضافة وصفك الذي سيظهر للطلاب عند زيارة صفحتك.
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

