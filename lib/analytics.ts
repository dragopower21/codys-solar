"use client";

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

export type AnalyticsEvent =
  | "view_homepage"
  | "click_nav_quote"
  | "open_quote_modal"
  | "start_quote"
  | "step_complete_1"
  | "step_complete_2"
  | "step_complete_3"
  | "submit_quote_success"
  | "submit_quote_error";

export function trackEvent(
  event: AnalyticsEvent,
  data?: Record<string, unknown>
) {
  const timestamp = new Date().toISOString();

  // Push to window.dataLayer (GTM-compatible)
  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...data, timestamp });
  }

  // POST to server-side log
  if (typeof fetch !== "undefined") {
    fetch("/api/event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event, data, timestamp }),
    }).catch(() => {
      // Silently fail — analytics should never break UX
    });
  }
}
