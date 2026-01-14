"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { X, Plus } from "lucide-react";

interface Faq {
  question: string;
  answer: string;
}

interface CourseFaqsProps {
  faqs: Faq[];
  setFaqs: (faqs: Faq[]) => void;
}

export default function CourseFaqs({ faqs, setFaqs }: CourseFaqsProps) {
  const [newFaq, setNewFaq] = useState({ question: "", answer: "" });

  const addFaq = () => {
    if (newFaq.question.trim() && newFaq.answer.trim()) {
      setFaqs([...faqs, { ...newFaq }]);
      setNewFaq({ question: "", answer: "" });
    }
  };

  const removeFaq = (indexToRemove: number) => {
    setFaqs(faqs.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div>
      <Label className="block text-sm font-medium text-gray-700 mb-2">
        الأسئلة الشائعة (اختياري)
      </Label>
      <div className="space-y-4">
        <div className="space-y-3 p-4 border border-gray-200 rounded-lg">
          <div>
            <Label className="block text-sm font-medium text-gray-600 mb-1">
              السؤال
            </Label>
            <Input
              value={newFaq.question}
              onChange={(e) =>
                setNewFaq({ ...newFaq, question: e.target.value })
              }
              placeholder="أدخل السؤال"
              className="w-full"
            />
          </div>
          <div>
            <Label className="block text-sm font-medium text-gray-600 mb-1">
              الإجابة
            </Label>
            <Textarea
              value={newFaq.answer}
              onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
              placeholder="أدخل الإجابة"
              rows={3}
              className="w-full"
            />
          </div>
          <Button
            type="button"
            onClick={addFaq}
            disabled={!newFaq.question.trim() || !newFaq.answer.trim()}
            className="w-full text-white"
            style={{ backgroundColor: '#873b6f' }}
            onMouseEnter={(e) => {
              if (newFaq.question.trim() && newFaq.answer.trim()) {
                e.currentTarget.style.backgroundColor = '#6d2f5a';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#873b6f';
            }}
          >
            <Plus className="w-4 h-4 ml-2" />
            إضافة السؤال
          </Button>
        </div>

        {faqs.length > 0 && (
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4 bg-gray-50"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-gray-800 text-sm">
                    {faq.question}
                  </h4>
                  <button
                    type="button"
                    onClick={() => removeFaq(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-gray-600 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        )}

        {faqs.length === 0 && (
          <p className="text-gray-500 text-sm">
            لم يتم إضافة أي أسئلة شائعة بعد
          </p>
        )}
      </div>
    </div>
  );
}
