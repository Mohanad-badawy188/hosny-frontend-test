"use client";

import { useEffect, useRef } from "react";

interface TabbyPromoProps {
  price: number;
  currency?: string;
  lang?: string;
  publicKey: string;
  merchantCode: string;
  className?: string;
}

export default function TabbyPromo({
  price,
  currency = "SAR",
  lang = "ar",
  publicKey = process.env.NEXT_PUBLIC_TABBY_PUBLIC_KEY || "",
  merchantCode = process.env.NEXT_PUBLIC_TABBY_MERCHANT_CODE || "",
  className = "",
}: TabbyPromoProps) {
  const tabbyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    console.log("TabbyPromo: Initializing with props:", {
      price,
      currency,
      lang,
      publicKey: publicKey ? "***" + publicKey.slice(-4) : "MISSING",
      merchantCode: merchantCode ? "***" + merchantCode.slice(-4) : "MISSING",
    });

    // Validate required props
    if (!publicKey || !merchantCode) {
      console.warn("TabbyPromo: Missing required publicKey or merchantCode", {
        publicKey: !!publicKey,
        merchantCode: !!merchantCode,
      });
      return;
    }

    // Load Tabby script if not already loaded
    const loadTabbyScript = () => {
      console.log(
        "TabbyPromo: Checking if TabbyPromo is available:",
        !!window.TabbyPromo
      );

      if (window.TabbyPromo && typeof window.TabbyPromo === "function") {
        console.log(
          "TabbyPromo: TabbyPromo already available, initializing..."
        );
        initializeTabby();
        return;
      }

      console.log("TabbyPromo: Loading Tabby script...");
      const script = document.createElement("script");
      script.src = "https://checkout.tabby.ai/tabby-promo.js";
      script.async = true;
      script.onload = () => {
        console.log("TabbyPromo: Script loaded successfully");
        // Wait a bit for the script to fully initialize
        setTimeout(() => {
          waitForTabbyAndInitialize();
        }, 100);
      };
      script.onerror = () => {
        console.error("TabbyPromo: Failed to load Tabby script");
      };
      document.head.appendChild(script);
    };

    const waitForTabbyAndInitialize = () => {
      let attempts = 0;
      const maxAttempts = 10;

      const checkTabby = () => {
        attempts++;
        console.log(
          `TabbyPromo: Checking for TabbyPromo availability (attempt ${attempts}/${maxAttempts})`
        );

        if (window.TabbyPromo && typeof window.TabbyPromo === "function") {
          console.log(
            "TabbyPromo: TabbyPromo is now available, initializing..."
          );
          initializeTabby();
        } else if (attempts < maxAttempts) {
          setTimeout(checkTabby, 200);
        } else {
          console.error(
            "TabbyPromo: TabbyPromo not available after maximum attempts"
          );
        }
      };

      checkTabby();
    };

    const initializeTabby = () => {
      console.log("TabbyPromo: initializeTabby called", {
        hasTabbyPromo: !!window.TabbyPromo,
        isTabbyPromoFunction: typeof window.TabbyPromo === "function",
        hasRef: !!tabbyRef.current,
        refId: tabbyRef.current?.id,
      });

      if (
        window.TabbyPromo &&
        typeof window.TabbyPromo === "function" &&
        tabbyRef.current
      ) {
        try {
          // Clear any existing content
          tabbyRef.current.innerHTML = "";

          // Ensure price is a number and format to 2 decimal places for AED/SAR, 3 for KWD
          const numericPrice =
            typeof price === "string" ? parseFloat(price) : Number(price);

          if (isNaN(numericPrice) || numericPrice <= 0) {
            console.error("TabbyPromo: Invalid price value:", price);
            return;
          }

          const formattedPrice =
            currency === "SAR"
              ? numericPrice.toFixed(3)
              : numericPrice.toFixed(2);

          console.log("TabbyPromo: Creating TabbyPromo with config:", {
            selector: `#${tabbyRef.current.id}`,
            currency,
            price: formattedPrice,
            lang,
            source: "product",
            publicKey: publicKey ? "***" + publicKey.slice(-4) : "MISSING",
            merchantCode: merchantCode
              ? "***" + merchantCode.slice(-4)
              : "MISSING",
          });

          new window.TabbyPromo({
            selector: `#${tabbyRef.current.id}`,
            currency: currency,
            price: formattedPrice,
            lang: lang,
            source: "product",
            publicKey: publicKey,
            merchantCode: merchantCode,
          });

          console.log("TabbyPromo: TabbyPromo created successfully");
        } catch (error) {
          console.error("TabbyPromo: Error initializing TabbyPromo:", error);
        }
      } else {
        console.warn(
          "TabbyPromo: Cannot initialize - missing TabbyPromo or ref",
          {
            hasTabbyPromo: !!window.TabbyPromo,
            isTabbyPromoFunction: typeof window.TabbyPromo === "function",
            hasRef: !!tabbyRef.current,
          }
        );
      }
    };

    loadTabbyScript();

    // Cleanup function
    return () => {
      if (tabbyRef.current) {
        tabbyRef.current.innerHTML = "";
      }
    };
  }, [price, currency, lang, publicKey, merchantCode]);

  return (
    <div
      id="TabbyPromo"
      ref={tabbyRef}
      className={`tabby-promo-container ${className}`}
      style={{
        minHeight: "50px",
        border: "1px dashed #ccc",
        padding: "10px",
        backgroundColor: "#f9f9f9",
      }}
    >
      {!publicKey || !merchantCode ? (
        <div style={{ color: "red", fontSize: "12px" }}>
          TabbyPromo: Missing API keys (check console for details)
        </div>
      ) : (
        <div style={{ color: "blue", fontSize: "12px" }}>
          TabbyPromo: Loading... (check console for details)
        </div>
      )}
    </div>
  );
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    TabbyPromo: new (config: {
      selector: string;
      currency: string;
      price: string;
      lang: string;
      source: string;
      publicKey: string;
      merchantCode: string;
    }) => void;
  }
}
