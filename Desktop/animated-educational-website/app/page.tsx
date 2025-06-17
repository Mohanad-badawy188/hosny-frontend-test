"use client"

import { motion } from "framer-motion"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import SubjectsSection from "@/components/subjects-section"
import PartnersSection from "@/components/partners-section"
import FeaturesSection from "@/components/features-section"
import LearningExperience from "@/components/learning-experience"
import UniversitiesSection from "@/components/universities-section"
import CoursesSection from "@/components/courses-section"
import TestimonialsSection from "@/components/testimonials-section"
import StatsSection from "@/components/stats-section"
import FAQSection from "@/components/faq-section"
import NewsletterSection from "@/components/newsletter-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50"
    >
      <Header />
      <HeroSection />
      <SubjectsSection />
      <PartnersSection />
      <FeaturesSection />
      <LearningExperience />
      <UniversitiesSection />
      <CoursesSection />
      <TestimonialsSection />
      <StatsSection />
      <FAQSection />
      <NewsletterSection />
      <Footer />
    </motion.div>
  )
}
