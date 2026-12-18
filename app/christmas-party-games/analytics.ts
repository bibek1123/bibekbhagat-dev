"use client";

import { christmasProductConfig } from "@/config/christmas-product";

function trackGA4(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

function trackPixel(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", eventName, params);
  }
}

export function trackChristmasPageView() {
  const payload = {
    item_name: christmasProductConfig.name,
    currency: christmasProductConfig.currency,
    value: christmasProductConfig.priceNumber,
    page_path: christmasProductConfig.slug,
  };
  trackGA4("view_item", payload);
  trackPixel("ViewContent", {
    content_name: christmasProductConfig.name,
    content_type: "product",
    currency: christmasProductConfig.currency,
    value: christmasProductConfig.priceNumber,
  });
}

export function trackChristmasCtaClick(ctaLocation: string) {
  trackGA4("christmas_cta_click", {
    cta_location: ctaLocation,
    item_name: christmasProductConfig.name,
  });
}

export function trackChristmasCheckoutClick(ctaLocation: string) {
  trackChristmasCtaClick(ctaLocation);

  trackGA4("begin_checkout", {
    cta_location: ctaLocation,
    item_name: christmasProductConfig.name,
    currency: christmasProductConfig.currency,
    value: christmasProductConfig.priceNumber,
    outbound_provider: "superprofile",
  });

  trackPixel("InitiateCheckout", {
    content_name: christmasProductConfig.name,
    currency: christmasProductConfig.currency,
    value: christmasProductConfig.priceNumber,
  });
}
