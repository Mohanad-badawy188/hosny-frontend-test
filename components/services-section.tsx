"use client";

import Image from "next/image";

export default function ServicesSection() {
  return (
    <section
      id="services-section"
      className="relative py-20 bg-white"
      dir="rtl"
    >

      {/* Content */}
      <div className="relative z-10">
        <div className="text-right mb-8 px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-2 flex items-center gap-2 ml-auto" dir="rtl" style={{lineHeight: '1.4', paddingTop: '0', paddingBottom: '0.1rem'}}>
            <Image
              src="/icon2.png"
              alt="Bullet point"
              width={80}
              height={80}
              className="object-contain transition-all duration-300 hover:scale-110 hover:rotate-12 hover:drop-shadow-lg cursor-pointer"
            />
            <span style={{lineHeight: '1.4', paddingTop: '0.5rem', paddingBottom: '0.5rem', display: 'inline-block'}}>
              ما هي <span className="bg-gradient-to-r from-[#873b6f] to-black bg-clip-text text-transparent" style={{lineHeight: '1.4', display: 'inline-block', paddingBottom: '0.2rem'}}>منصة حسني</span>؟
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
          {/* Service Card 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out group cursor-pointer relative overflow-hidden">
            {/* Light effect from edges */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 border-2 border-[#873b6f] rounded-full flex items-center justify-center mb-4 group-hover:bg-gradient-to-r group-hover:from-[#873b6f] group-hover:to-[#873b6f] group-hover:border-transparent transition-all duration-500">
                <svg
                  className="w-6 h-6 text-[#873b6f] group-hover:text-white transition-colors duration-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-[#873b6f] transition-colors duration-500">
                دورات تعليمية
              </h3>
              <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-500 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                دورات تعليمية عالية الجودة في مختلف المواد الدراسية مع نخبة من
                المدرسين المحترفين
              </p>
            </div>
          </div>

          {/* Service Card 2 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out group cursor-pointer relative overflow-hidden">
            {/* Light effect from edges */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 border-2 border-[#873b6f] rounded-full flex items-center justify-center mb-4 group-hover:bg-gradient-to-r group-hover:from-[#873b6f] group-hover:to-[#873b6f] group-hover:border-transparent transition-all duration-500">
                <svg
                  className="w-6 h-6 text-[#873b6f] group-hover:text-white transition-colors duration-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-[#873b6f] transition-colors duration-500">
                متابعة شخصية
              </h3>
              <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-500 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                متابعة شخصية لكل طالب مع تقارير دورية عن التقدم الأكاديمي ونقاط
                القوة والتحسين
              </p>
            </div>
          </div>

          {/* Service Card 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out group cursor-pointer relative overflow-hidden">
            {/* Light effect from edges */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 border-2 border-[#873b6f] rounded-full flex items-center justify-center mb-4 group-hover:bg-gradient-to-r group-hover:from-[#873b6f] group-hover:to-[#873b6f] group-hover:border-transparent transition-all duration-500">
                <svg
                  className="w-6 h-6 text-[#873b6f] group-hover:text-white transition-colors duration-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-[#873b6f] transition-colors duration-500">
                مجتمع تعليمي
              </h3>
              <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-500 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                انضم إلى مجتمع تعليمي نشط حيث يمكنك التفاعل مع الطلاب الآخرين
                وتبادل الخبرات
              </p>
            </div>
          </div>

          {/* Service Card 4 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out group cursor-pointer relative overflow-hidden">
            {/* Light effect from edges */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 border-2 border-[#873b6f] rounded-full flex items-center justify-center mb-4 group-hover:bg-gradient-to-r group-hover:from-[#873b6f] group-hover:to-[#873b6f] group-hover:border-transparent transition-all duration-500">
                <svg
                  className="w-6 h-6 text-[#873b6f] group-hover:text-white transition-colors duration-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-[#873b6f] transition-colors duration-500">تعلم مرن</h3>
              <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-500 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                تعلم في أي وقت ومن أي مكان مع إمكانية الوصول للمحتوى التعليمي على
                مدار الساعة
              </p>
            </div>
          </div>

          {/* Service Card 5 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out group cursor-pointer relative overflow-hidden">
            {/* Light effect from edges */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 border-2 border-[#873b6f] rounded-full flex items-center justify-center mb-4 group-hover:bg-gradient-to-r group-hover:from-[#873b6f] group-hover:to-[#873b6f] group-hover:border-transparent transition-all duration-500">
                <svg
                  className="w-6 h-6 text-[#873b6f] group-hover:text-white transition-colors duration-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-[#873b6f] transition-colors duration-500">
                شهادات معتمدة
              </h3>
              <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-500 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                احصل على شهادات معتمدة عند إكمال الدورات بنجاح مع إمكانية مشاركتها
                مع المؤسسات التعليمية
              </p>
            </div>
          </div>

          {/* Service Card 6 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out group cursor-pointer relative overflow-hidden">
            {/* Light effect from edges */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-[#873b6f]/30 to-transparent"></div>
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 border-2 border-[#873b6f] rounded-full flex items-center justify-center mb-4 group-hover:bg-gradient-to-r group-hover:from-[#873b6f] group-hover:to-[#873b6f] group-hover:border-transparent transition-all duration-500">
                <svg
                  className="w-6 h-6 text-[#873b6f] group-hover:text-white transition-colors duration-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-[#873b6f] transition-colors duration-500">
                دعم متواصل
              </h3>
              <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-500 font-medium" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>
                فريق دعم متخصص متاح على مدار الساعة لمساعدتك في حل أي مشكلة تقنية
                أو أكاديمية
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Luxury Separator Line */}
      <div className="relative mt-16 mb-0">
        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-black to-transparent"></div>
      </div>
    </section>
  );
}
