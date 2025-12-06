import { motion } from "framer-motion";
import { CardHeader } from "@/components/ui/card";
import Image from "next/image";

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
        <Image
          src="/logo new 2.png"
          alt="Logo"
          width={160}
          height={160}
          className="object-contain"
        />
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-3xl font-bold bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent"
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
