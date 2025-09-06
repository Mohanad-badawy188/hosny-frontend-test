"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Users, Award } from "lucide-react";

export default function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Shield,
      title: "الشمولية",
      description:
        "منهجيات وتطبيقات شاملة تغطي جميع جوانب التعلم والتطوير المهني",
      color: "from-[#c44c6b] to-[#ad445f]",
      delay: 0,
    },
    {
      icon: Users,
      title: "الضمان الذهبي",
      description:
        "ضمانة جودة تعليمية عالية مع أفضل المدربين المعتمدين في المملكة",
      color: "from-[#c44c6b] to-[#ad445f]",
      delay: 0.2,
    },
    {
      icon: Award,
      title: "سهولة الوصول",
      description:
        "تعلم بسهولة من أي مكان وفي أي وقت مع منصة تعليمية متطورة ومرنة",
      color: "from-[#c44c6b] to-[#ad445f]",
      delay: 0.4,
    },
  ];

  return (
    <section
      id="features-section"
      ref={ref}
      className="py-20 bg-white relative overflow-hidden"
    >
      {/* Corner Gradient Fades */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Top-left corner fade - curved */}
        <div
          className="absolute top-0 left-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 0% 0%, #c44c6b 0%, #c44c6b 30%, transparent 50%)`,
            opacity: 0.18,
          }}
        />

        {/* Top-right corner fade - curved */}
        <div
          className="absolute top-0 right-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 100% 0%, #ad445f 0%, #ad445f 30%, transparent 50%)`,
            opacity: 0.18,
          }}
        />

        {/* Bottom-left corner fade - curved */}
        <div
          className="absolute bottom-0 left-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 0% 100%, #ad445f 0%, #ad445f 25%, transparent 45%)`,
            opacity: 0.15,
          }}
        />

        {/* Bottom-right corner fade - curved */}
        <div
          className="absolute bottom-0 right-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 100% 100%, #c44c6b 0%, #c44c6b 25%, transparent 45%)`,
            opacity: 0.15,
          }}
        />
      </div>

      {/* Background Decorations */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-r from-[#c44c6b]/20 to-[#ad445f]/20 rounded-full opacity-30"
      />
      <motion.div
        animate={{
          rotate: -360,
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 25,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute bottom-10 left-10 w-24 h-24 bg-gradient-to-r from-[#ad445f]/20 to-[#c44c6b]/20 rounded-full opacity-30"
      />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent">
              ما الذي يميز منصة حسني التعليمية؟
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={
                isInView
                  ? {
                      opacity: 1,
                      y: 0,
                      rotateX: 0,
                    }
                  : {}
              }
              transition={{
                duration: 0.8,
                delay: feature.delay,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{
                y: -10,
                rotateX: 5,
                boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
              }}
              className="group cursor-pointer perspective-1000"
            >
              <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform-gpu relative overflow-hidden">
                {/* Background Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />

                {/* Icon */}
                <motion.div
                  whileHover={{
                    scale: 1.2,
                    rotate: 360,
                  }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 mx-auto shadow-lg`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <motion.h3
                  className="text-2xl font-bold text-center mb-4 text-gray-800 group-hover:text-gray-900 transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  {feature.title}
                </motion.h3>

                <motion.p
                  className="text-gray-600 text-center leading-relaxed group-hover:text-gray-700 transition-colors"
                  initial={{ opacity: 0.8 }}
                  whileHover={{ opacity: 1 }}
                >
                  {feature.description}
                </motion.p>

                {/* Hover Effect */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  className="absolute top-4 right-4 w-3 h-3 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
