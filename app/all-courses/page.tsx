"use client"

import { useState, useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import {
  Search,
  Star,
  Clock,
  BookOpen,
  Grid3X3,
  List,
  Play,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Award,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { motion } from "framer-motion"

interface Course {
  id: number
  title: string
  subtitle: string
  instructor: string
  rating: number
  students: number
  duration: string
  price: number
  originalPrice?: number
  image: string
  category: string
  level: string
  isPopular?: boolean
  isBestseller?: boolean
  isNew?: boolean
}

interface Category {
  id: string
  name: string
  count: number
  icon: string
}

export default function AllCoursesPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedLevel, setSelectedLevel] = useState("all")
  const [sortBy, setSortBy] = useState("popular")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [hoveredCourse, setHoveredCourse] = useState<number | null>(null)

  const categories: Category[] = [
    { id: "all", name: "جميع الفئات", count: 156, icon: "📚" },
    { id: "programming", name: "تطوير البرمجيات", count: 45, icon: "💻" },
    { id: "ai", name: "الذكاء الاصطناعي", count: 23, icon: "🤖" },
    { id: "design", name: "التصميم", count: 32, icon: "🎨" },
    { id: "security", name: "الأمن السيبراني", count: 18, icon: "🔒" },
    { id: "mobile", name: "تطوير التطبيقات", count: 28, icon: "📱" },
    { id: "data", name: "علم البيانات", count: 21, icon: "📊" },
    { id: "business", name: "إدارة الأعمال", count: 19, icon: "💼" },
    { id: "marketing", name: "التسويق الرقمي", count: 15, icon: "📈" },
  ]

  const courses: Course[] = [
    {
      id: 1,
      title: "تطوير الحاسبات المتقدم",
      subtitle: "دورة شاملة في تطوير الحاسبات والبرمجة المتقدمة مع التركيز على أفضل الممارسات",
      instructor: "د. أحمد محمد",
      rating: 4.9,
      students: 2847,
      duration: "12 ساعة",
      price: 299,
      originalPrice: 499,
      image: "/placeholder.svg?height=300&width=400&text=تطوير+الحاسبات",
      category: "programming",
      level: "متقدم",
      isPopular: true,
      isBestseller: true,
    },
    {
      id: 2,
      title: "أساسيات الذكاء الاصطناعي",
      subtitle: "تعلم مبادئ الذكاء الاصطناعي وتطبيقاته في العالم الحقيقي",
      instructor: "د. فاطمة علي",
      rating: 4.8,
      students: 1923,
      duration: "8 ساعات",
      price: 249,
      originalPrice: 399,
      image: "/placeholder.svg?height=300&width=400&text=الذكاء+الاصطناعي",
      category: "ai",
      level: "مبتدئ",
      isPopular: true,
      isNew: true,
    },
    {
      id: 3,
      title: "تصميم واجهات المستخدم",
      subtitle: "إتقان فن تصميم واجهات المستخدم الحديثة والتفاعلية",
      instructor: "أ. سارة أحمد",
      rating: 4.7,
      students: 1654,
      duration: "10 ساعات",
      price: 199,
      originalPrice: 349,
      image: "/placeholder.svg?height=300&width=400&text=تصميم+واجهات",
      category: "design",
      level: "متوسط",
    },
    {
      id: 4,
      title: "أمن المعلومات والحماية",
      subtitle: "تعلم كيفية حماية الأنظمة والبيانات من التهديدات السيبرانية",
      instructor: "د. محمد حسن",
      rating: 4.9,
      students: 1432,
      duration: "15 ساعة",
      price: 349,
      originalPrice: 549,
      image: "/placeholder.svg?height=300&width=400&text=أمن+المعلومات",
      category: "security",
      level: "متقدم",
      isBestseller: true,
    },
    {
      id: 5,
      title: "تطوير تطبيقات الجوال",
      subtitle: "بناء تطبيقات جوال احترافية باستخدام أحدث التقنيات",
      instructor: "أ. عمر خالد",
      rating: 4.6,
      students: 1287,
      duration: "14 ساعة",
      price: 279,
      originalPrice: 449,
      image: "/placeholder.svg?height=300&width=400&text=تطبيقات+الجوال",
      category: "mobile",
      level: "متوسط",
    },
    {
      id: 6,
      title: "علم البيانات والتحليل",
      subtitle: "استخراج الرؤى القيمة من البيانات باستخدام أدوات التحليل المتقدمة",
      instructor: "د. ليلى محمود",
      rating: 4.8,
      students: 1156,
      duration: "11 ساعة",
      price: 259,
      originalPrice: 429,
      image: "/placeholder.svg?height=300&width=400&text=علم+البيانات",
      category: "data",
      level: "متقدم",
      isPopular: true,
    },
    {
      id: 7,
      title: "التسويق الرقمي المتقدم",
      subtitle: "استراتيجيات التسويق الرقمي الحديثة لنمو الأعمال",
      instructor: "أ. نور الدين",
      rating: 4.5,
      students: 987,
      duration: "9 ساعات",
      price: 189,
      originalPrice: 299,
      image: "/placeholder.svg?height=300&width=400&text=التسويق+الرقمي",
      category: "marketing",
      level: "متوسط",
    },
    {
      id: 8,
      title: "إدارة المشاريع الاحترافية",
      subtitle: "تعلم أساليب إدارة المشاريع الحديثة والفعالة",
      instructor: "د. خالد العلي",
      rating: 4.7,
      students: 1234,
      duration: "13 ساعة",
      price: 329,
      originalPrice: 499,
      image: "/placeholder.svg?height=300&width=400&text=إدارة+المشاريع",
      category: "business",
      level: "متقدم",
      isNew: true,
    },
    {
      id: 9,
      title: "تطوير الألعاب بـ Unity",
      subtitle: "إنشاء ألعاب تفاعلية باستخدام محرك Unity",
      instructor: "أ. محمد الشامي",
      rating: 4.6,
      students: 876,
      duration: "16 ساعة",
      price: 399,
      originalPrice: 599,
      image: "/placeholder.svg?height=300&width=400&text=تطوير+الألعاب",
      category: "programming",
      level: "متوسط",
    },
  ]

  // Memoize filtered and sorted courses for better performance
  const { filteredCourses, sortedCourses } = useMemo(() => {
    const filtered = courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === "all" || course.category === selectedCategory
      const matchesLevel = selectedLevel === "all" || course.level === selectedLevel
      return matchesSearch && matchesCategory && matchesLevel
    })

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "popular":
          return b.students - a.students
        case "rating":
          return b.rating - a.rating
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "newest":
          return b.id - a.id
        default:
          return 0
      }
    })

    return { filteredCourses: filtered, sortedCourses: sorted }
  }, [searchQuery, selectedCategory, selectedLevel, sortBy])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10" dir="rtl">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-[#c44c6b]/20 to-[#ad445f]/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-[#ad445f]/20 to-[#c44c6b]/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-[#c44c6b]/10 to-[#ad445f]/10 rounded-full blur-3xl"></div>
        
        {/* Floating Images */}
        <motion.img
          src="/float.png"
          alt="float"
          className="absolute top-16 left-16 w-32 opacity-20 pointer-events-none select-none"
          animate={{ y: [-12, 12, -12], x: [-6, 6, -6], rotate: [0, 6, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.img
          src="/float.png"
          alt="float"
          className="absolute top-1/3 right-24 w-24 opacity-10 pointer-events-none select-none"
          animate={{ y: [8, -8, 8], x: [4, -4, 4], rotate: [0, 4, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        />
        <motion.img
          src="/float.png"
          alt="float"
          className="absolute bottom-12 right-1/4 w-40 opacity-15 pointer-events-none select-none"
          animate={{ y: [-18, 18, -18], x: [-9, 9, -9], rotate: [0, 9, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />
      </div>

      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-50 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="w-16 h-16 relative">
                <Image 
                  src="/logoo.png" 
                  alt="شعار" 
                  fill 
                  className="object-cover rounded-lg shadow-lg border border-white/40 scale-110" 
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent">
                  جميع الدورات
                </h1>
                <p className="text-sm text-gray-600">اكتشف أكثر من 150+ دورة تعليمية</p>
              </div>
            </div>
            <Button
              onClick={() => router.back()}
              variant="outline"
              className="border-gray-300 bg-transparent hover:bg-gradient-to-r hover:from-[#c44c6b] hover:to-[#ad445f] text-gray-600 hover:text-white transition-all duration-300"
            >
              <ArrowRight className="w-4 h-4 mr-1" />
              العودة للرئيسية
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-[#c44c6b]/20 via-white/40 to-[#ad445f]/20"></div>
        
        {/* Hero Section Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.img
            src="/float.png"
            alt="float"
            className="absolute top-8 left-1/4 w-20 opacity-25 pointer-events-none select-none"
            animate={{ y: [-8, 8, -8], x: [-4, 4, -4], rotate: [0, 3, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.img
            src="/float.png"
            alt="float"
            className="absolute top-1/2 right-1/3 w-16 opacity-15 pointer-events-none select-none"
            animate={{ y: [6, -6, 6], x: [3, -3, 3], rotate: [0, -2, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
          <motion.img
            src="/float.png"
            alt="float"
            className="absolute bottom-8 left-1/3 w-28 opacity-20 pointer-events-none select-none"
            animate={{ y: [-10, 10, -10], x: [-5, 5, -5], rotate: [0, 4, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
          <motion.img
            src="/float.png"
            alt="float"
            className="absolute top-1/4 right-1/4 w-12 opacity-10 pointer-events-none select-none"
            animate={{ y: [4, -4, 4], x: [2, -2, 2], rotate: [0, -1, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />
          <motion.img
            src="/float.png"
            alt="float"
            className="absolute bottom-1/4 left-1/4 w-24 opacity-18 pointer-events-none select-none"
            animate={{ y: [-12, 12, -12], x: [-6, 6, -6], rotate: [0, 5, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="opacity-100 translate-y-0 transition-all duration-300">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight py-4 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent">
              ابدأ رحلتك التعليمية اليوم
            </h2>
            <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed">
              اختر من بين مئات الدورات المتخصصة في مختلف المجالات التقنية والإبداعية
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative group">
              <Search className="w-6 h-6 absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 group-focus-within:text-[#c44c6b] transition-colors duration-300" />
              <Input
                placeholder="ابحث عن الدورة التي تريدها..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-14 h-16 text-lg border-gray-300 bg-white/80 backdrop-blur-sm text-gray-800 placeholder-gray-500 focus:border-[#c44c6b] focus:ring-[#c44c6b]/20 transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#c44c6b]/20 to-[#ad445f]/20 rounded-lg opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -z-10 blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        {/* Categories */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 opacity-100 translate-y-0 transition-all duration-300">
            تصفح حسب الفئة
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map((category, index) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 opacity-100 translate-y-0 ${
                  selectedCategory === category.id
                    ? "border-[#c44c6b] bg-gradient-to-br from-[#c44c6b]/20 to-[#ad445f]/20 text-white shadow-2xl shadow-[#c44c6b]/25"
                    : "border-gray-200 bg-white/80 hover:border-gray-300 hover:bg-white text-gray-700 hover:text-gray-900 backdrop-blur-sm"
                }`}
              >
                <div className="text-3xl mb-3">{category.icon}</div>
                <h4 className="font-bold text-sm mb-2">{category.name}</h4>
                <p className="text-xs opacity-70">{category.count} دورة</p>
              </button>
            ))}
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-wrap items-center justify-between gap-6 mb-12 p-6 bg-white/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 shadow-2xl opacity-100 translate-y-0 transition-all duration-300">
          <div className="flex items-center space-x-6 space-x-reverse">
            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
              <SelectTrigger className="w-48 bg-white/80 border-gray-300 text-gray-700">
                <SelectValue placeholder="المستوى" />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-200">
                <SelectItem value="all">جميع المستويات</SelectItem>
                <SelectItem value="مبتدئ">مبتدئ</SelectItem>
                <SelectItem value="متوسط">متوسط</SelectItem>
                <SelectItem value="متقدم">متقدم</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48 bg-white/80 border-gray-300 text-gray-700">
                <SelectValue placeholder="ترتيب حسب" />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-200">
                <SelectItem value="popular">الأكثر شعبية</SelectItem>
                <SelectItem value="rating">الأعلى تقييماً</SelectItem>
                <SelectItem value="newest">الأحدث</SelectItem>
                <SelectItem value="price-low">السعر: من الأقل</SelectItem>
                <SelectItem value="price-high">السعر: من الأعلى</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-4 space-x-reverse">
            <span className="text-gray-700 font-semibold">{sortedCourses.length} دورة متاحة</span>
            <div className="flex border border-gray-300 rounded-xl overflow-hidden bg-white/50">
              <Button
                onClick={() => setViewMode("grid")}
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                className={`rounded-none ${
                  viewMode === "grid"
                    ? "bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                onClick={() => setViewMode("list")}
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                className={`rounded-none ${
                  viewMode === "list"
                    ? "bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Courses Grid/List */}
        <div className={`${viewMode === "grid" ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8" : "space-y-8"}`}>
          {sortedCourses.map((course, index) => (
            <Card
              key={course.id}
              className={`group cursor-pointer border-gray-200/50 bg-white/90 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#c44c6b]/25 opacity-100 translate-y-0 ${
                viewMode === "list" ? "flex" : ""
              }`}
              onMouseEnter={() => setHoveredCourse(course.id)}
              onMouseLeave={() => setHoveredCourse(null)}
              onClick={() => router.push(`/course/${course.id}`)}
            >
              <div className={`relative overflow-hidden ${viewMode === "list" ? "w-80 flex-shrink-0" : ""}`}>
                {/* Course Image */}
                <div
                  className={`bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden ${
                    viewMode === "list" ? "h-full" : "h-56"
                  }`}
                >
                  <img
                    src={course.image || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full flex items-center justify-center backdrop-blur-sm hover:scale-110 transition-transform duration-300 shadow-2xl">
                      <Play className="w-6 h-6 text-white mr-1" />
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-4 right-4 flex flex-col space-y-2">
                    {course.isBestseller && (
                      <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold shadow-lg">
                        <Award className="w-3 h-3 mr-1" />
                        الأكثر مبيعاً
                      </Badge>
                    )}
                    {course.isPopular && (
                      <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold shadow-lg">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        شائع
                      </Badge>
                    )}
                    {course.isNew && (
                      <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold shadow-lg">
                        <Sparkles className="w-3 h-3 mr-1" />
                        جديد
                      </Badge>
                    )}
                  </div>

                  {/* Level Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-gray-800 backdrop-blur-sm border border-gray-200">
                      {course.level}
                    </Badge>
                  </div>
                </div>
              </div>

              <CardContent className={`p-8 ${viewMode === "list" ? "flex-1" : ""}`}>
                {/* Category */}
                <div className="flex items-center space-x-2 space-x-reverse mb-4">
                  <BookOpen className="w-4 h-4 text-[#c44c6b]" />
                  <span className="text-sm text-gray-600 font-medium">
                    {categories.find((c) => c.id === course.category)?.name}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-[#c44c6b] transition-colors duration-300">
                  {course.title}
                </h3>

                {/* Subtitle */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">{course.subtitle}</p>

                {/* Instructor */}
                <div className="flex items-center space-x-2 space-x-reverse mb-4">
                  <div className="w-6 h-6 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full"></div>
                  <span className="text-sm text-gray-700 font-medium">{course.instructor}</span>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between mb-6 text-sm">
                  <div className="flex items-center space-x-1 space-x-reverse bg-gradient-to-r from-amber-500/20 to-orange-500/20 px-3 py-1 rounded-full border border-amber-500/30">
                    <Star className="w-4 h-4 text-amber-400 fill-current" />
                    <span className="font-bold text-amber-600">{course.rating}</span>
                    <span className="text-gray-600">({course.students.toLocaleString()})</span>
                  </div>
                  <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <span className="text-2xl font-black text-gray-800 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] bg-clip-text text-transparent">
                      {course.price} ريال
                    </span>
                    {course.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">{course.originalPrice} ريال</span>
                    )}
                  </div>
                  {course.originalPrice && (
                    <Badge className="bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold">
                      وفر {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}%
                    </Badge>
                  )}
                </div>

                {/* Hover Effect */}
                <div
                  className={`mt-6 transform transition-all duration-300 ${
                    hoveredCourse === course.id ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                >
                  <Button className="w-full bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white font-bold py-3 shadow-lg hover:shadow-[#c44c6b]/25 transition-all duration-300">
                    عرض التفاصيل
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        {sortedCourses.length > 0 && (
          <div className="text-center mt-16 opacity-100 translate-y-0 transition-all duration-300">
            <Button
              variant="outline"
              size="lg"
              className="border-gray-300 bg-transparent hover:bg-gradient-to-r hover:from-[#c44c6b] hover:to-[#ad445f] text-gray-600 hover:text-white hover:border-transparent transition-all duration-300 px-12 py-4 text-lg font-semibold"
            >
              تحميل المزيد من الدورات
            </Button>
          </div>
        )}
      </div>
    </div>
  )
} 