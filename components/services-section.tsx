"use client";

export default function ServicesSection() {
  return (
    <section
      id="services-section"
      className="relative py-20 bg-white overflow-hidden"
      dir="rtl"
    >
      {/* Corner Gradient Fades */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Top-left corner fade - curved */}
        <div
          className="absolute top-0 left-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 0% 0%, #c44c6b 0%, #c44c6b 30%, transparent 50%)`,
            opacity: 0.18,
          }}
        />

        {/* Top-right corner fade - curved */}
        <div
          className="absolute top-0 right-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 100% 0%, #ad445f 0%, #ad445f 30%, transparent 50%)`,
            opacity: 0.18,
          }}
        />

        {/* Bottom-left corner fade - curved */}
        <div
          className="absolute bottom-0 left-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 0% 100%, #ad445f 0%, #ad445f 25%, transparent 45%)`,
            opacity: 0.15,
          }}
        />

        {/* Bottom-right corner fade - curved */}
        <div
          className="absolute bottom-0 right-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle at 100% 100%, #c44c6b 0%, #c44c6b 25%, transparent 45%)`,
            opacity: 0.15,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            خدماتنا
          </h2>
          <p className="text-xl text-black max-w-3xl mx-auto">
            نقدم مجموعة شاملة من الخدمات التعليمية المتطورة لمساعدتك في تحقيق
            أهدافك الأكاديمية
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Service Card 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              دورات تعليمية
            </h3>
            <p className="text-gray-600 leading-relaxed">
              دورات تعليمية عالية الجودة في مختلف المواد الدراسية مع نخبة من
              المدرسين المحترفين
            </p>
          </div>

          {/* Service Card 2 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              متابعة شخصية
            </h3>
            <p className="text-gray-600 leading-relaxed">
              متابعة شخصية لكل طالب مع تقارير دورية عن التقدم الأكاديمي ونقاط
              القوة والتحسين
            </p>
          </div>

          {/* Service Card 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              مجتمع تعليمي
            </h3>
            <p className="text-gray-600 leading-relaxed">
              انضم إلى مجتمع تعليمي نشط حيث يمكنك التفاعل مع الطلاب الآخرين
              وتبادل الخبرات
            </p>
          </div>

          {/* Service Card 4 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">تعلم مرن</h3>
            <p className="text-gray-600 leading-relaxed">
              تعلم في أي وقت ومن أي مكان مع إمكانية الوصول للمحتوى التعليمي على
              مدار الساعة
            </p>
          </div>

          {/* Service Card 5 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              شهادات معتمدة
            </h3>
            <p className="text-gray-600 leading-relaxed">
              احصل على شهادات معتمدة عند إكمال الدورات بنجاح مع إمكانية مشاركتها
              مع المؤسسات التعليمية
            </p>
          </div>

          {/* Service Card 6 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              دعم متواصل
            </h3>
            <p className="text-gray-600 leading-relaxed">
              فريق دعم متخصص متاح على مدار الساعة لمساعدتك في حل أي مشكلة تقنية
              أو أكاديمية
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
