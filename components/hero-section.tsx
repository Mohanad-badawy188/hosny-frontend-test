"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Globe, Building2, GraduationCap, Search } from "lucide-react";
import OrbitingSystem from "@/components/orbiting-system";
import { getPublicUniversities, PublicUniversity } from "@/server-actions/course";

export default function HeroSection() {
  const [country, setCountry] = useState("sa");
  const [university, setUniversity] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [universities, setUniversities] = useState<PublicUniversity[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchUniversities = async () => {
      try {
        const response = await getPublicUniversities();
        setUniversities(response.universities);
      } catch (err) {
        console.error("Error fetching universities:", err);
      }
    };
    fetchUniversities();
  }, []);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (country) params.set("country", country);
    if (university) params.set("university", university);
    if (specialty) params.set("specialty", specialty);
    window.location.href = `/all-courses?${params.toString()}`;
  };

  return (
    <section
      dir="rtl"
      className="relative flex min-h-[calc(100vh-80px)] w-full flex-col overflow-hidden bg-white pt-16 dark:bg-background lg:pt-0"
    >
      {/* Soft pink radial gradient blob — right side (light) */}
      <div
        className="pointer-events-none absolute inset-0 dark:hidden"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 72% 50%, #F5E0EF 0%, transparent 65%)",
        }}
      />
      {/* Dark: muted violet brand wash */}
      <div
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 72% 50%, rgba(135, 59, 111, 0.28) 0%, transparent 65%)",
        }}
      />

      {/* Content grid */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-1 items-start lg:items-center px-6 pt-8 pb-4 lg:py-20 lg:px-16">
        <div className="grid w-full grid-cols-1 items-center gap-2 lg:grid-cols-2 lg:gap-20">

          {/* ── Left column: text + search bar (aligned block) ── */}
          <motion.div
            className="flex flex-col items-center text-center lg:items-end lg:text-right"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {/* Aligned block: same width for heading, paragraph, and search */}
            <div className="flex w-full max-w-xl flex-col gap-5 lg:gap-10">
              <h1
                className="text-5xl font-bold text-[#6f2c6f] dark:text-[#d4a5cf] lg:text-6xl"
                style={{ lineHeight: "1.35" }}
              >
                <span className="block">منصة حسني</span>
                <span className="mt-2 block">بوابتك نحو التفوق</span>
              </h1>

              <p
                className="text-base leading-relaxed text-black dark:text-zinc-200"
                style={{ lineHeight: "1.9" }}
              >
                منصة حسني هي منصة تعليمية رقمية تهدف إلى تقديم تجربة تعليمية متكاملة
                تعتمد على الشرح الواضح، والتنظيم الذكي، والمتابعة المستمرة لمستوى الطالب.
                نحرص على تبسيط المعلومات وتقديمها بأسلوب عملي يساعد الطلاب على الفهم
                الحقيقي وتحقيق أفضل النتائج الأكاديمية.
              </p>

              {/* ── Search filter bar (desktop only) ── */}
              <div className="hidden w-full rounded-2xl border border-transparent bg-white p-3 shadow-[0_4px_24px_rgba(0,0,0,0.10)] dark:border-border dark:bg-card dark:shadow-[0_4px_28px_rgba(0,0,0,0.35)] lg:block">
                <div className="flex items-center gap-0">
                  {/* Country */}
                  <div className="flex flex-1 items-center gap-2 px-3">
                    <Globe className="size-4 shrink-0 text-gray-400 dark:text-zinc-500" />
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full cursor-pointer bg-transparent py-1 text-sm font-medium tracking-wide text-gray-600 outline-none transition-colors hover:text-gray-800 focus:text-gray-800 dark:text-zinc-300 dark:hover:text-zinc-100 dark:focus:text-zinc-100"
                    >
                      <option value="sa">السعودية</option>
                    </select>
                  </div>

                  <div className="h-8 w-px bg-gray-200 dark:bg-zinc-600" />

                  {/* University */}
                  <div className="flex flex-1 items-center gap-2 px-3">
                    <Building2 className="size-4 shrink-0 text-gray-400 dark:text-zinc-500" />
                    <select
                      value={university}
                      onChange={(e) => setUniversity(e.target.value)}
                      className="w-full cursor-pointer bg-transparent py-1 text-sm font-medium tracking-wide text-gray-600 outline-none transition-colors hover:text-gray-800 focus:text-gray-800 dark:text-zinc-300 dark:hover:text-zinc-100 dark:focus:text-zinc-100"
                    >
                      <option value="">اختر الجامعة</option>
                      <option value="kfu">جامعة الملك فيصل</option>
                      <option value="kau">جامعة الملك عبدالعزيز</option>
                      <option value="ksu">جامعة الملك سعود</option>
                      <option value="pmu">جامعة الأمير محمد بن فهد</option>
                    </select>
                  </div>

                  <div className="h-8 w-px bg-gray-200 dark:bg-zinc-600" />

                  {/* Specialty */}
                  <div className="flex flex-1 items-center gap-2 px-3">
                    <GraduationCap className="size-4 shrink-0 text-gray-400 dark:text-zinc-500" />
                    <select
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      className="w-full cursor-pointer bg-transparent py-1 text-sm font-medium tracking-wide text-gray-600 outline-none transition-colors hover:text-gray-800 focus:text-gray-800 dark:text-zinc-300 dark:hover:text-zinc-100 dark:focus:text-zinc-100"
                    >
                      <option value="">اختر التخصص</option>
                      <option value="engineering">هندسة</option>
                      <option value="medicine">طب</option>
                      <option value="science">علوم</option>
                      <option value="business">إدارة أعمال</option>
                    </select>
                  </div>

                  {/* Search button */}
                  <motion.button
                    onClick={handleSearch}
                    whileHover={{ scale: 1.05, backgroundColor: "#6d2f5a" }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="mr-2 flex shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-white"
                    style={{ backgroundColor: "#873B6F" }}
                  >
                    <Search className="size-4" />
                    بحث
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Mobile character visual with live orbit animation (hidden on desktop) ── */}
          <div className="lg:hidden relative flex items-center justify-center py-12">
            <div className="relative" style={{ width: "min(340px, 85vw)", height: "min(340px, 85vw)" }}>
              {/* Scaled-down orbit wrapper — same technique as desktop, no overflow-hidden so rings show */}
              <div
                className="absolute inset-0"
                style={{
                  transform: "scale(0.45)",
                  transformOrigin: "center center",
                }}
              >
                <div
                  className="relative h-[996px] w-[986px]"
                  style={{ marginTop: "-328px", marginRight: "-323px" }}
                >
                  <OrbitingSystem />
                </div>
              </div>

              {/* Character image — centered on top of orbits */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Image
                  src="/new design/hh.png"
                  alt="شخصية حسني"
                  width={280}
                  height={280}
                  className="relative z-10 h-auto w-[200px] drop-shadow-xl"
                  priority
                />
              </motion.div>
            </div>
          </div>

          {/* ── Right column: orbiting system + character (desktop only) ── */}
          <motion.div
            className="relative hidden lg:flex items-center justify-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            {/* Orbit container — must be exactly 986 × 996 to match orbit coordinates */}
            <div className="relative h-[600px] w-[600px] lg:h-[700px] lg:w-[700px]">
              {/* Scaled-down orbit wrapper: orbits are designed at 986×996, we show at ~60% */}
              <div
                className="absolute inset-0"
                style={{
                  transform: "scale(0.62)",
                  transformOrigin: "center center",
                }}
              >
                <div className="relative h-[996px] w-[986px]" style={{ marginTop: "-198px", marginRight: "-193px" }}>
                  <OrbitingSystem />
                </div>
              </div>

              {/* Character image — centered on top of orbits */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Image
                  src="/new design/hh.png"
                  alt="شخصية حسني"
                  width={420}
                  height={420}
                  className="relative z-10 h-auto w-[280px] drop-shadow-2xl lg:w-[340px]"
                  priority
                />
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Mobile in-flow search bar (between character and universities) ── */}
      <div className="relative z-10 lg:hidden px-4 pt-2 pb-4">
        <div className="w-full rounded-2xl bg-white p-3 shadow-[0_4px_24px_rgba(0,0,0,0.10)]">
          <div className="flex items-center gap-0">
            {/* Country */}
            <div className="flex flex-1 items-center gap-1.5 px-2">
              <Globe className="size-3.5 shrink-0 text-gray-400" />
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full cursor-pointer bg-transparent py-1 text-xs font-medium text-gray-600 outline-none"
              >
                <option value="sa">الدولة</option>
                <option value="sa">السعودية</option>
              </select>
            </div>

            <div className="h-7 w-px bg-gray-200" />

            {/* University */}
            <div className="flex flex-1 items-center gap-1.5 px-2">
              <Building2 className="size-3.5 shrink-0 text-gray-400" />
              <select
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full cursor-pointer bg-transparent py-1 text-xs font-medium text-gray-600 outline-none"
              >
                <option value="">اختر الجامعة</option>
                <option value="kfu">جامعة الملك فيصل</option>
                <option value="kau">جامعة الملك عبدالعزيز</option>
                <option value="ksu">جامعة الملك سعود</option>
                <option value="pmu">جامعة الأمير محمد بن فهد</option>
              </select>
            </div>

            <div className="h-7 w-px bg-gray-200" />

            {/* Specialty */}
            <div className="flex flex-1 items-center gap-1.5 px-2">
              <GraduationCap className="size-3.5 shrink-0 text-gray-400" />
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full cursor-pointer bg-transparent py-1 text-xs font-medium text-gray-600 outline-none"
              >
                <option value="">اختر التخصص</option>
                <option value="engineering">هندسة</option>
                <option value="medicine">طب</option>
                <option value="science">علوم</option>
                <option value="business">إدارة أعمال</option>
              </select>
            </div>

            {/* Search button */}
            <motion.button
              onClick={handleSearch}
              whileHover={{ scale: 1.05, backgroundColor: "#6d2f5a" }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="mr-1 flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-medium text-white"
              style={{ backgroundColor: "#873B6F" }}
            >
              <Search className="size-3.5" />
              بحث
            </motion.button>
          </div>
        </div>
      </div>

      {/* University logos row — at line end of hero, auto-scroll right to left */}
      {universities.length > 0 && (
        <div className="relative z-10 w-full overflow-hidden bg-transparent px-4 pb-0 pt-2 lg:absolute lg:bottom-0 lg:left-0 lg:right-0 lg:px-16 lg:py-0 lg:pb-0 lg:[transform:translateY(5rem)]">
          <div className="mx-auto max-w-7xl overflow-hidden">
            <div dir="ltr" className="flex w-max flex-nowrap items-center gap-10 px-10 sm:gap-14 sm:px-14 lg:gap-16 lg:px-16 animate-marquee-rtl" style={{ willChange: "transform" }}>
              {[...universities, ...universities, ...universities, ...universities].map((u, index) => (
                <motion.button
                  key={`${u.id}-${index}`}
                  type="button"
                  onClick={() => router.push(`/all-courses?universityId=${encodeURIComponent(u.id)}`)}
                  className="flex shrink-0 items-center justify-center transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#873B6F]/30 focus:ring-offset-2 dark:focus:ring-offset-zinc-950"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {u.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={u.image}
                      alt={u.name}
                      className="h-40 w-auto object-contain sm:h-52 lg:h-64"
                    />
                  ) : (
                    <span className="flex h-40 w-60 items-center justify-center rounded-lg bg-gray-100 text-3xl font-bold text-[#873B6F] dark:bg-zinc-800 dark:text-[#d4a5cf] sm:h-52 sm:w-72 lg:h-64 lg:w-80">
                      {u.name.charAt(0)}
                    </span>
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
