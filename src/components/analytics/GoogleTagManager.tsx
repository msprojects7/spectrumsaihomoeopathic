"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { GTM_ID, pushDataLayerEvent } from "@/lib/gtm";

export function GoogleTagManager() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    pushDataLayerEvent("virtual_page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      const linkText = (
        anchor.getAttribute("aria-label") ||
        anchor.textContent ||
        ""
      )
        .replace(/\s+/g, " ")
        .trim();
      const pagePath = window.location.pathname;

      if (href.startsWith("tel:")) {
        pushDataLayerEvent("phone_click", {
          phone_number: href.replace("tel:", ""),
          link_text: linkText,
          page_path: pagePath,
        });
      } else if (href.includes("wa.me/")) {
        pushDataLayerEvent("whatsapp_click", {
          link_url: href,
          link_text: linkText,
          page_path: pagePath,
        });
      } else if (href.startsWith("mailto:")) {
        pushDataLayerEvent("email_click", {
          email_address: href.replace("mailto:", "").split("?")[0],
          link_text: linkText,
          page_path: pagePath,
        });
      } else if (href.includes("google.com/maps")) {
        pushDataLayerEvent("maps_directions_click", {
          link_url: href,
          link_text: linkText,
          page_path: pagePath,
        });
      } else if (href === "/appointment" || href.startsWith("/appointment?")) {
        pushDataLayerEvent("appointment_cta_click", {
          link_url: href,
          link_text: linkText,
          page_path: pagePath,
        });
      }
    };

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  if (!GTM_ID) return null;

  return (
    <Script
      id="google-tag-manager"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
      }}
    />
  );
}
