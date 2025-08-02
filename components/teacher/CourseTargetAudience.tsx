"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Plus } from "lucide-react";

interface CourseTargetAudienceProps {
  targetAudience: string[];
  setTargetAudience: (audience: string[]) => void;
}

export default function CourseTargetAudience({
  targetAudience,
  setTargetAudience,
}: CourseTargetAudienceProps) {
  const [newAudience, setNewAudience] = useState("");

  const addAudience = () => {
    if (newAudience.trim() && !targetAudience.includes(newAudience.trim())) {
      setTargetAudience([...targetAudience, newAudience.trim()]);
      setNewAudience("");
    }
  };

  const removeAudience = (audienceToRemove: string) => {
    setTargetAudience(
      targetAudience.filter((audience) => audience !== audienceToRemove)
    );
  };

  const handleAudienceKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addAudience();
    }
  };

  return (
    <div>
      <Label className="block text-sm font-medium text-gray-700 mb-2">
        الجمهور المستهدف (اختياري)
      </Label>
      <div className="space-y-3">
        {/* Add audience input */}
        <div className="flex gap-2">
          <Input
            value={newAudience}
            onChange={(e) => setNewAudience(e.target.value)}
            onKeyPress={handleAudienceKeyPress}
            placeholder="مثال: المبتدئين في البرمجة، طلاب الجامعة، المهنيين"
            className="flex-1"
          />
          <Button
            type="button"
            onClick={addAudience}
            disabled={!newAudience.trim()}
            className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        {/* Audience display */}
        {targetAudience.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {targetAudience.map((audience, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-purple-100 text-purple-800 border border-purple-200 px-3 py-1"
              >
                <span>{audience}</span>
                <button
                  type="button"
                  onClick={() => removeAudience(audience)}
                  className="mr-2 text-purple-600 hover:text-purple-800"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}

        {targetAudience.length === 0 && (
          <p className="text-gray-500 text-sm">
            لم يتم إضافة أي جمهور مستهدف بعد
          </p>
        )}
      </div>
    </div>
  );
}
