"use client";

export default function GuaranteeCardSection() {
  return (
    <section
      id="guarantee-section"
      className="-my-8 w-full scroll-mt-[calc(var(--announcement-banner-height,0px)+7.25rem)] px-6 lg:my-0 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="group relative overflow-hidden rounded-lg ring-1 ring-transparent dark:ring-white/10 dark:brightness-[0.92]">
          {/* Mobile: Frame 56.png */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Frame 56.png"
            alt="الضمان الذهبي"
            className="w-full object-cover object-center lg:hidden"
          />
          {/* Desktop: daman.svg */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/daman.svg"
            alt="الضمان الذهبي"
            className="hidden w-full object-cover object-center lg:block"
          />
          {/* Shine wave overlay — big, slow, cinematic sweep on hover */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)" }}
            aria-hidden
          >
            {/* Main wave — large, soft falloff */}
            <div
              className="absolute left-0 top-0 bottom-0 w-[72%] -translate-x-full bg-no-repeat group-hover:translate-x-[280%]"
              style={{
                backgroundImage:
                  "linear-gradient(102deg, transparent 0%, transparent 12%, rgba(255,255,255,0.08) 22%, rgba(255,255,255,0.22) 35%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.22) 65%, rgba(255,255,255,0.08) 78%, transparent 88%, transparent 100%)",
                backgroundSize: "100% 100%",
                transition: "transform 2.2s cubic-bezier(0.22, 0.61, 0.36, 1)",
              }}
            />
            {/* Trailing wave — slower, golden tint */}
            <div
              className="absolute left-0 top-0 bottom-0 w-[65%] -translate-x-full bg-no-repeat group-hover:translate-x-[320%]"
              style={{
                backgroundImage:
                  "linear-gradient(102deg, transparent 0%, transparent 18%, rgba(255,248,235,0.06) 28%, rgba(255,248,235,0.18) 42%, rgba(255,248,235,0.38) 55%, rgba(255,248,235,0.18) 68%, rgba(255,248,235,0.06) 82%, transparent 92%, transparent 100%)",
                backgroundSize: "100% 100%",
                transition: "transform 2.8s cubic-bezier(0.22, 0.61, 0.36, 1)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
