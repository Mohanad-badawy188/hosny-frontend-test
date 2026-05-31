import type { Metadata } from "next";
import HomePageClient from "@/components/HomePageClient";
import StructuredData from "@/components/StructuredData";

export const metadata: Metadata = {
  title: "منصة حسني | Husni Academy — منصة تعليمية رائدة",
  description:
    "منصة حسني (Husni Academy) — منصة تعليمية رائدة في السعودية لتطوير مهارات الطلاب عبر دورات متخصصة مع أفضل المدرسين.",
  keywords:
    "منصة حسني, Husni Academy, husni academy, تعليم, منصة تعليمية, حسني, طلاب, دورات, تعلم",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "منصة حسني | Husni Academy — منصة تعليمية رائدة",
    description:
      "منصة حسني (Husni Academy) — منصة تعليمية رائدة في السعودية لتطوير مهارات الطلاب عبر دورات متخصصة مع أفضل المدرسين.",
    url: "https://husniacademy.com",
    siteName: "منصة حسني",
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: "/13-02.png",
        width: 1200,
        height: 630,
        alt: "منصة حسني - Husni Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "منصة حسني | Husni Academy — منصة تعليمية رائدة",
    description:
      "منصة حسني (Husni Academy) — منصة تعليمية رائدة في السعودية لتطوير مهارات الطلاب عبر دورات متخصصة مع أفضل المدرسين.",
    images: ["/13-02.png"],
  },
};

export default function Home() {
  return (
    <>
      <StructuredData />
      <HomePageClient />
    </>
  );
}
