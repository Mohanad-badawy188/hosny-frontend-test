"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export default function WelcomeSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <Card className="bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] text-white border-0">
        <CardContent className="p-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">مرحباً د. أحمد!</h2>
            <p className="text-pink-100 text-lg">
              شارك معرفتك وساعد الطلاب على تحقيق أهدافهم
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
