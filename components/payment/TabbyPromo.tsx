"use client";

import { useEffect, useRef, useId } from "react";

declare global {
  interface Window {
    TabbyPromo?: new (opts: TabbyPromoOptions) => void;
  }
}

interface TabbyPromoOptions {
  selector: string;
  currency: string;
  price: string;
  lang?: string;
  source?: "product" | "cart";
  shouldInheritBg?: boolean;
  publicKey: string;
  merchantCode: string;
}

interface TabbyPromoProps {
  price: number;
  currency: string;
  lang?: "en" | "ar";
  source?: "product" | "cart";
  className?: string;
  publicKey: string;
  merchantCode: string;
}

const TABBY_PROMO_SCRIPT = "https://checkout.tabby.ai/tabby-promo.js";

export function TabbyPromo({
  price,
  currency,
  lang = "ar",
  source = "product",
  className = "",
  publicKey,
  merchantCode,
}: TabbyPromoProps) {
  const id = `tabby-promo-${useId().replace(/:/g, "")}`;
  const initRef = useRef(false);

  useEffect(() => {
    if (!publicKey || !merchantCode || price <= 0) return;

    const init = () => {
      if (initRef.current) return;
      const TabbyPromoClass = window.TabbyPromo;
      const el = document.getElementById(id);
      if (!TabbyPromoClass || !el) return;

      try {
        new TabbyPromoClass({
          selector: `#${id}`,
          currency,
          price: price.toFixed(2),
          lang,
          source,
          shouldInheritBg: false,
          publicKey,
          merchantCode,
        });
        initRef.current = true;
      } catch (err) {
        console.error("TabbyPromo init error:", err);
      }
    };

    if (window.TabbyPromo) {
      init();
      return;
    }

    if (document.querySelector(`script[src="${TABBY_PROMO_SCRIPT}"]`)) {
      const check = setInterval(() => {
        if (window.TabbyPromo) {
          clearInterval(check);
          init();
        }
      }, 100);
      return () => clearInterval(check);
    }

    const script = document.createElement("script");
    script.src = TABBY_PROMO_SCRIPT;
    script.async = true;
    script.onload = () => init();
    document.head.appendChild(script);

    return () => {
      initRef.current = false;
    };
  }, [id, price, currency, lang, source, publicKey, merchantCode]);

  if (!publicKey || !merchantCode || price <= 0) return null;

  return <div id={id} className={className} />;
}
