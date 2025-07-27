"use client"

import { motion } from "framer-motion"
import { Suspense, lazy } from "react"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import SubjectsSection from "@/components/subjects-section"
import PartnersSection from "@/components/partners-section"
import FeaturesSection from "@/components/features-section"
import LearningExperience from "@/components/learning-experience"

// Lazy load sections that are truly below the fold
const UniversitiesSection = lazy(() => import("@/components/universities-section"))
const CoursesSection = lazy(() => import("@/components/courses-section"))
const TestimonialsSection = lazy(() => import("@/components/testimonials-section"))
const StatsSection = lazy(() => import("@/components/stats-section"))
const FAQSection = lazy(() => import("@/components/faq-section"))
const NewsletterSection = lazy(() => import("@/components/newsletter-section"))
const Footer = lazy(() => import("@/components/footer"))

// Loading component for lazy-loaded sections
const SectionLoader = () => (
  <div className="py-20">
    <div className="container mx-auto px-6">
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded mb-4"></div>
        <div className="h-4 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      </div>
    </div>
  </div>
)

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50"
    >
      <Header />
      <HeroSection />
      <SubjectsSection />
      <PartnersSection />
      <FeaturesSection />
      <LearningExperience />
      
      {/* Lazy loaded sections with Suspense */}
      <Suspense fallback={<SectionLoader />}>
        <UniversitiesSection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <CoursesSection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <TestimonialsSection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <StatsSection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <FAQSection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <NewsletterSection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <Footer />
      </Suspense>
    </motion.div>
  )
}
