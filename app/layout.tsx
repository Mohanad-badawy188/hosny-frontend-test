/**
 * Developed by Gadaou
 * gadaou.ai
 * Root layout - applies to the entire application
 */
import type { Metadata } from "next";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import StructuredData from "@/components/StructuredData";
import { CartProvider } from "@/contexts/CartContext";

export const metadata: Metadata = {
  title: "منصة حسني - منصة تعليمية رائدة",
  description: "منصة تعليمية رائدة تهدف إلى تطوير مهارات الطلاب",
  keywords: "تعليم, منصة تعليمية, حسني, طلاب, مهارات, تعلم",
  authors: [{ name: "منصة حسني" }],
  creator: "منصة حسني",
  publisher: "منصة حسني",
  generator: "Gadaou.AI",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://husniacademy.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "منصة حسني - منصة تعليمية رائدة",
    description: "منصة تعليمية رائدة تهدف إلى تطوير مهارات الطلاب",
    url: "https://husniacademy.com",
    siteName: "منصة حسني",
    locale: "ar_SA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "منصة حسني - منصة تعليمية رائدة",
    description: "منصة تعليمية رائدة تهدف إلى تطوير مهارات الطلاب",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/13-02.png",
    shortcut: "/13-02.png",
    apple: "/13-02.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar">
      <head>
        <meta charSet="UTF-8" />
        <StructuredData />
      </head>
      <body className="overflow-x-hidden min-h-screen">
        <CartProvider>
          {children}
          <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </CartProvider>
      </body>
    </html>
  );
}
//gadaou.aiii
