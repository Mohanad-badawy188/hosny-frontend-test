"use client";

import { useEffect, useRef, useId } from "react";

declare global {
  interface Window {
    TabbyCard?: new (opts: TabbyCardOptions) => void;
  }
}

interface TabbyCardOptions {
  selector: string;
  currency: string;
  price: string;
  lang?: string;
  shouldInheritBg?: boolean;
  publicKey: string;
  merchantCode: string;
}

interface TabbyCardProps {
  price: number;
  currency: string;
  lang?: "en" | "ar";
  className?: string;
  publicKey: string;
  merchantCode: string;
}

const TABBY_CARD_SCRIPT = "https://checkout.tabby.ai/tabby-card.js";

/**
 * Tabby Checkout Snippet - displays payment schedule during checkout.
 * Per docs: https://docs.tabby.ai/pay-in-4-custom-integration/on-site-messaging#checkout-snippet
 * Place under the Tabby payment method option. Display when Tabby is selected/visible.
 */
export function TabbyCard({
  price,
  currency,
  lang = "ar",
  className = "",
  publicKey,
  merchantCode,
}: TabbyCardProps) {
  const id = `tabby-card-${useId().replace(/:/g, "")}`;
  const initRef = useRef(false);

  useEffect(() => {
    if (!publicKey || !merchantCode || price <= 0) return;

    const init = () => {
      if (initRef.current) return;
      const TabbyCardClass = window.TabbyCard;
      const el = document.getElementById(id);
      if (!TabbyCardClass || !el) return;

      try {
        new TabbyCardClass({
          selector: `#${id}`,
          currency,
          price: price.toFixed(2),
          lang,
          shouldInheritBg: false,
          publicKey,
          merchantCode,
        });
        initRef.current = true;
      } catch (err) {
        console.error("TabbyCard init error:", err);
      }
    };

    if (window.TabbyCard) {
      init();
      return;
    }

    if (document.querySelector(`script[src="${TABBY_CARD_SCRIPT}"]`)) {
      const check = setInterval(() => {
        if (window.TabbyCard) {
          clearInterval(check);
          init();
        }
      }, 100);
      return () => clearInterval(check);
    }

    const script = document.createElement("script");
    script.src = TABBY_CARD_SCRIPT;
    script.async = true;
    script.onload = () => init();
    document.head.appendChild(script);

    return () => {
      initRef.current = false;
    };
  }, [id, price, currency, lang, publicKey, merchantCode]);

  if (!publicKey || !merchantCode || price <= 0) return null;

  return <div id={id} className={className} />;
}
