"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Update the navItems array to include proper links to the new pages
  const navItems = [
    { name: "الرئيسية", href: "/" },
    { name: "المواد", href: "#subjects" },
    { name: "من نحن", href: "#about" },
    { name: "الضمان الذهبي", href: "#guarantee" },
    { name: "انضم الآن", href: "#join" },
  ]

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/95 backdrop-blur-lg shadow-xl border-b border-purple-100" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{
              scale: 1.1,
              rotate: [0, -5, 5, 0],
              boxShadow: "0 10px 25px rgba(236, 72, 153, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 800, damping: 25 }}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <motion.div
              className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center relative overflow-hidden"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.4 }}
              />
              <span className="text-white font-bold text-xl relative z-10">ح</span>
            </motion.div>
            <span className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              حسني
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 + 0.15 }}
                whileHover={{
                  scale: 1.1,
                  color: "#ec4899",
                  y: -2,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 800, damping: 25 }}
                className="text-gray-700 hover:text-pink-500 font-medium transition-all duration-150 relative group cursor-pointer"
              >
                {item.name}
                <motion.div
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500"
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.15 }}
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg opacity-0"
                  whileHover={{ opacity: 0.2, scale: 1.1 }}
                  transition={{ duration: 0.1 }}
                />
              </motion.a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.div
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(236, 72, 153, 0.2)",
                y: -2,
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 800, damping: 25 }}
            >
              <Button
                variant="outline"
                className="border-pink-300 text-pink-600 hover:bg-pink-50 transition-all duration-150 relative overflow-hidden group"
                onClick={() => (window.location.href = "/login")}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-pink-50 to-purple-50"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.15 }}
                />
                <span className="relative z-10">تسجيل الدخول</span>
              </Button>
            </motion.div>
            <motion.div
              whileHover={{
                scale: 1.05,
                boxShadow: "0 15px 30px rgba(236, 72, 153, 0.4)",
                y: -2,
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 800, damping: 25 }}
            >
              <Button
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-150 relative overflow-hidden group"
                onClick={() => (window.location.href = "/signup")}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10">انضم الآن</span>
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{
              scale: 1.1,
              backgroundColor: "rgba(236, 72, 153, 0.1)",
            }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <motion.div animate={{ rotate: isMobileMenuOpen ? 180 : 0 }} transition={{ duration: 0.15 }}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.div>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: isMobileMenuOpen ? 1 : 0,
            height: isMobileMenuOpen ? "auto" : 0,
          }}
          transition={{ duration: 0.15 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-4">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{
                  x: 10,
                  color: "#ec4899",
                  backgroundColor: "rgba(236, 72, 153, 0.05)",
                }}
                className="block text-gray-700 hover:text-pink-500 font-medium transition-all duration-150 p-2 rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </motion.a>
            ))}
            <div className="flex flex-col space-y-2 pt-4">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant="outline"
                  className="border-pink-300 text-pink-600 w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false)
                    window.location.href = "/login"
                  }}
                >
                  تسجيل الدخول
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  className="bg-gradient-to-r from-pink-500 to-purple-600 text-white w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false)
                    window.location.href = "/signup"
                  }}
                >
                  انضم الآن
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.header>
  )
}
