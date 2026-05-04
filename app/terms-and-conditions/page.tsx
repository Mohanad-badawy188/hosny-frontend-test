"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  ArrowRight,
  FileText,
  Shield,
  Users,
  CreditCard,
  Eye,
  GraduationCap,
  BookOpen,
  CheckCircle,
  Home,
} from "lucide-react";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import Link from "next/link";

export default function TermsAndConditions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [activeTab, setActiveTab] = useState("student");
  const [activeSection, setActiveSection] = useState(0);

  const studentSections = [
    {
      id: "usage-policy",
      title: "سياسة الاستخدام",
      icon: FileText,
      content: [
        "تنظم هذه الاتفاقية العلاقة التعاقدية ما بين منصة حسن وجميع مستخدميها. فبمجرد دخول المستخدم للمنصة واستخدامه لها فهذا يعد بمثابة إقرار منه على قراءته لهذه الاتفاقية وقبولها بكل ما تضمنته من أحكام وشروط. ففي حال عدم الموافقة يرجى التوقف عن استخدام المنصة.",
        "يلتزم المستخدم بتقديم معلومات شخصية صحيحة عند التسجيل وتحديثها فور حدوث أي تغيير يطرأ عليها.",
        "يمنع على الطالب مشاركة عضوية الاشتراك مع غيره أو مشاركة بيانات حسابه الشخصي أو غيره من الطرق غير المشروعة، إذ يعد هذا مخالفاً لحقوق الملكية الفكرية، وفعل ذلك يعرضه للمساءلة القانونية وإيقاف عضويته/اشتراكه بدون إعادة أي مستحقات مالية.",
        "يمنع حفظ أي محتوى لمنصة حسن بما فيه المحاضرات المسجلة، للاستخدام الشخصي: أي يلتزم المستخدم بعدم إرسال/تشغيل أي محتوى لمنصة حسن للغير.",
        "يتحمل المستخدم المسؤولية كاملة عن أي استعمال للمنصة من خلال حسابه الخاص، سواء تم ذلك من قبله أو من قبل أشخاص آخرين. فأي خسائر أو أضرار ناتجة عن إهمال المستخدم بيانات حسابه أو إفصاحها للغير فيتحملها المستخدم وحده.",
        "لا يلزم صانع المحتوى إضافة أمور خارجة عن نطاق شرح منهج المحتوى التعليمي بما فيها - على سبيل المثال لا الحصر - حل واجبات أو مراجعات إضافية. ويبقى القرار لصانع المحتوى إذا أراد تقديم ذلك.",
        "يمنع على المستخدم حفظ أو امتلاك أو تصوير أو تحميل أي من المرفقات المخصصة للعرض فقط.",
        "تختلف أسعار اشتراكات المحتوى التعليمي بحسب كل محتوى تعليمي.",
        "مدة الاشتراك فصل دراسي كامل، وفي حال لم يتم الاستفادة من الاشتراك - كالرسوب في المقرر أو حذفه - فيمنح الطالب عضوية مجانية واحدة فقط للاشتراك مرة أخرى بشكل مجاني في ذات الدورة التي سبق له الاشتراك بها إن وجدت؛ شريطة تقديم ما يثبت الرسوب أو الحذف، وذلك حسب ما تراه المنصة مناسباً للإثبات.",
        "للطالب حق تقييم صانع المحتوى أثناء متابعة المحتوى التعليمي أو عند الانتهاء منه بما لا يخل بالنظام.",
        "يحق لمنصة حسن إدخال أي تعديلات أو تغييرات على كل أو بعض بنود الاتفاقية بحسب ما تراه مناسباً ولا تلتزم المنصة بإشعار المستخدمين حال حدوث أي من هذه التغييرات أو التعديلات.",
      ],
    },
    {
      id: "cancellation-policy",
      title: "سياسة الإلغاء والاسترجاع",
      icon: CreditCard,
      content: [
        "للمشترك الحق في مشاهدة نبذة مجانية للمحتوى التعليمي الذي يرغب بالاشتراك فيه حسب ما تراه منصة حسن مناسباً، وبناء على ذلك؛ فلا يحق للمشترك إلغاء اشتراكه واسترجاع مبلغ الاشتراك، إلا بعد تحقق الأمرين التاليين:",
        "• عدم مرور أكثر من 72 ساعة من تاريخ الاشتراك",
        "• عدم الاطلاع أو المشاهدة لأكثر من 20% من المحتوى التعليمي للمادة المعنية بالاسترجاع والإلغاء",
        "في حال رغب الطالب بالاسترجاع بسبب حذفه للمقرر، فلا يسترجع المبلغ إلا في حال تحقق الشروط التالية:",
        "• عدم مرور أكثر من 72 ساعة من تاريخ الاشتراك",
        "• عدم الاطلاع أو المشاهدة لأكثر من 20% من المحتوى التعليمي للمادة المعنية بالاسترجاع والإلغاء",
        "تقع على المشترك مسؤولية الاطلاع على تفاصيل المحتوى التعليمي قبل الاشتراك، حيث لا يعد تقصير المشترك في الاطلاع على التفاصيل سبباً من الأسباب المشروعة لإلغاء الاشتراك.",
        "لا يتم استحقاق الاسترجاع وإلغاء الاشتراك للطالب لمجرد الاتفاق بينه وبين المعلم، وتتخلى منصة حسن من مسؤوليتها من الحوالات خارج نطاق المنصة.",
      ],
    },
    {
      id: "intellectual-property",
      title: "حقوق الملكية الفكرية وسرية المعلومات",
      icon: Shield,
      content: [
        "تلتزم المنصة بالحفاظ على سرية بيانات المستخدمين وعدم استعمالها للأغراض المذكورة أعلاه إلا في حال كان أمر الكشف عنها إلزامياً بأمر من السلطات المختصة وموافقة المستخدم كتابة.",
        "للمنصة الحق في جمع بيانات المستخدمين المسجلة على الموقع الإلكتروني واستخدامها لأغراض التطوير والتحسين ورفع كفاءة الجودة والخدمة الموفرة من قبل منصة حسن للاستعمال الشخصي فقط.",
        "فيمنع على المستخدم استعمال أو نسخ أو توزيع أي من محتويات منصة حسن على غير النحو المرخص له بذلك سواء كان لأغراض تجارية أم غير تجارية.",
        "جميع محتويات منصة حسن بما في ذلك على سبيل المثال لا الحصر الرسومات، الشعارات، الأيقونات، الصور، البيانات مملوكة لمنصة حسن ولا يجوز استخدامها دون إذن مسبق من المالك.",
      ],
    },
    {
      id: "general-provisions",
      title: "أحكام عامة",
      icon: Users,
      content: [
        "إذا تبين بطلان أو إلغاء أي من بنود هذه الاتفاقية لأي سبب من الأسباب، فيلزم فصله عن بقية البنود الأخرى، حيث تظل البنود الأخرى سارية وصحيحة ولا تتأثر بالبطلان أو الإلغاء.",
      ],
    },
  ];

  const teacherSections = [
    {
      id: "usage-policy-teacher",
      title: "سياسة الاستخدام",
      icon: FileText,
      content: [
        "موقع منصة حسني الإلكتروني (الذي يشار إليه هنا بـ \"حسني\" أو \"المنصة\" أو الضمائر المستترة التي تعود مباشرة على الألفاظ السابقة) متاح لاستخدامك الشخصي، ويخضع دخولك واستخدامك لهذا الموقع لبنود وشروط الاستخدام هذه لأنظمة المملكة العربية السعودية، وكذلك يعد وصولك ودخولك إلى هذا الموقع موافقة دون قيد أو شرط على بنود وشروط الاستخدام سواء أكنت مستخدمًا مسجلًا أم لم تكن، وتسري هذه الموافقة اعتبارًا من تاريخ أول استخدام لك لهذا الموقع. ويتضمن استخدام الموقع عددًا من البنود والشروط التي تخضع لتحديثات وتغييرات مستمرة حسب الحاجة، وهو ما يتطلب منك مراجعة مستمرة للشروط والأحكام؛ إذ أن استمرارك في استخدام هذا الموقع يعني اطلاعك وقبولك التام لأي تعديل تم على بنود وشروط استخدامها. علمًا أن إدارة المنصة غير مطالبة بالإعلان عن أية تحديثات تتم على تلك الشروط.",
        "يشار إلى المستخدم هنا لأي شخص يستخدم المنصة من طالب أو معلم أو مشترك أو زائر ليس لديه حساب في المنصة، والمقصود بالطالب من أنشأ حساب طالب في المنصة، وأما المشترك فهو من يملك حساب طالب واشترك بمادة، سواء مادة مدفوعة أو مجانية، وأخيرًا المعلم وهو من يستخدم المنصة تحت حساب معلم.",
      ],
    },
    {
      id: "usage-terms",
      title: "شروط الاستخدام",
      icon: BookOpen,
      content: [
        "تنظم هذه الاتفاقية العلاقة التعاقدية ما بين منصة حسني وجميع معلميها وتخضع جميع بنود الاتفاقية للتشريعات والأنظمة المعمول بها في المملكة العربية السعودية، ويكون الاختصاص المكاني عند نشوب أي نزاع يتعلق بهذه الاتفاقية في محاكم مدينة الدمام.",
        "يلتزم المعلم بتقديم معلومات شخصية صحيحة دائما، وتحديثها فور حدوث أي تغيير يطرأ عليها.",
        "يمنع على المعلم مشاركة حسابه مع الغير بأي طريقة كانت، ويحق للمنصة إيقاف حسابه ومسائلته قانونيا إذا ثبت ذلك.",
        "يتحمل المستخدم المسؤولية كاملة عن أي استعمال للمنصة من خلال حسابه الخاص، سواء تم ذلك من قبله أو من قبل أشخاص آخرين. فأي خسائر أو أضرار ناتجة عن إهمال المستخدم بيانات حسابه أو إفصاحها للغير فيتحمّلها المستخدم وحده.",
        "يقر المعلم بعدم مخالفته للأنظمة المعمول بها في المملكة العربية السعودية، وقبوله في المنصة لا يعفيه من القوانين والأنظمة المعمول بها في المملكة العربية السعودية.",
        "تلتزم المنصة بتقديم الدعم الفني والتقني المتعلق بخدمة المعلم.",
      ],
    },
    {
      id: "student-teacher-relation",
      title: "علاقة الطالب بالمعلم",
      icon: Users,
      content: [
        "للطالب تقييم المعلم أثناء متابعة المحتوى التعليمي أو عند الانتهاء منه بما لا يخل بالنظام العام والآداب العامة.",
        "للطالب -بعد الاشتراك- حق الدخول إلى مجموعة مخصصة للمشتركين -إن وجدت-.",
        "يجب على الطالب الالتزام بالآداب العامة، وفي حال التجاوز فيحق للمنصة اتخاذ الإجراء المناسب.",
        "لا يُلزم المعلم بإضافة أمور خارجة عن نطاق شرح المحتوى التعليمي (مثل الواجبات أو المراجعات الإضافية)، ويعود القرار له.",
        "يلتزم المعلم بالإجابة على استفسارات الطلاب المشتركين عند تفعيل المتابعة المستمرة.",
      ],
    },
    {
      id: "educational-content",
      title: "المحتوى التعليمي",
      icon: GraduationCap,
      content: [
        "الأصل عدم نشر المحتوى إلا بعد اكتماله، ويُسمح بالنشر الجزئي بشرط الإكمال خلال مدة شهر.",
        "تحويل الأرباح مشروط باستكمال رفع كامل المحتوى.",
        "للمنصة الحق في الامتناع عن نشر أو سحب المحتوى.",
        "يلتزم المعلم بعدم تقديم المحتوى خارج منصة حسني.",
      ],
    },
    {
      id: "financial-details",
      title: "التفاصيل المالية",
      icon: CreditCard,
      content: [
        "يستحق المعلم حصة 60% من قيمة الاشتراك، وتستحق المنصة حصة 40% من قيمة الاشتراك، وذلك بعد خصم ضريبة القيمة المضافة (15%) ورسوم خدمة تابي – إن وجدت.",
        "للمعلم الحق في إتاحة أو منع خدمة الشراء بالتقسيط \"تمارا\".",
        "يتم تحويل أرباح المعلمين بشكل دوري (منتصف ونهاية كل فصل دراسي).",
        "تلتزم المنصة بتحصيل المبالغ من المشتركين ورفع الإقرارات الضريبية.",
      ],
    },
    {
      id: "cancellation-policy-teacher",
      title: "سياسة الإلغاء والاسترجاع",
      icon: Shield,
      content: [
        "يحق للمشترك طلب الاسترجاع فقط إذا لم تمضِ 72 ساعة على الاشتراك، ولم يشاهد أكثر من 10%من المحتوى.",
        "تقع على المشترك مسؤولية الاطلاع على تفاصيل المحتوى قبل الاشتراك.",
        "لا يتم الاسترجاع لمجرد اتفاق بين الطالب والمعلم خارج المنصة.",
      ],
    },
    {
      id: "offers-discounts",
      title: "العروض والخصومات",
      icon: CheckCircle,
      content: [
        "يحق لمنصة حسني تقديم عروض وخصومات ومقاعد مجانية لأغراض إدارية وتسويقية.",
        "يستحق المعلم ثلاثة مقاعد مجانية لأغراض تسويقية.",
        "يلتزم المعلم بعدم بيع المحتوى خارج منصة حسني.",
        "للمعلم الحق في توفير خصم بنسبة 10% من حسابه كمعلم.",
      ],
    },
    {
      id: "withdrawal",
      title: "الانسحاب من المنصة",
      icon: ArrowRight,
      content: [
        "في حال رغب المعلم بالانسحاب فعليه إبلاغ المنصة، مع حق المنصة في إبقاء المحتوى لمدة سنة لضمان استمرار الخدمة للطلاب.",
      ],
    },
    {
      id: "intellectual-property-teacher",
      title: "حقوق الملكية الفكرية",
      icon: Shield,
      content: [
        "جميع محتويات منصة حسني مملوكة للمنصة ولا يجوز استخدامها دون إذن.",
        "للمنصة الحق في جمع بيانات المستخدمين المسجلة واستخدامها للتطوير والتحسين.",
        "تلتزم المنصة بسرية البيانات، إلا إذا كان هناك أمر إلزامي من السلطات أو موافقة كتابية من المستخدم.",
      ],
    },
    {
      id: "general-provisions-teacher",
      title: "أحكام عامة",
      icon: Users,
      content: [
        "إذا تبين بطلان أو إلغاء أي بند من بنود هذه الاتفاقية لأي سبب، فإنه يُفصل عن بقية البنود وتظل البنود الأخرى سارية وصحيحة.",
      ],
    },
  ];

  const currentSections = activeTab === "student" ? studentSections : teacherSections;

  // Scroll detection for active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = currentSections.map(section => 
        document.getElementById(section.id)
      ).filter(Boolean);
      
      const scrollPosition = window.scrollY + 100;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentSections]);

  // Handle section click
  const handleSectionClick = (sectionId: string, index: number) => {
    setActiveSection(index);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Reset active section when tab changes
  useEffect(() => {
    setActiveSection(0);
  }, [activeTab]);

  return (
    <div
      className="min-h-screen w-full bg-white text-foreground dark:bg-background"
      dir="rtl"
    >
      <Navbar />

      <div className="pt-[var(--header-offset-24)]">
      {/* Header */}
      <div className="border-b border-border bg-card shadow-sm">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex items-center justify-between mb-4">
              <Link
                href="/"
                className="group flex items-center gap-2 rounded-lg border-2 border-[#873B6F] px-4 py-2 text-[#873B6F] transition-all duration-300 hover:bg-[#873B6F]/5 hover:shadow-md dark:border-[#d4a5cf] dark:text-[#d4a5cf] dark:hover:bg-white/5"
              >
                <Home className="w-5 h-5" strokeWidth={1.5} />
                <span className="font-medium">العودة للرئيسية</span>
              </Link>
              <div className="flex items-center">
                <FileText
                  className="mr-4 h-8 w-8 text-[#873B6F] dark:text-[#d4a5cf]"
                  strokeWidth={1.5}
                />
                <h1 className="text-4xl font-bold text-foreground">
                  الشروط والأحكام
                </h1>
              </div>
              <div className="w-32"></div>
            </div>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              تنظم هذه الاتفاقية العلاقة التعاقدية بين منصة حسن وجميع مستخدميها
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div ref={ref} className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Tab Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-8 rounded-xl border border-border bg-card p-6 shadow-sm"
          >
            <div className="flex justify-center">
              <div className="flex rounded-lg bg-muted p-1">
                <button
                  onClick={() => setActiveTab("student")}
                  type="button"
                  className={`flex items-center rounded-md px-6 py-3 font-medium transition-all duration-300 ${
                    activeTab === "student"
                      ? "bg-[#873B6F] text-white shadow-md dark:bg-primary dark:text-primary-foreground"
                      : "text-muted-foreground hover:text-[#873B6F] dark:hover:text-[#d4a5cf]"
                  }`}
                >
                  <GraduationCap className="ml-2 h-5 w-5" />
                  للطالب
                </button>
                <button
                  onClick={() => setActiveTab("teacher")}
                  type="button"
                  className={`flex items-center rounded-md px-6 py-3 font-medium transition-all duration-300 ${
                    activeTab === "teacher"
                      ? "bg-[#873B6F] text-white shadow-md dark:bg-primary dark:text-primary-foreground"
                      : "text-muted-foreground hover:text-[#873B6F] dark:hover:text-[#d4a5cf]"
                  }`}
                >
                  <BookOpen className="ml-2 h-5 w-5" />
                  للمعلم
                </button>
              </div>
            </div>
          </motion.div>

          {/* Main Content Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="sticky top-24 rounded-xl border border-border bg-card p-6 shadow-sm lg:top-28"
              >
                <h2 className="mb-6 flex items-center text-xl font-bold text-foreground">
                  <Eye className="ml-2 h-5 w-5 text-[#873B6F] dark:text-[#d4a5cf]" />
                  محتويات الاتفاقية
                </h2>
                       <div className="space-y-2">
                         {currentSections.map((section, index) => (
                           <motion.button
                             key={section.id}
                             type="button"
                             onClick={() => handleSectionClick(section.id, index)}
                             initial={{ opacity: 0, x: -20 }}
                             animate={isInView ? { opacity: 1, x: 0 } : {}}
                             transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                             className={`group flex w-full items-center rounded-lg p-3 text-right transition-all duration-300 ${
                               index === activeSection
                                 ? "bg-[#873B6F] text-white dark:bg-primary dark:text-primary-foreground"
                                 : "text-muted-foreground hover:bg-[#873B6F]/10 hover:text-[#873B6F] dark:hover:bg-white/5 dark:hover:text-[#d4a5cf]"
                             }`}
                           >
                             <section.icon
                               className={`ml-3 h-5 w-5 ${
                                 index === activeSection
                                   ? "text-white dark:text-primary-foreground"
                                   : "text-[#873B6F] dark:text-[#d4a5cf]"
                               }`}
                             />
                             <span className="text-sm font-medium">
                               {section.title}
                             </span>
                           </motion.button>
                         ))}
                       </div>
              </motion.div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3">
              {/* Sections */}
              {currentSections.map((section, sectionIndex) => (
                <motion.section
                  key={section.id}
                  id={section.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: sectionIndex * 0.2 }}
                  className="mb-8 overflow-hidden rounded-xl border border-border bg-card shadow-sm"
                >
                  <div className="bg-[#873B6F] p-6 text-primary-foreground dark:bg-primary">
                    <h2 className="flex items-center text-2xl font-bold">
                      <section.icon className="ml-3 h-8 w-8" />
                      {section.title}
                    </h2>
                  </div>
                  <div className="p-8">
                    <div className="space-y-6">
                      {section.content.map((paragraph, paragraphIndex) => (
                        <motion.p
                          key={paragraphIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{
                            duration: 0.6,
                            delay: sectionIndex * 0.2 + paragraphIndex * 0.1,
                          }}
                          className="text-lg leading-relaxed text-foreground"
                        >
                          {paragraph}
                        </motion.p>
                      ))}
                    </div>
                  </div>
                </motion.section>
              ))}

            </div>
          </div>
        </div>
      </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
