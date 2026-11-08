// Thin Analytics Wrapper (Section 12)
// OFF by default. Nothing loads or tracks unless NEXT_PUBLIC_ANALYTICS_ID is configured.

type AnalyticsEvent =
  | "click_call"
  | "click_whatsapp"
  | "submit_enquiry"
  | "add_to_enquiry_list"
  | "download_catalogue"
  | "open_quick_enquiry"
  | "open_chatbot"
  | "chatbot_quick_reply"
  | "chatbot_whatsapp_handoff";

export function trackEvent(name: AnalyticsEvent, params?: Record<string, string | number | boolean>): void {
  if (typeof window === "undefined") return;

  const analyticsId = process.env.NEXT_PUBLIC_ANALYTICS_ID;
  if (!analyticsId) {
    // Analytics is disabled; no telemetry sent
    return;
  }

  try {
    // If Google Analytics gtag is present
    if (typeof (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag === "function") {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag("event", name, params);
    }
  } catch {
    // Fail silently
  }
}
