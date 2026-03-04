"use client";

import Image from "next/image";
import { GraduationCap, User, MessageCircle } from "lucide-react";

const TITLE_COLOR = "#701f66";
const BORDER_COLOR = "#873b6f";
const ICON_PURPLE = "#712F7C";
const CIRCLE_BORDER = "#DCDCDC";
const CONNECTOR_LINE = "#c4c4c4";

const features: Array<{
  title: string;
  description: string;
  icon: "graduation" | "user" | "aplus" | "message";
}> = [
  {
    title: "خلفية أكاديمية متخصصة",
    description:
      "مدرسون من تخصصات هندسية وعلمية دقيقة يجمعون بين عمق الفهم والخبرة الأكاديمية في مجالاتهم.",
    icon: "graduation",
  },
  {
    title: "فهم تجربة الطالب",
    description:
      "مدرسونا مروا بتجربة الطالب نفسها، ويدركون احتياجاته وتحدياته بدقة لمساعدته على التفوق.",
    icon: "user",
  },
  {
    title: "تدريب على الاختبارات",
    description:
      "إعداد منهجي للامتحانات مع تمارين مشابهة للاختبارات الفعلية ومراجعة مستمرة للمستوى.",
    icon: "aplus",
  },
  {
    title: "الإجابة عن الاستفسارات",
    description:
      "متابعة استفسارات الطلاب والإجابة عنها في وقت مناسب لضمان استمرار الفهم والتقدم.",
    icon: "message",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services-section"
      className="relative bg-white py-16 md:py-20"
      dir="rtl"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[1fr,1.5fr] lg:gap-12">
          {/* Left: title, intro, feature list */}
          <div className="min-w-0 text-right">
            {/* Title */}
            <h2
              className="mb-6 text-3xl font-bold md:text-4xl lg:text-[2.5rem]"
              style={{ color: TITLE_COLOR }}
            >
              جودة المدرسين
            </h2>

            {/* Intro paragraph */}
            <p className="mb-8 max-w-xl ml-auto text-base leading-relaxed text-gray-800" style={{ lineHeight: 1.85 }}>
              نؤمن في منصة حسني أن جودة التعليم تبدأ من جودة المعلم، لذلك نحرص على اختيار مدرسين من تخصصات هندسية وعلمية دقيقة يجمعون بين عمق الفهم والخبرة الأكاديمية. مدرسونا مروا بتجربة الطالب نفسها، ويدركون احتياجاته وتحدياته بدقة.
            </p>

            {/* Feature list with connector line */}
            <div className="relative flex flex-col gap-6">
              {/* Bold vertical line — connects icon centers */}
              <div
                className="absolute top-6 bottom-6 right-6 w-0.5"
                style={{ backgroundColor: CONNECTOR_LINE }}
                aria-hidden
              />
              {features.map((item, i) => (
                <div key={i} className="relative flex gap-4 items-start">
                  {/* Circular icon — white circle, light gray border, hover animation */}
                  <div
                    className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 bg-white transition-transform duration-300 ease-out hover:scale-110"
                    style={{ borderColor: CIRCLE_BORDER }}
                  >
                    {item.icon === "graduation" && (
                      <GraduationCap className="h-6 w-6 shrink-0" style={{ color: ICON_PURPLE }} />
                    )}
                    {item.icon === "user" && (
                      <User className="h-6 w-6 shrink-0" style={{ color: ICON_PURPLE }} />
                    )}
                    {item.icon === "aplus" && (
                      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" aria-hidden>
                        {/* Certificate/paper shape with wavy bottom */}
                        <path
                          d="M5 4h14v13.8c0 .25-.15.45-.35.55-.2.1-.45.05-.6-.1-1.2-.75-2.8-.75-4 0-.15.15-.4.2-.6.1-.2-.1-.35-.3-.35-.55V4z"
                          fill={ICON_PURPLE}
                        />
                        <path d="M5 17.2c1-0.5 2-0.5 3 0 1 0.5 2 0.5 3 0 1-0.5 2-0.5 3 0" stroke={ICON_PURPLE} strokeWidth="1" fill="none" strokeLinecap="round" />
                        <text x="12" y="11" textAnchor="middle" fill="white" style={{ fontSize: 8, fontWeight: 700 }}>A+</text>
                      </svg>
                    )}
                    {item.icon === "message" && (
                      <MessageCircle className="h-6 w-6 shrink-0" style={{ color: ICON_PURPLE }} />
                    )}
                  </div>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <h3
                      className="mb-1.5 text-lg font-bold md:text-xl"
                      style={{ color: TITLE_COLOR }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-700 md:text-base" style={{ lineHeight: 1.75 }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 3D teachers image with bottom fade — fills section height */}
          <div className="relative flex h-full min-h-[320px] w-full items-end justify-center lg:justify-end">
            <Image
              src="/teachers.png"
              alt="مدرسون منصة حسني"
              width={800}
              height={600}
              className="relative z-0 h-full w-full object-contain object-bottom lg:object-right-bottom"
              style={{
                maskImage: "linear-gradient(to bottom, black 55%, transparent 95%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 95%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Luxury Separator Line */}
      <div className="relative mt-16 mb-0">
        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-black to-transparent" />
      </div>
    </section>
  );
}
