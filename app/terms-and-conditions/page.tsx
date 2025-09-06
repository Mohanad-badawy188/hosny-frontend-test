"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  FileText,
  Shield,
  Users,
  CreditCard,
  Eye,
} from "lucide-react";

export default function TermsAndConditions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const sections = [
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

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100"
      dir="rtl"
    >
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mr-4">
                <FileText className="w-8 h-8 text-pink-600" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mx-2">
                الشروط والأحكام
              </h1>
            </div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              تنظم هذه الاتفاقية العلاقة التعاقدية بين منصة حسن وجميع مستخدميها
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div ref={ref} className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Table of Contents */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-sm border p-6 mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Eye className="w-6 h-6 ml-2 text-pink-600" />
              محتويات الاتفاقية
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sections.map((section, index) => (
                <motion.a
                  key={section.id}
                  href={`#${section.id}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center p-3 rounded-lg hover:bg-pink-50 transition-colors group"
                >
                  <section.icon className="w-5 h-5 text-pink-600 ml-3" />
                  <span className="text-gray-700 group-hover:text-pink-600 transition-colors">
                    {section.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-gray-400 mr-auto group-hover:text-pink-600 transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Sections */}
          {sections.map((section, sectionIndex) => (
            <motion.section
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: sectionIndex * 0.2 }}
              className="bg-white rounded-xl shadow-sm border mb-8 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-pink-500 to-pink-600 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <section.icon className="w-8 h-8 ml-3" />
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
                      className="text-gray-700 leading-relaxed text-lg"
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>
              </div>
            </motion.section>
          ))}

          {/* Footer Note */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
            className="bg-gradient-to-r from-pink-50 to-pink-100 rounded-xl p-8 text-center"
          >
            <div className="w-16 h-16 bg-pink-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-pink-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">آخر تحديث</h3>
            <p className="text-gray-600">
              تم آخر تحديث لهذه الشروط والأحكام في{" "}
              {new Date().toLocaleDateString("ar-SA")}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              نحن نحتفظ بالحق في تحديث هذه الشروط في أي وقت. يرجى مراجعة هذه
              الصفحة بانتظام.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
