"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SuggestCourseModal } from "@/components/modals/SuggestCourseModal";

interface SuggestCourseCardProps {
  index?: number;
}

export default function SuggestCourseCard({ index = 0 }: SuggestCourseCardProps) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50, rotateY: -15 }}
        animate={{ opacity: 1, y: 0, rotateY: 0 }}
        transition={{
          duration: 0.35,
          delay: Math.min(index, 5) * 0.04,
          type: "spring",
          stiffness: 100,
        }}
        whileHover={{
          y: -15,
          rotateY: 5,
          boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
        }}
        className="group cursor-pointer perspective-1000 h-full"
        onClick={() => setShowModal(true)}
      >
        <Card className="flex h-full min-h-[320px] transform-gpu flex-col items-center justify-center gap-4 overflow-visible rounded-2xl border-2 border-dashed border-[#873b6f]/40 bg-white/80 p-6 text-center backdrop-blur-sm shadow-xl transition-all duration-500 hover:border-[#873b6f] hover:shadow-2xl dark:border-zinc-600 dark:bg-card/90">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#873b6f]/10 text-[#873b6f] transition-colors duration-300 group-hover:bg-[#873b6f] group-hover:text-white">
            <Lightbulb className="h-8 w-8" />
          </div>

          <h3 className="text-lg font-bold text-gray-900 sm:text-xl dark:text-zinc-100">
            لم تجد مادتك؟
          </h3>

          <p className="max-w-[240px] text-sm leading-relaxed text-gray-600 dark:text-zinc-300">
            اقترح علينا المادة التي تريدها وسنعمل على إضافتها في أقرب وقت.
          </p>

          <Button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowModal(true);
            }}
            className="mt-1 gap-2 bg-[#873b6f] font-semibold text-white hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            اقترح مادة
          </Button>
        </Card>
      </motion.div>

      <SuggestCourseModal open={showModal} onOpenChange={setShowModal} />
    </>
  );
}
