// developed by gadaou.ai
/**
 * Root layout - applies to the entire application
 */
import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import { CartProvider } from "@/contexts/CartContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://husniacademy.com"),
  authors: [{ name: "منصة حسني" }],
  creator: "منصة حسني",
  publisher: "منصة حسني",
  generator: "Gadaou.AI",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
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
      </head>
      <body className="overflow-x-hidden min-h-screen">
        <AppProviders>
          <CartProvider>{children}</CartProvider>
        </AppProviders>
      </body>
    </html>
  );
}
