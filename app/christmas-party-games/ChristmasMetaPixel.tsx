"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { christmasProductConfig } from "@/config/christmas-product";
import { analyticsConfig } from "@/config/site";

const CRAFTORA_PIXEL_ID = "1484931860490470";
const FBEVENTS_READY_EVENT = "craftora-fbq-ready";

interface CraftoraPixelRuntimeState {
  initializedPixels: Record<string, boolean>;
  initialGlobalPageViewConsumed: boolean;
  trackedVisitActive: boolean;
}

function getRuntimeState(): CraftoraPixelRuntimeState {
  const win = window as unknown as {
    __craftoraPixelState?: CraftoraPixelRuntimeState;
  };
  if (!win.__craftoraPixelState) {
    win.__craftoraPixelState = {
      initializedPixels: {},
      initialGlobalPageViewConsumed: false,
      trackedVisitActive: false,
    };
  }
  return win.__craftoraPixelState;
}

function getInitialDocumentPathname(): string | null {
  if (typeof performance === "undefined") return null;
  const navEntry = performance.getEntriesByType("navigation")[0];
  if (!navEntry?.name) return null;
  try {
    return new URL(navEntry.name).pathname;
  } catch {
    return null;
  }
}

export function ChristmasMetaPixel() {
  const pathname = usePathname();
  const globalMetaPixelId = analyticsConfig.metaPixelId.trim();
  const shouldLoadOwnScript = !globalMetaPixelId;

  useEffect(() => {
    if (pathname !== christmasProductConfig.slug) return;

    const state = getRuntimeState();
    let cancelled = false;
    let pollTimer: number | undefined;

    const trackVisitOnce = () => {
      if (cancelled || typeof window.fbq !== "function") return;
      if (state.trackedVisitActive) return;

      // Ensure Pixel ID is initialized only once in this browser session
      if (!state.initializedPixels[CRAFTORA_PIXEL_ID]) {
        if (globalMetaPixelId !== CRAFTORA_PIXEL_ID) {
          window.fbq("init", CRAFTORA_PIXEL_ID);
        }
        state.initializedPixels[CRAFTORA_PIXEL_ID] = true;
      }

      // If global Analytics already fired PageView on initial load of this exact route,
      // skip the duplicate initial PageView and only send ViewContent.
      const globalFiredInitialPageViewHere =
        globalMetaPixelId === CRAFTORA_PIXEL_ID &&
        !state.initialGlobalPageViewConsumed &&
        getInitialDocumentPathname() === christmasProductConfig.slug;

      if (globalFiredInitialPageViewHere) {
        state.initialGlobalPageViewConsumed = true;
      } else {
        window.fbq("track", "PageView");
      }

      window.fbq("track", "ViewContent", {
        content_name: christmasProductConfig.name,
        content_type: "product",
        content_ids: ["christmas-party-games"],
        currency: christmasProductConfig.currency,
        value: christmasProductConfig.priceNumber,
      });

      state.trackedVisitActive = true;
    };

    if (typeof window.fbq === "function") {
      trackVisitOnce();
    } else {
      const onReady = () => trackVisitOnce();
      window.addEventListener(FBEVENTS_READY_EVENT, onReady, { once: true });

      // Fallback poll in case global Analytics initializes window.fbq after hydration
      let attempts = 0;
      pollTimer = window.setInterval(() => {
        attempts += 1;
        if (typeof window.fbq === "function") {
          window.clearInterval(pollTimer);
          trackVisitOnce();
        } else if (attempts >= 40) {
          window.clearInterval(pollTimer);
        }
      }, 100);

      return () => {
        cancelled = true;
        window.removeEventListener(FBEVENTS_READY_EVENT, onReady);
        if (pollTimer !== undefined) window.clearInterval(pollTimer);
        window.setTimeout(() => {
          if (window.location.pathname !== christmasProductConfig.slug) {
            state.trackedVisitActive = false;
          }
        }, 0);
      };
    }

    return () => {
      cancelled = true;
      if (pollTimer !== undefined) window.clearInterval(pollTimer);
      window.setTimeout(() => {
        if (window.location.pathname !== christmasProductConfig.slug) {
          state.trackedVisitActive = false;
        }
      }, 0);
    };
  }, [pathname, globalMetaPixelId]);

  if (!shouldLoadOwnScript) {
    return null;
  }

  return (
    <>
      <Script id="craftora-meta-pixel" strategy="afterInteractive">
        {`
          (function(f,b,e,v,n,t,s){
            if(!f.fbq){
              n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s);
            }
            f.__craftoraPixelState = f.__craftoraPixelState || {
              initializedPixels: {},
              initialGlobalPageViewConsumed: false,
              trackedVisitActive: false
            };
            if(!f.__craftoraPixelState.initializedPixels['${CRAFTORA_PIXEL_ID}']){
              f.fbq('init', '${CRAFTORA_PIXEL_ID}');
              f.__craftoraPixelState.initializedPixels['${CRAFTORA_PIXEL_ID}'] = true;
            }
            f.dispatchEvent(new Event('${FBEVENTS_READY_EVENT}'));
          })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${CRAFTORA_PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
