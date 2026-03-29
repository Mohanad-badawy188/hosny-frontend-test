"use client";

import Image from "next/image";

const ICON_PURPLE = "#712F7C";
const CIRCLE_BORDER = "#DCDCDC";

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
      className="relative bg-white pt-2 pb-16 dark:bg-background md:py-20"
      dir="rtl"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="flex flex-col lg:grid lg:grid-cols-[1fr,1.5fr] lg:items-stretch lg:gap-12">
          {/* Left: title, intro, feature list */}
          <div className="order-1 min-w-0 text-right lg:order-none">
            {/* Title */}
            <h2
              className="mb-6 text-3xl font-bold text-[#701f66] dark:text-[#d4a5cf] md:text-4xl lg:text-[2.5rem]"
            >
              جودة المدرسين
            </h2>

            {/* Intro paragraph */}
            <p className="mb-8 max-w-xl ml-auto text-base leading-relaxed text-black dark:text-zinc-200" style={{ lineHeight: 1.85 }}>
              نؤمن في منصة حسني أن جودة التعليم تبدأ من جودة المعلم، لذلك نحرص على اختيار مدرسين من تخصصات هندسية وعلمية دقيقة يجمعون بين عمق الفهم والخبرة الأكاديمية. مدرسونا مروا بتجربة الطالب نفسها، ويدركون احتياجاته وتحدياته بدقة.
            </p>

            {/* Feature list with connector line — desktop only */}
            <div className="relative hidden lg:flex flex-col gap-6">
              {/* Bold vertical line — connects icon centers */}
              <div
                className="absolute top-6 bottom-6 right-6 w-0.5 bg-[#c4c4c4] dark:bg-zinc-600"
                aria-hidden
              />
              {features.map((item, i) => (
                <div
                  key={i}
                  className="group relative flex gap-4 items-start rounded-xl py-2 -my-1 pr-3 pl-1 transition-all duration-400 ease-out hover:bg-[#712F7C] hover:shadow-lg hover:shadow-[#712F7C]/25"
                >
                  {/* Circular icon — white circle, light gray border, hover animation */}
                  <div
                    className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#DCDCDC] bg-white transition-all duration-400 ease-out group-hover:scale-110 group-hover:border-white group-hover:bg-white group-hover:shadow-md dark:border-zinc-500 dark:bg-card dark:group-hover:border-white dark:group-hover:bg-white"
                  >
                    {item.icon === "graduation" && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        className="h-6 w-6 shrink-0"
                        style={{ color: ICON_PURPLE }}
                        aria-hidden
                      >
                        <path
                          fill="currentColor"
                          d="m21.45 8.61l-9-4.5a1 1 0 0 0-.89 0l-6 3l-3 1.5l-1 .5a1 1 0 0 0-.55.89v6h2v-5.38l8.55 4.28c.14.07.29.11.45.11s.31-.04.45-.11l9-4.5c.34-.17.55-.52.55-.89s-.21-.72-.55-.89Z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 17c-.46 0-.93-.11-1.34-.32L5 13.85v1.59C5 17.5 8.12 20 12 20s7-2.49 7-4.56v-1.59l-5.66 2.83c-.41.21-.88.32-1.34.32"
                        />
                      </svg>
                    )}
                    {item.icon === "user" && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        className="h-6 w-6 shrink-0"
                        style={{ color: ICON_PURPLE }}
                        aria-hidden
                      >
                        <path
                          fill="currentColor"
                          d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 10c4.42 0 8 1.79 8 4v2H4v-2c0-2.21 3.58-4 8-4"
                        />
                      </svg>
                    )}
                    {item.icon === "aplus" && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 256 256"
                        className="h-6 w-6 shrink-0"
                        style={{ color: ICON_PURPLE }}
                        aria-hidden
                      >
                        <path
                          fill="currentColor"
                          d="M96 113.89L107.06 136H84.94ZM232 56v160a8 8 0 0 1-11.58 7.16L192 208.94l-28.42 14.22a8 8 0 0 1-7.16 0L128 208.94l-28.42 14.22a8 8 0 0 1-7.16 0L64 208.94l-28.42 14.22A8 8 0 0 1 24 216V56a16 16 0 0 1 16-16h176a16 16 0 0 1 16 16m-96.84 100.42l-32-64a8 8 0 0 0-14.32 0l-32 64a8 8 0 0 0 14.32 7.16L76.94 152h38.12l5.78 11.58a8 8 0 1 0 14.32-7.16M208 128a8 8 0 0 0-8-8h-16v-16a8 8 0 0 0-16 0v16h-16a8 8 0 0 0 0 16h16v16a8 8 0 0 0 16 0v-16h16a8 8 0 0 0 8-8"
                        />
                      </svg>
                    )}
                    {item.icon === "message" && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        className="h-6 w-6 shrink-0"
                        style={{ color: ICON_PURPLE }}
                        aria-hidden
                      >
                        <path
                          fill="currentColor"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 21a9 9 0 1 0-7.605-4.185L3 21l4.185-1.395A8.96 8.96 0 0 0 12 21"
                        />
                      </svg>
                    )}
                  </div>
                  <div className="min-w-0 flex-1 pt-0.5 transition-colors duration-400 ease-out">
                    <h3
                      className="mb-1.5 text-lg font-bold text-[#701f66] transition-colors duration-400 ease-out group-hover:text-white dark:text-[#d4a5cf] dark:group-hover:text-white md:text-xl"
                      style={{ lineHeight: 1.3 }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-black transition-colors duration-400 ease-out group-hover:text-white/90 dark:text-zinc-300 dark:group-hover:text-white/90 md:text-base" style={{ lineHeight: 1.75 }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 3D teachers image with bottom fade — fills section height */}
          <div className="relative order-2 flex h-[300px] w-full items-end justify-center lg:order-none lg:h-full lg:min-h-[320px] lg:justify-end">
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

        {/* Mobile 2×2 feature cards (hidden on desktop) */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:hidden">
          {features.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border border-gray-200 bg-white p-4 text-right"
            >
              {/* Icon circle */}
              <div
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white"
                style={{ borderColor: CIRCLE_BORDER }}
              >
                {item.icon === "graduation" && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0"
                    style={{ color: ICON_PURPLE }}
                    aria-hidden
                  >
                    <path
                      fill="currentColor"
                      d="m21.45 8.61l-9-4.5a1 1 0 0 0-.89 0l-6 3l-3 1.5l-1 .5a1 1 0 0 0-.55.89v6h2v-5.38l8.55 4.28c.14.07.29.11.45.11s.31-.04.45-.11l9-4.5c.34-.17.55-.52.55-.89s-.21-.72-.55-.89Z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 17c-.46 0-.93-.11-1.34-.32L5 13.85v1.59C5 17.5 8.12 20 12 20s7-2.49 7-4.56v-1.59l-5.66 2.83c-.41.21-.88.32-1.34.32"
                    />
                  </svg>
                )}
                {item.icon === "user" && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0"
                    style={{ color: ICON_PURPLE }}
                    aria-hidden
                  >
                    <path
                      fill="currentColor"
                      d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 10c4.42 0 8 1.79 8 4v2H4v-2c0-2.21 3.58-4 8-4"
                    />
                  </svg>
                )}
                {item.icon === "aplus" && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 256 256"
                    className="h-5 w-5 shrink-0"
                    style={{ color: ICON_PURPLE }}
                    aria-hidden
                  >
                    <path
                      fill="currentColor"
                      d="M96 113.89L107.06 136H84.94ZM232 56v160a8 8 0 0 1-11.58 7.16L192 208.94l-28.42 14.22a8 8 0 0 1-7.16 0L128 208.94l-28.42 14.22a8 8 0 0 1-7.16 0L64 208.94l-28.42 14.22A8 8 0 0 1 24 216V56a16 16 0 0 1 16-16h176a16 16 0 0 1 16 16m-96.84 100.42l-32-64a8 8 0 0 0-14.32 0l-32 64a8 8 0 0 0 14.32 7.16L76.94 152h38.12l5.78 11.58a8 8 0 1 0 14.32-7.16M208 128a8 8 0 0 0-8-8h-16v-16a8 8 0 0 0-16 0v16h-16a8 8 0 0 0 0 16h16v16a8 8 0 0 0 16 0v-16h16a8 8 0 0 0 8-8"
                    />
                  </svg>
                )}
                {item.icon === "message" && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0"
                    style={{ color: ICON_PURPLE }}
                    aria-hidden
                  >
                    <path
                      fill="currentColor"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 21a9 9 0 1 0-7.605-4.185L3 21l4.185-1.395A8.96 8.96 0 0 0 12 21"
                    />
                  </svg>
                )}
              </div>
              <h3
                className="mb-1.5 text-sm font-bold text-[#701f66]"
                style={{ lineHeight: 1.3 }}
              >
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-gray-600" style={{ lineHeight: 1.7 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
