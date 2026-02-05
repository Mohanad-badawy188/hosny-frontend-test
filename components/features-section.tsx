"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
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
      color: "from-[#873b6f] to-[#873b6f]",
      delay: 0,
    },
    {
      icon: Users,
      title: "الضمان الذهبي",
      description:
        "ضمانة جودة تعليمية عالية مع أفضل المدربين المعتمدين في المملكة",
      color: "from-[#873b6f] to-[#873b6f]",
      delay: 0.2,
    },
    {
      icon: Award,
      title: "سهولة الوصول",
      description:
        "تعلم بسهولة من أي مكان وفي أي وقت مع منصة تعليمية متطورة ومرنة",
      color: "from-[#873b6f] to-[#873b6f]",
      delay: 0.4,
    },
  ];

  return (
    <section
      id="features-section"
      ref={ref}
      className="py-8 bg-white"
      dir="rtl"
    >

      <div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-right mb-8 px-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-2 flex items-center gap-2 ml-auto" dir="rtl" style={{lineHeight: '1.4', paddingTop: '0', paddingBottom: '0.1rem'}}>
            <Image
              src="/icon2.png"
              alt="Bullet point"
              width={80}
              height={80}
              className="object-contain transition-all duration-300 hover:scale-110 hover:rotate-12 hover:drop-shadow-lg cursor-pointer"
            />
            <span style={{lineHeight: '1.4', paddingTop: '0.5rem', paddingBottom: '0.5rem', display: 'inline-block'}}>
              <span className="bg-gradient-to-r from-[#873b6f] to-black bg-clip-text text-transparent" style={{lineHeight: '1.4', display: 'inline-block', paddingBottom: '0.2rem'}}>ما الذي يميز منصة حسني التعليمية؟</span>
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 px-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: feature.delay,
                type: "spring",
                stiffness: 100,
              }}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out group cursor-pointer relative overflow-hidden">
                {/* Light effect from edges */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
                  <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 border-2 border-[#873b6f] rounded-full flex items-center justify-center mb-4 group-hover:bg-gradient-to-r group-hover:from-[#873b6f] group-hover:to-[#873b6f] group-hover:border-transparent transition-all duration-500">
                    <feature.icon className="w-6 h-6 text-[#873b6f] group-hover:text-white transition-colors duration-500" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-[#873b6f] transition-colors duration-500">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-500 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Luxury Separator Line */}
      <div className="relative mt-16 mb-8">
        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-black to-transparent"></div>
      </div>
    </section>
  );
}
