"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { X, Plus } from "lucide-react";

interface CourseRequirementsProps {
  requirements: string[];
  setRequirements: (requirements: string[]) => void;
}

export default function CourseRequirements({
  requirements,
  setRequirements,
}: CourseRequirementsProps) {
  const [newRequirement, setNewRequirement] = useState("");

  const addRequirement = () => {
    if (
      newRequirement.trim() &&
      !requirements.includes(newRequirement.trim())
    ) {
      setRequirements([...requirements, newRequirement.trim()]);
      setNewRequirement("");
    }
  };

  const removeRequirement = (requirementToRemove: string) => {
    setRequirements(requirements.filter((req) => req !== requirementToRemove));
  };

  const handleRequirementKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addRequirement();
    }
  };

  return (
    <div>
      <Label className="block text-sm font-medium text-gray-700 mb-2">
        المتطلبات (اختياري)
      </Label>
      <div className="space-y-3">
        <div className="flex gap-2">
          <Input
            value={newRequirement}
            onChange={(e) => setNewRequirement(e.target.value)}
            onKeyPress={handleRequirementKeyPress}
            placeholder="أدخل متطلب جديد"
            className="flex-1"
          />
          <Button
            type="button"
            onClick={addRequirement}
            disabled={!newRequirement.trim()}
            className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        {requirements.length > 0 && (
          <div className="space-y-2">
            {requirements.map((requirement, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-green-50 text-green-800 px-3 py-2 rounded-lg"
              >
                <span className="text-sm">• {requirement}</span>
                <button
                  type="button"
                  onClick={() => removeRequirement(requirement)}
                  className="text-green-600 hover:text-green-800 mr-auto"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {requirements.length === 0 && (
          <p className="text-gray-500 text-sm">لم يتم إضافة أي متطلبات بعد</p>
        )}
      </div>
    </div>
  );
}
