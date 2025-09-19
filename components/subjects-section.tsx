"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Calculator,
  Atom,
  Globe,
  BookOpen,
  Palette,
  Music,
  Microscope,
  Languages,
} from "lucide-react";

export default function SubjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const router = useRouter();

  const subjects = [
    {
      name: "الرياضيات",
      icon: Calculator,
      color: "from-blue-500 to-blue-600",
    },
    {
      name: "الفيزياء",
      icon: Atom,
      color: "from-purple-500 to-purple-600",
    },
    {
      name: "الكيمياء",
      icon: Microscope,
      color: "from-green-500 to-green-600",
    },
    {
      name: "الأحياء",
      icon: BookOpen,
      color: "from-emerald-500 to-emerald-600",
    },
    {
      name: "التاريخ",
      icon: Globe,
      color: "from-orange-500 to-orange-600",
    },
    {
      name: "الجغرافيا",
      icon: Globe,
      color: "from-teal-500 to-teal-600",
    },
    {
      name: "اللغة العربية",
      icon: Languages,
      color: "from-red-500 to-red-600",
    },
    {
      name: "اللغة الإنجليزية",
      icon: Languages,
      color: "from-indigo-500 to-indigo-600",
    },
    {
      name: "الفنون",
      icon: Palette,
      color: "from-pink-500 to-pink-600",
    },
    {
      name: "الموسيقى",
      icon: Music,
      color: "from-yellow-500 to-yellow-600",
    },
  ];

  return (
    <>
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .scroll-container {
          animation: scroll 25s linear infinite;
        }
        .scroll-container:hover {
          animation-play-state: paused;
        }
      `}</style>
      <section
        id="subjects-section"
        ref={ref}
        className="relative pt-0 pb-8 bg-white"
        dir="rtl"
      >
      <div className="relative z-10 container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-right mb-2"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-2 flex items-center gap-2 ml-auto" dir="rtl" style={{lineHeight: '1.4', paddingTop: '0', paddingBottom: '0.1rem'}}>
            <Image
              src="/favi.png"
              alt="Bullet point"
              width={80}
              height={80}
              className="object-contain transition-all duration-300 hover:scale-110 hover:rotate-12 hover:drop-shadow-lg cursor-pointer"
            />
            <span style={{lineHeight: '1.4', paddingTop: '0.5rem', paddingBottom: '0.5rem', display: 'inline-block'}}>
              <span className="text-black" style={{lineHeight: '1.4', display: 'inline-block', paddingBottom: '0.2rem'}}>المواد الدراسية</span>
            </span>
          </h2>
          <p className="text-xl text-gray-700 text-right" style={{marginLeft: 'auto', maxWidth: 'fit-content'}}>
            اكتشف مجموعة متنوعة من المواد الدراسية المميزة مع نخبة من المدرسين
            المحترفين
          </p>
        </motion.div>

        {/* Scrolling Subjects */}
        <div className="flex gap-6 w-max scroll-container mb-16">
            {/* First set of cards */}
            {subjects.map((subject, index) => (
              <div
                key={`first-${subject.name}`}
                className="group cursor-pointer flex-shrink-0"
                onClick={() => {
                  router.push(`/all-courses?subject=${encodeURIComponent(subject.name)}`);
                }}
              >
                <div className="relative bg-white/20 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out group cursor-pointer relative overflow-hidden w-48">
                  {/* Light effect from edges */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c44c6b]/30 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ad445f]/30 to-transparent"></div>
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-[#c44c6b]/30 to-transparent"></div>
                    <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-[#ad445f]/30 to-transparent"></div>
                  </div>
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-12 h-12 border-2 border-[#c44c6b] rounded-full flex items-center justify-center mb-4 group-hover:bg-gradient-to-r group-hover:from-[#c44c6b] group-hover:to-[#ad445f] group-hover:border-transparent transition-all duration-500">
                      <subject.icon className="w-6 h-6 text-[#c44c6b] group-hover:text-white transition-colors duration-500" strokeWidth={2.5} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 group-hover:text-[#c44c6b] transition-colors duration-500">
                      {subject.name}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Second set for seamless loop */}
            {subjects.map((subject, index) => (
              <div
                key={`second-${subject.name}`}
                className="group cursor-pointer flex-shrink-0"
                onClick={() => {
                  router.push(`/all-courses?subject=${encodeURIComponent(subject.name)}`);
                }}
              >
                <div className="relative bg-white/20 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out group cursor-pointer relative overflow-hidden w-48">
                  {/* Light effect from edges */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c44c6b]/30 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ad445f]/30 to-transparent"></div>
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-[#c44c6b]/30 to-transparent"></div>
                    <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-[#ad445f]/30 to-transparent"></div>
                  </div>
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-12 h-12 border-2 border-[#c44c6b] rounded-full flex items-center justify-center mb-4 group-hover:bg-gradient-to-r group-hover:from-[#c44c6b] group-hover:to-[#ad445f] group-hover:border-transparent transition-all duration-500">
                      <subject.icon className="w-6 h-6 text-[#c44c6b] group-hover:text-white transition-colors duration-500" strokeWidth={2.5} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 group-hover:text-[#c44c6b] transition-colors duration-500">
                      {subject.name}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Luxury Separator Line */}
      <div className="relative mt-1 mb-8">
        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-black to-transparent"></div>
      </div>
    </section>
    </>
  );
}