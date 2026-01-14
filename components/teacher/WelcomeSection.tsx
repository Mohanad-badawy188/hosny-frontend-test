"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { getUser, User } from "@/server-actions/auth";
import { useEffect, useState } from "react";

export default function WelcomeSection() {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUser();
      setUser(user);
    };
    fetchUser();
  }, []);
  console.log(user);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <Card className="text-white border-0" style={{ backgroundColor: '#873b6f' }}>
        <CardContent className="p-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">مرحباً {user?.name}!</h2>
            <p className="text-lg" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
              شارك معرفتك وساعد الطلاب على تحقيق أهدافهم
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
