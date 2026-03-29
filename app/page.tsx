"use client";

import { motion } from "framer-motion";
import { Suspense, lazy } from "react";
import HeroSection from "@/components/hero-section";
import Navbar from "@/components/navbar";
import ServicesSection from "@/components/services-section";
import GuaranteeCardSection from "@/components/guarantee-card-section";
import SubjectsSection from "@/components/subjects-section";
import FeaturesSection from "@/components/features-section";
import { HomePageThemeProvider, useHomePageTheme } from "@/contexts/HomePageThemeContext";
import { cn } from "@/lib/utils";
// Lazy load sections that are truly below the fold
const CoursesSection = lazy(() => import("@/components/courses-section"));
const TestimonialsSection = lazy(
  () => import("@/components/testimonials-section")
);
const FAQSection = lazy(() => import("@/components/faq-section"));
const Footer = lazy(() => import("@/components/footer"));

const SectionLoader = () => (
  <div className="py-20">
    <div className="container mx-auto px-6">
      <div className="animate-pulse">
        <div className="mb-4 h-8 rounded bg-gray-200 dark:bg-zinc-700"></div>
        <div className="mb-2 h-4 rounded bg-gray-200 dark:bg-zinc-700"></div>
        <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-zinc-700"></div>
      </div>
    </div>
  </div>
);

function HomeInner() {
  const theme = useHomePageTheme();
  const isDark = theme?.isDark ?? false;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={cn(
        "husni-home-root min-h-screen bg-background text-foreground",
        isDark && "dark"
      )}
    >
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <GuaranteeCardSection />

      <Suspense fallback={<SectionLoader />}>
        <CoursesSection />
      </Suspense>

      <SubjectsSection />
      <FeaturesSection />
      <Suspense fallback={<SectionLoader />}>
        <TestimonialsSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <FAQSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <Footer />
      </Suspense>
    </motion.div>
  );
}

export default function Home() {
  return (
    <HomePageThemeProvider>
      <HomeInner />
    </HomePageThemeProvider>
  );
}
//gadaou.ai
// Deploy trigger - PR #9 merged
