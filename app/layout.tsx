// developed by gadaou.ai
/**
 * Root layout - applies to the entire application
 */
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import { CartProvider } from "@/contexts/CartContext";
import { siteConfig } from "@/lib/site-config";
import { rootMetadata } from "@/lib/root-metadata";

export const metadata = rootMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={siteConfig.language}>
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
