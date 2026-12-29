"use client";

import Link from "next/link";

const STORAGE_KEY = "sassa-consent-v1";
const DECIDED_CLASS = "consent-decided";

type Choice = "granted" | "denied";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

function applyConsent(choice: Choice) {
  const value = choice === "granted" ? "granted" : "denied";
  try {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function () {
        window.dataLayer!.push(arguments);
      };
    }
    window.gtag("consent", "update", {
      ad_storage: value,
      ad_user_data: value,
      ad_personalization: value,
      analytics_storage: value,
    });
  } catch {
    /* consent stays denied by default */
  }
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    /* storage blocked — choice applies to this page view only */
  }
  document.documentElement.classList.add(DECIDED_CLASS);
}

/**
 * Minimal consent notice for advertising and analytics cookies.
 *
 * Google's EU user consent policy and AdSense require consent before
 * personalised ads or analytics cookies are used. Consent defaults are set
 * to "denied" in the layout before any tag loads; this banner only upgrades
 * them when the visitor says yes. Nothing is tracked and no data is sent.
 *
 * The notice is always in the server HTML and is hidden with a CSS class that
 * a head script sets when a choice is already stored. That keeps the first
 * paint correct and keeps the server and client markup identical.
 */
export default function ConsentBanner() {
  const choose = (choice: Choice) => {
    applyConsent(choice);
  };

  return (
    <div
      data-consent-banner=""
      role="dialog"
      aria-label="Cookie and advertising consent"
      className="fixed bottom-0 left-0 right-0 z-[60] border-t border-border bg-paper shadow-[0_-4px_20px_rgba(0,0,0,0.08)] print:hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center gap-4">
        <p className="text-sm text-body leading-relaxed flex-1">
          <span className="font-bold text-carbon">Your choice about ads.</span>{" "}
          This site may use Google AdSense to display advertising and may measure visits with analytics. Optional
          cookies may be used for advertising personalisation and measurement where enabled. You can choose
          essential only and still read every page. Details are in the{" "}
          <Link href="/privacy" className="font-bold text-violet underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="px-4 py-2.5 rounded-lg border border-border text-xs font-bold text-carbon hover:bg-surface transition"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="px-4 py-2.5 rounded-lg bg-violet text-white text-xs font-bold hover:opacity-90 transition"
          >
            Allow optional cookies
          </button>
        </div>
      </div>
    </div>
  );
}
