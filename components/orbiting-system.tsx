"use client";

import { motion } from "framer-motion";
import { Atom, FlaskConical, PieChart, Microscope, TrendingUp } from "lucide-react";

function Orbit3() {
  return (
    <motion.div
      className="absolute left-[227px] size-[532px] top-[237px]"
      animate={{ rotate: 360 }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      style={{ originX: 0.5, originY: 0.5 }}
    >
      <svg className="block size-full text-[#e5e5e5] dark:text-zinc-600" fill="none" preserveAspectRatio="none" viewBox="0 0 532 532">
        <circle cx="266" cy="266" r="265.5" stroke="currentColor" strokeWidth="1" />
      </svg>
      {/* Physics - Atom */}
      <div className="absolute left-[1px] top-[123px] flex size-[54px] items-center justify-center rounded-full bg-[#873B6F] shadow-[0_0_20px_rgba(135,59,111,0.4)]">
        <Atom className="size-7 text-white" strokeWidth={1.5} />
      </div>
      {/* Chemistry - Flask */}
      <div className="absolute left-[478px] top-[350px] flex size-[54px] items-center justify-center rounded-full bg-[#C24968] shadow-[0_0_20px_rgba(194,73,104,0.4)]">
        <FlaskConical className="size-7 text-white" strokeWidth={1.5} />
      </div>
    </motion.div>
  );
}

function Orbit1() {
  return (
    <motion.div
      className="absolute h-[996px] left-0 top-0 w-[986px]"
      animate={{ rotate: 360 }}
      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      style={{ originX: 0.5, originY: 0.5 }}
    >
      <svg className="block size-full text-[#e5e5e5] dark:text-zinc-600" fill="none" preserveAspectRatio="none" viewBox="0 0 986 996">
        <circle cx="493" cy="503" r="492.5" stroke="currentColor" strokeWidth="1" />
      </svg>
      {/* Science - Microscope */}
      <div className="absolute left-[597px] top-[0px] flex size-[54px] items-center justify-center rounded-full bg-[#873B6F] shadow-[0_0_20px_rgba(135,59,111,0.4)]">
        <Microscope className="size-7 text-white" strokeWidth={1.5} />
      </div>
      {/* Calculus - Graph */}
      <div className="absolute left-[923px] top-[658px] flex size-[54px] items-center justify-center rounded-full bg-[#C24968] shadow-[0_0_20px_rgba(194,73,104,0.4)]">
        <TrendingUp className="size-7 text-white" strokeWidth={1.5} />
      </div>
      {/* Mathematics - Pi */}
      <div className="absolute left-[6px] top-[299px] flex size-[54px] items-center justify-center rounded-full bg-[#FDA04A] shadow-[0_0_20px_rgba(253,160,74,0.4)]">
        <PieChart className="size-7 text-white" strokeWidth={1.5} />
      </div>
      {/* Physics - Atom */}
      <div className="absolute left-[325px] top-[942px] flex size-[54px] items-center justify-center rounded-full bg-[#873B6F] shadow-[0_0_20px_rgba(135,59,111,0.4)]">
        <Atom className="size-7 text-white" strokeWidth={1.5} />
      </div>
    </motion.div>
  );
}

function Orbit2() {
  return (
    <motion.div
      className="absolute left-[100px] size-[786px] top-[110px]"
      animate={{ rotate: -360 }}
      transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      style={{ originX: 0.5, originY: 0.5 }}
    >
      <svg className="block size-full text-[#e5e5e5] dark:text-zinc-600" fill="none" preserveAspectRatio="none" viewBox="0 0 786 786">
        <circle cx="393" cy="393" r="392.5" stroke="currentColor" strokeWidth="1" />
      </svg>
      {/* Mathematics - Pi */}
      <div className="absolute left-[19px] top-[548px] flex size-[54px] items-center justify-center rounded-full bg-[#FDA04A] shadow-[0_0_20px_rgba(253,160,74,0.4)]">
        <PieChart className="size-7 text-white" strokeWidth={1.5} />
      </div>
      {/* Calculus - Graph */}
      <div className="absolute left-[699px] top-[149px] flex size-[54px] items-center justify-center rounded-full bg-[#FDA04A] shadow-[0_0_20px_rgba(253,160,74,0.4)]">
        <TrendingUp className="size-7 text-white" strokeWidth={1.5} />
      </div>
      {/* Chemistry - Flask */}
      <div className="absolute left-[202px] top-[9px] flex size-[54px] items-center justify-center rounded-full bg-[#C24968] shadow-[0_0_20px_rgba(194,73,104,0.4)]">
        <FlaskConical className="size-7 text-white" strokeWidth={1.5} />
      </div>
      {/* Science - Microscope */}
      <div className="absolute left-[618px] top-[659px] flex size-[54px] items-center justify-center rounded-full bg-[#873B6F] shadow-[0_0_20px_rgba(135,59,111,0.4)]">
        <Microscope className="size-7 text-white" strokeWidth={1.5} />
      </div>
    </motion.div>
  );
}

export default function OrbitingSystem() {
  return (
    <div className="relative size-full">
      <Orbit3 />
      <Orbit1 />
      <Orbit2 />
    </div>
  );
}
