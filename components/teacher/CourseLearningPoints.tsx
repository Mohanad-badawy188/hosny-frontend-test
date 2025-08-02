"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { X, Plus } from "lucide-react";

interface CourseLearningPointsProps {
  learningPoints: string[];
  setLearningPoints: (points: string[]) => void;
}

export default function CourseLearningPoints({
  learningPoints,
  setLearningPoints,
}: CourseLearningPointsProps) {
  const [newLearningPoint, setNewLearningPoint] = useState("");

  const addLearningPoint = () => {
    if (
      newLearningPoint.trim() &&
      !learningPoints.includes(newLearningPoint.trim())
    ) {
      setLearningPoints([...learningPoints, newLearningPoint.trim()]);
      setNewLearningPoint("");
    }
  };

  const removeLearningPoint = (pointToRemove: string) => {
    setLearningPoints(
      learningPoints.filter((point) => point !== pointToRemove)
    );
  };

  const handleLearningPointKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addLearningPoint();
    }
  };

  return (
    <div>
      <Label className="block text-sm font-medium text-gray-700 mb-2">
        ما ستتعلمه في هذه الدورة (اختياري)
      </Label>
      <div className="space-y-3">
        <div className="flex gap-2">
          <Input
            value={newLearningPoint}
            onChange={(e) => setNewLearningPoint(e.target.value)}
            onKeyPress={handleLearningPointKeyPress}
            placeholder="أدخل نقطة تعليمية جديدة"
            className="flex-1"
          />
          <Button
            type="button"
            onClick={addLearningPoint}
            disabled={!newLearningPoint.trim()}
            className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        {learningPoints.length > 0 && (
          <div className="space-y-2">
            {learningPoints.map((point, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-blue-50 text-blue-800 px-3 py-2 rounded-lg"
              >
                <span className="text-sm">• {point}</span>
                <button
                  type="button"
                  onClick={() => removeLearningPoint(point)}
                  className="text-blue-600 hover:text-blue-800 mr-auto"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {learningPoints.length === 0 && (
          <p className="text-gray-500 text-sm">
            لم يتم إضافة أي نقاط تعليمية بعد
          </p>
        )}
      </div>
    </div>
  );
}
