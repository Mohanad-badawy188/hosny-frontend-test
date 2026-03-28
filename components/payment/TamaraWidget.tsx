"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    tamaraWidgetConfig?: {
      lang: string;
      country: string;
      publicKey: string;
      css?: string;
      style?: Record<string, unknown>;
    };
    TamaraWidgetV2?: {
      refresh: () => void;
    };
  }
}

interface TamaraWidgetProps {
  price: number;
  currency?: string;
  lang?: "en" | "ar";
  country?: string;
  className?: string;
  publicKey: string;
  /** "tamara-summary" for product/cart pages, "single-checkout" for checkout */
  widgetType?: "tamara-summary" | "single-checkout";
  inlineType?: string;
}

const TAMARA_WIDGET_SCRIPT =
  "https://cdn.tamara.co/widget-v2/tamara-widget.js";

export function TamaraWidget({
  price,
  currency = "SAR",
  lang = "ar",
  country = "SA",
  className = "",
  publicKey,
  widgetType = "tamara-summary",
  inlineType = "2",
}: TamaraWidgetProps) {
  const initialized = useRef(false);

  useEffect(() => {
    if (!publicKey || price <= 0) return;

    window.tamaraWidgetConfig = {
      lang,
      country,
      publicKey,
    };

    const refresh = () => {
      if (window.TamaraWidgetV2) {
        window.TamaraWidgetV2.refresh();
      }
    };

    if (
      initialized.current ||
      document.querySelector(`script[src="${TAMARA_WIDGET_SCRIPT}"]`)
    ) {
      refresh();
      return;
    }

    const script = document.createElement("script");
    script.src = TAMARA_WIDGET_SCRIPT;
    script.defer = true;
    script.onload = () => {
      initialized.current = true;
      refresh();
    };
    document.head.appendChild(script);
  }, [price, currency, lang, country, publicKey]);

  if (!publicKey || price <= 0) return null;

  return (
    <div className={className}>
      <tamara-widget
        type={widgetType}
        amount={price.toString()}
        inline-type={inlineType}
        lang={lang}
        currency={currency}
        country={country}
      />
    </div>
  );
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "tamara-widget": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          type?: string;
          amount?: string;
          "inline-type"?: string;
          lang?: string;
          currency?: string;
          country?: string;
        },
        HTMLElement
      >;
    }
  }
}
