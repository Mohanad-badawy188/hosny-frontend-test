import { motion } from "framer-motion";
import { CardHeader } from "@/components/ui/card";

interface CardHeaderProps {
  title: string;
  subtitle: string;
}

export default function LoginCardHeader({ title, subtitle }: CardHeaderProps) {
  return (
    <CardHeader className="text-center pb-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex justify-center mb-6"
      >
        <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl flex items-center justify-center">
          <span className="text-white font-bold text-2xl">ح</span>
        </div>
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent"
      >
        {title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-gray-600 mt-2"
      >
        {subtitle}
      </motion.p>
    </CardHeader>
  );
}
