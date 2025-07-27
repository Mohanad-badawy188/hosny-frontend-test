"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import {
  ArrowRight,
  Play,
  Star,
  Clock,
  BookOpen,
  Users,
  CheckCircle,
  Share2,
  Heart,
  Globe,
  Target,
  Shield,
  Smartphone,
  BadgeIcon as Certificate,
  Infinity,
  MessageSquare,
  ThumbsUp,
  MoreHorizontal,
  Sparkles,
  TrendingUp,
  Award,
  Zap,
  Gift,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

interface CourseModule {
  id: number
  title: string
  lessons: number
  duration: string
  description: string
  isPreview: boolean
}

interface Review {
  id: number
  user: string
  avatar: string
  rating: number
  date: string
  comment: string
  helpful: number
}

interface Instructor {
  name: string
  title: string
  avatar: string
  bio: string
  students: number
  courses: number
  rating: number
  experience: string
}

export default function CourseOverviewPage() {
  const router = useRouter()
  const params = useParams()
  const courseId = params.id
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")
  const [showFullDescription, setShowFullDescription] = useState(false)


  const course = {
    id: 1,
    title: "تطوير الحاسبات المتقدم",
    subtitle: "دورة شاملة في تطوير الحاسبات والبرمجة المتقدمة مع التركيز على أفضل الممارسات والتقنيات الحديثة",
    description: `هذه الدورة مصممة خصيصاً للمطورين الذين يرغبون في الارتقاء بمهاراتهم البرمجية إلى المستوى التالي. ستتعلم في هذه الدورة أحدث التقنيات والأدوات المستخدمة في تطوير البرمجيات الحديثة، بدءاً من الأساسيات وصولاً إلى المفاهيم المتقدمة.

    سنغطي في هذه الدورة مجموعة واسعة من المواضيع المهمة مثل هندسة البرمجيات، أنماط التصميم، قواعد البيانات المتقدمة، الأمان السيبراني، وتطوير التطبيقات السحابية. كما ستتعلم كيفية استخدام أدوات التطوير الحديثة وأفضل الممارسات في الصناعة.

    الدورة تتضمن مشاريع عملية حقيقية ستساعدك على تطبيق ما تعلمته وبناء محفظة قوية من الأعمال. بنهاية الدورة، ستكون قادراً على تطوير تطبيقات معقدة وحل المشاكل البرمجية المتقدمة بثقة واحترافية.`,
    instructor: {
      name: "د. أحمد محمد العلي",
      title: "خبير تطوير البرمجيات وأستاذ علوم الحاسوب",
      avatar: "/placeholder.svg?height=100&width=100&text=د.أحمد",
      bio: "د. أحمد محمد العلي هو أستاذ علوم الحاسوب في جامعة الملك سعود ومطور برمجيات محترف بخبرة تزيد عن 15 عاماً في مجال تطوير التطبيقات المؤسسية. حاصل على دكتوراه في علوم الحاسوب من جامعة ستانفورد، وقد عمل مع كبرى الشركات التقنية في وادي السيليكون قبل عودته للمملكة العربية السعودية.",
      students: 12847,
      courses: 8,
      rating: 4.9,
      experience: "15+ سنة خبرة",
    },
    rating: 4.9,
    reviewsCount: 2847,
    students: 12847,
    duration: "12 ساعة",
    lessons: 45,
    level: "متقدم",
    language: "العربية",
    price: 299,
    originalPrice: 499,
    discount: 40,
    category: "تطوير البرمجيات",
    tags: ["برمجة", "تطوير", "متقدم", "مشاريع عملية"],
    image: "/placeholder.svg?height=400&width=800&text=تطوير+الحاسبات+المتقدم",
    previewVideo: "/placeholder-video.mp4",
    features: [
      "12 ساعة من المحتوى عالي الجودة",
      "45 درس تفاعلي",
      "15 مشروع عملي",
      "شهادة إتمام معتمدة",
      "وصول مدى الحياة",
      "دعم فني مباشر",
      "تحديثات مجانية",
      "مجتمع طلابي نشط",
    ],
    requirements: [
      "معرفة أساسية بلغة برمجة واحدة على الأقل",
      "فهم مبادئ البرمجة الأساسية",
      "جهاز كمبيوتر مع إمكانية تشغيل بيئات التطوير",
      "اتصال إنترنت مستقر",
    ],
    whatYouWillLearn: [
      "إتقان مفاهيم البرمجة المتقدمة",
      "تطوير تطبيقات معقدة ومتكاملة",
      "استخدام أحدث الأدوات والتقنيات",
      "تطبيق أفضل الممارسات في الصناعة",
      "حل المشاكل البرمجية المعقدة",
      "تصميم أنظمة قابلة للتوسع",
      "العمل مع قواعد البيانات المتقدمة",
      "تطوير واجه��ت برمجة التطبيقات (APIs)",
      "تطبيق مبادئ الأمان السيبراني",
      "نشر التطبيقات على السحابة",
    ],
    targetAudience: [
      "المطورون الذين يرغبون في تطوير مهاراتهم",
      "طلاب علوم الحاسوب المتقدمون",
      "المهندسون الذين يريدون التخصص في البرمجة",
      "أصحاب الأعمال الذين يريدون فهم التطوير",
    ],
    lastUpdated: "نوفمبر 2024",
    createdDate: "يناير 2024",
    isBestseller: true,
    isPopular: true,
    hasSubtitles: true,
    hasCertificate: true,
    hasLifetimeAccess: true,
    hasMoneyBackGuarantee: true,
  }

  const modules: CourseModule[] = [
    {
      id: 1,
      title: "مقدمة في البرمجة المتقدمة",
      lessons: 8,
      duration: "2.5 ساعة",
      description: "نظرة شاملة على مفاهيم البرمجة المتقدمة والأدوات الحديثة",
      isPreview: true,
    },
    {
      id: 2,
      title: "هندسة البرمجيات وأنماط التصميم",
      lessons: 12,
      duration: "3.2 ساعة",
      description: "تعلم أنماط التصميم الأساسية وكيفية تطبيقها في المشاريع الحقيقية",
      isPreview: false,
    },
    {
      id: 3,
      title: "قواعد البيانات المتقدمة",
      lessons: 10,
      duration: "2.8 ساعة",
      description: "العمل مع قواعد البيانات المعقدة والاستعلامات المتقدمة",
      isPreview: false,
    },
    {
      id: 4,
      title: "تطوير واجهات برمجة التطبيقات",
      lessons: 9,
      duration: "2.1 ساعة",
      description: "بناء وتصميم APIs قوية وقابلة للتوسع",
      isPreview: true,
    },
    {
      id: 5,
      title: "الأمان السيبراني في التطبيقات",
      lessons: 6,
      duration: "1.4 ساعة",
      description: "تطبيق مبادئ الأمان وحماية التطبيقات من التهديدات",
      isPreview: false,
    },
  ]

  const reviews: Review[] = [
    {
      id: 1,
      user: "محمد أحمد",
      avatar: "/placeholder.svg?height=50&width=50&text=م.أ",
      rating: 5,
      date: "منذ أسبوعين",
      comment:
        "دورة ممتازة جداً! المحتوى غني ومفصل، والمدرب يشرح بطريقة واضحة ومفهومة. استفدت كثيراً من المشاريع العملية.",
      helpful: 24,
    },
    {
      id: 2,
      user: "فاطمة علي",
      avatar: "/placeholder.svg?height=50&width=50&text=ف.ع",
      rating: 5,
      date: "منذ شهر",
      comment: "أفضل دورة تطوير حضرتها على الإطلاق. المحتوى محدث ويواكب أحدث التقنيات في السوق. أنصح بها بشدة!",
      helpful: 18,
    },
    {
      id: 3,
      user: "عبدالله محمد",
      avatar: "/placeholder.svg?height=50&width=50&text=ع.م",
      rating: 4,
      date: "منذ شهرين",
      comment: "دورة جيدة جداً، لكن أتمنى لو كان هناك المزيد من التمارين العملية. بشكل عام راضي عن المحتوى والجودة.",
      helpful: 12,
    },
  ]

  const relatedCourses = [
    {
      id: 2,
      title: "أساسيات الذكاء الاصطناعي",
      instructor: "د. فاطمة علي",
      rating: 4.8,
      price: 249,
      image: "/placeholder.svg?height=200&width=300&text=الذكاء+الاصطناعي",
    },
    {
      id: 3,
      title: "تصميم واجهات المستخدم",
      instructor: "أ. سارة أحمد",
      rating: 4.7,
      price: 199,
      image: "/placeholder.svg?height=200&width=300&text=تصميم+واجهات",
    },
    {
      id: 4,
      title: "أمن المعلومات والحماية",
      instructor: "د. محمد حسن",
      rating: 4.9,
      price: 349,
      image: "/placeholder.svg?height=200&width=300&text=أمن+المعلومات",
    },
  ]



  const handleEnrollNow = () => {
    console.log("Enrolling in course:", courseId)
    router.push(`/checkout/${courseId}`)
  }

  const handleAddToWishlist = () => {
    setIsWishlisted(!isWishlisted)
  }

  const handlePreview = () => {
    console.log("Playing course preview")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100" dir="rtl">
      {/* Subtle Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-100/30 to-purple-100/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-100/30 to-teal-100/30 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 space-x-reverse">
              <Button
                onClick={() => router.back()}
                variant="ghost"
                size="sm"
                className="hover:bg-gray-100 text-gray-700 transition-all duration-300"
              >
                <ArrowRight className="w-4 h-4 ml-1" />
                العودة للدورات
              </Button>
              <div className="w-8 h-8 relative">
                <Image src="/images/cube-logo.png" alt="شعار" fill className="object-contain" />
              </div>
            </div>
            <div className="flex items-center space-x-2 space-x-reverse">
              <Button
                onClick={handleAddToWishlist}
                variant="outline"
                size="sm"
                className={`border-gray-300 transition-all duration-300 ${
                  isWishlisted ? "bg-red-50 text-red-600 border-red-300 shadow-sm" : "bg-white hover:bg-gray-50"
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-gray-300 bg-white hover:bg-gray-50 transition-all duration-300"
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Course Info */}
            <div className="lg:col-span-2">
              {/* Breadcrumb */}
              <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-500 mb-4">
                <span>الدورات</span>
                <span>•</span>
                <span className="text-blue-600">{course.category}</span>
                <span>•</span>
                <span className="text-purple-600">{course.level}</span>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {course.isBestseller && (
                  <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 shadow-sm animate-pulse">
                    <Award className="w-3 h-3 ml-1" />
                    الأكثر مبيعاً
                  </Badge>
                )}
                {course.isPopular && (
                  <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 shadow-sm">
                    <TrendingUp className="w-3 h-3 ml-1" />
                    شائع
                  </Badge>
                )}
                <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 shadow-sm">
                  {course.level}
                </Badge>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight text-gray-900">{course.title}</h1>

              {/* Subtitle */}
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">{course.subtitle}</p>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-6 text-sm mb-6">
                <div className="flex items-center space-x-1 space-x-reverse bg-amber-50 px-3 py-2 rounded-full border border-amber-200">
                  <Star className="w-4 h-4 text-amber-500 fill-current" />
                  <span className="font-bold text-amber-700">{course.rating}</span>
                  <span className="text-amber-600">({course.reviewsCount.toLocaleString()} تقييم)</span>
                </div>
                <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{course.students.toLocaleString()} طالب</span>
                </div>
                <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
                  <BookOpen className="w-4 h-4" />
                  <span>{course.lessons} درس</span>
                </div>
                <div className="flex items-center space-x-1 space-x-reverse text-gray-600">
                  <Globe className="w-4 h-4" />
                  <span>{course.language}</span>
                </div>
              </div>

              {/* Instructor */}
              <div className="flex items-center space-x-3 space-x-reverse bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={course.instructor.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                    د.أ
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-gray-900">{course.instructor.name}</p>
                  <p className="text-sm text-gray-600">{course.instructor.title}</p>
                </div>
              </div>
            </div>

            {/* Course Preview Card */}
            <div>
              <Card className="sticky top-24 shadow-xl border-gray-200 bg-white">
                <div className="relative">
                  {/* Preview Image/Video */}
                  <div
                    className="aspect-video bg-gray-100 rounded-t-lg overflow-hidden relative group cursor-pointer"
                    onClick={handlePreview}
                  >
                    <img
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg">
                        <Play className="w-6 h-6 text-gray-800 ml-1" />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-sm">
                      <Sparkles className="w-3 h-3 inline ml-1" />
                      معاينة مجانية
                    </div>
                  </div>

                  <CardContent className="p-6">
                    {/* Price */}
                    <div className="mb-6">
                      <div className="flex items-center space-x-3 space-x-reverse mb-2">
                        <span className="text-3xl font-bold text-gray-900">{course.price} ريال</span>
                        {course.originalPrice && (
                          <span className="text-lg text-gray-500 line-through">{course.originalPrice} ريال</span>
                        )}
                      </div>
                      {course.discount && (
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Badge className="bg-red-100 text-red-700 border-red-200">
                            <Gift className="w-3 h-3 ml-1" />
                            خصم {course.discount}%
                          </Badge>
                          <span className="text-sm text-emerald-600 font-medium">
                            وفر {course.originalPrice! - course.price} ريال
                          </span>
                        </div>
                      )}
                    </div>

                    {/* CTA Buttons */}
                    <div className="space-y-3 mb-6">
                      <Button
                        onClick={handleEnrollNow}
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                      >
                        <Zap className="w-4 h-4 ml-2" />
                        اشترك الآن
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full border-gray-300 hover:bg-gray-50 transition-all duration-300 bg-transparent"
                        onClick={handleAddToWishlist}
                      >
                        <Heart className={`w-4 h-4 ml-2 ${isWishlisted ? "fill-current text-red-500" : ""}`} />
                        {isWishlisted ? "إزالة من المفضلة" : "إضافة للمفضلة"}
                      </Button>
                    </div>

                    {/* Course Features */}
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                        <Infinity className="w-4 h-4 text-blue-600" />
                        <span>وصول مدى الحياة</span>
                      </div>
                      <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                        <Smartphone className="w-4 h-4 text-purple-600" />
                        <span>متاح على الجوال والكمبيوتر</span>
                      </div>
                      <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                        <Certificate className="w-4 h-4 text-emerald-600" />
                        <span>شهادة إتمام معتمدة</span>
                      </div>
                      <div className="flex items-center space-x-2 space-x-reverse text-gray-700">
                        <Shield className="w-4 h-4 text-amber-600" />
                        <span>ضمان استرداد المال لمدة 30 يوم</span>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-gray-100 border border-gray-200 rounded-lg p-1" dir="rtl">
                <TabsTrigger value="overview" className="data-[state=active]:bg-white data-[state=active]:shadow-sm text-right">
                  نظرة عامة
                </TabsTrigger>
                <TabsTrigger value="curriculum" className="data-[state=active]:bg-white data-[state=active]:shadow-sm text-right">
                  المنهج
                </TabsTrigger>
                <TabsTrigger value="reviews" className="data-[state=active]:bg-white data-[state=active]:shadow-sm text-right">
                  التقييمات
                </TabsTrigger>
                <TabsTrigger value="faq" className="data-[state=active]:bg-white data-[state=active]:shadow-sm text-right">
                  الأسئلة
                </TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="mt-8 space-y-8">
                {/* What You'll Learn */}
                <Card className="shadow-lg border-gray-200 bg-white">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-200" dir="rtl">
                    <CardTitle className="flex items-center space-x-2 space-x-reverse text-xl text-gray-900 text-right">
                      <Target className="w-5 h-5 text-blue-600" />
                      <span>ما ستتعلمه في هذه الدورة</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6" dir="rtl">
                    <div className="grid md:grid-cols-2 gap-4">
                      {course.whatYouWillLearn.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start space-x-3 space-x-reverse p-3 rounded-lg hover:bg-emerald-50 transition-colors duration-300"
                          dir="rtl"
                        >
                          <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-right leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Course Description */}
                <Card className="shadow-lg border-gray-200 bg-white">
                  <CardHeader dir="rtl">
                    <CardTitle className="text-xl text-gray-900 text-right">وصف الدورة</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6" dir="rtl">
                    <div className="prose prose-gray max-w-none">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-line text-right">
                        {showFullDescription ? course.description : course.description.substring(0, 500) + "..."}
                      </p>
                      <Button
                        variant="ghost"
                        onClick={() => setShowFullDescription(!showFullDescription)}
                        className="mt-4 p-0 h-auto text-blue-600 hover:text-blue-700 transition-colors duration-300 text-right"
                      >
                        {showFullDescription ? "عرض أقل" : "عرض المزيد"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Requirements */}
                <Card className="shadow-lg border-gray-200 bg-white">
                  <CardHeader dir="rtl">
                    <CardTitle className="text-xl text-gray-900 text-right">المتطلبات</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6" dir="rtl">
                    <ul className="space-y-3">
                      {course.requirements.map((requirement, index) => (
                        <li key={index} className="flex items-start space-x-3 space-x-reverse" dir="rtl">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700 text-right leading-relaxed">{requirement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Target Audience */}
                <Card className="shadow-lg border-gray-200 bg-white">
                  <CardHeader dir="rtl">
                    <CardTitle className="text-xl text-gray-900 text-right">الجمهور المستهدف</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6" dir="rtl">
                    <ul className="space-y-3">
                      {course.targetAudience.map((audience, index) => (
                        <li key={index} className="flex items-start space-x-3 space-x-reverse" dir="rtl">
                          <Users className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-right leading-relaxed">{audience}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Curriculum Tab */}
              <TabsContent value="curriculum" className="mt-8">
                <Card className="shadow-lg border-gray-200 bg-white">
                  <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-gray-200" dir="rtl">
                    <CardTitle className="text-xl text-gray-900 text-right">محتوى الدورة</CardTitle>
                    <p className="text-gray-600 text-right">
                      {modules.length} وحدات • {course.lessons} درس • {course.duration} من المحتوى
                    </p>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4" dir="rtl">
                    {modules.map((module, index) => (
                      <div
                        key={module.id}
                        className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-all duration-300 text-right"
                        dir="rtl"
                      >
                        <div className="p-4 bg-gray-50 border-b border-gray-200 flex flex-row-reverse items-center justify-between" dir="rtl">
                          <div className="flex items-center space-x-3 space-x-reverse flex-row-reverse" dir="rtl">
                            <div className="w-8 h-8 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white rounded-full flex items-center justify-center text-sm font-bold" dir="rtl">
                              {index + 1}
                            </div>
                            <div className="text-right" dir="rtl">
                              <h4 className="font-semibold text-gray-900 text-right leading-relaxed text-lg" dir="rtl">{module.title}</h4>
                              <p className="text-sm text-gray-600 text-right leading-relaxed mt-1" dir="rtl">
                                {module.lessons} دروس • {module.duration}
                              </p>
                            </div>
                          </div>
                          {module.isPreview && (
                            <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 text-right" dir="rtl">
                              <Play className="w-3 h-3 ml-1" />
                              معاينة مجانية
                            </Badge>
                          )}
                        </div>
                        <div className="p-4 text-right" dir="rtl">
                          <p className="text-gray-700 text-sm text-right leading-relaxed" dir="rtl">{module.description}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>



              {/* Reviews Tab */}
              <TabsContent value="reviews" className="mt-8 space-y-6">
                {/* Reviews Summary */}
                <Card className="shadow-lg border-gray-200 bg-white">
                  <CardContent className="p-8" dir="rtl">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="text-center" dir="rtl">
                        <div className="text-5xl font-bold text-gray-900 mb-2">{course.rating}</div>
                        <div className="flex items-center justify-center space-x-1 space-x-reverse mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                          ))}
                        </div>
                        <p className="text-gray-600 text-right">{course.reviewsCount.toLocaleString()} تقييم</p>
                      </div>
                      <div className="space-y-2" dir="rtl">
                        {[5, 4, 3, 2, 1].map((stars) => (
                          <div key={stars} className="flex items-center space-x-3 space-x-reverse" dir="rtl">
                            <span className="text-sm text-gray-600 w-8 text-right">{stars} نجوم</span>
                            <Progress value={stars === 5 ? 85 : stars === 4 ? 12 : 3} className="flex-1" />
                            <span className="text-sm text-gray-600 w-8 text-right">
                              {stars === 5 ? "85%" : stars === 4 ? "12%" : "3%"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Individual Reviews */}
                <div className="space-y-6" dir="rtl">
                  {reviews.map((review, index) => (
                    <Card
                      key={review.id}
                      className="shadow-md border-gray-200 bg-white hover:shadow-lg transition-all duration-300"
                    >
                      <CardContent className="p-6" dir="rtl">
                        <div className="flex items-start space-x-4 space-x-reverse" dir="rtl">
                          <Avatar>
                            <AvatarImage src={review.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                              {review.user.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1" dir="rtl">
                            <div className="flex items-center justify-between mb-2" dir="rtl">
                              <div dir="rtl">
                                <h4 className="font-semibold text-gray-900 text-right">{review.user}</h4>
                                <div className="flex items-center space-x-1 space-x-reverse" dir="rtl">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-4 h-4 ${
                                        i < review.rating ? "text-amber-400 fill-current" : "text-gray-300"
                                      }`}
                                    />
                                  ))}
                                  <span className="text-sm text-gray-500 ml-2 text-right">{review.date}</span>
                                </div>
                              </div>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </div>
                            <p className="text-gray-700 mb-3 leading-relaxed text-right" dir="rtl">{review.comment}</p>
                            <div className="flex items-center space-x-4 space-x-reverse text-sm text-gray-500" dir="rtl">
                              <Button variant="ghost" size="sm" className="p-0 h-auto hover:text-blue-600 text-right">
                                <ThumbsUp className="w-4 h-4 mr-1" />
                                مفيد ({review.helpful})
                              </Button>
                              <Button variant="ghost" size="sm" className="p-0 h-auto hover:text-blue-600 text-right">
                                <MessageSquare className="w-4 h-4 mr-1" />
                                رد
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* FAQ Tab */}
              <TabsContent value="faq" className="mt-8">
                <Card className="shadow-lg border-gray-200 bg-white">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-gray-200" dir="rtl">
                    <CardTitle className="text-xl text-gray-900 text-right">الأسئلة الشائعة</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6" dir="rtl">
                    {[
                      {
                        question: "هل يمكنني الوصول للدورة مدى الحياة؟",
                        answer:
                          "نعم، بمجرد شرائك للدورة ستحصل على وصول مدى الحياة لجميع المحتويات والتحديثات المستقبلية.",
                      },
                      {
                        question: "هل هناك شهادة إتمام؟",
                        answer: "نعم، ستحصل على شهادة إتمام معتمدة بمجرد إنهائك لجميع دروس الدورة بنجاح.",
                      },
                      {
                        question: "ما هي سياسة الاسترداد؟",
                        answer: "نوفر ضمان استرداد المال لمدة 30 يوم من تاريخ الشراء إذا لم تكن راضياً عن المحتوى.",
                      },
                      {
                        question: "هل يمكنني تحميل المحتوى للمشاهدة بدون إنترنت؟",
                        answer: "نعم، يمكنك تحميل جميع الفيديوهات والمواد للمشاهدة بدون اتصال بالإنترنت.",
                      },
                    ].map((faq, index) => (
                      <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0 text-right" dir="rtl">
                        <h4 className="font-semibold text-gray-900 mb-2 text-right leading-relaxed">{faq.question}</h4>
                        <p className="text-gray-700 text-right leading-relaxed">{faq.answer}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Course Features */}
            <Card className="shadow-lg border-gray-200 bg-white">
              <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-gray-200">
                <CardTitle className="text-lg text-gray-900">مميزات الدورة</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                {course.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-2 space-x-reverse text-sm text-gray-700 hover:text-gray-900 transition-colors duration-300"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Course Info */}
            <Card className="shadow-lg border-gray-200 bg-white">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-200">
                <CardTitle className="text-lg text-gray-900">معلومات الدورة</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">المستوى</span>
                  <span className="font-medium text-purple-600">{course.level}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">اللغة</span>
                  <span className="font-medium">{course.language}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">عدد الدروس</span>
                  <span className="font-medium">{course.lessons} درس</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">المدة الإجمالية</span>
                  <span className="font-medium">{course.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">آخر تحديث</span>
                  <span className="font-medium">{course.lastUpdated}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">تاريخ الإنشاء</span>
                  <span className="font-medium">{course.createdDate}</span>
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card className="shadow-lg border-gray-200 bg-white">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200">
                <CardTitle className="text-lg text-gray-900">العلامات</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-2">
                  {course.tags.map((tag, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="border-gray-300 hover:bg-gray-50 transition-colors duration-300"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Courses */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            دورات ذات صلة
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedCourses.map((relatedCourse, index) => (
              <Card
                key={relatedCourse.id}
                className="hover:shadow-xl transition-all duration-500 hover:scale-105 cursor-pointer border-gray-200 bg-white"
                onClick={() => router.push(`/course/${relatedCourse.id}`)}
              >
                <div className="aspect-video bg-gray-100 overflow-hidden">
                  <img
                    src={relatedCourse.image || "/placeholder.svg"}
                    alt={relatedCourse.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{relatedCourse.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{relatedCourse.instructor}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1 space-x-reverse">
                      <Star className="w-4 h-4 text-amber-500 fill-current" />
                      <span className="text-sm font-medium">{relatedCourse.rating}</span>
                    </div>
                    <span className="text-lg font-bold text-gray-900">{relatedCourse.price} ريال</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>


    </div>
  )
}
