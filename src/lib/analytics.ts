export type AnalyticsEvent =
  | "page_view"
  | "service_view"
  | "whatsapp_click"
  | "choir_booking_click"
  | "generate_lead"
  | "video_start"
  | "social_click";

type AnalyticsParameters = Record<string, string | number | boolean>;

type AnalyticsWindow = Window & {
  dataLayer?: Record<string, unknown>[];
};

export function trackEvent(
  event: AnalyticsEvent,
  parameters: AnalyticsParameters = {}
) {
  if (typeof window === "undefined") return;

  const analyticsWindow = window as AnalyticsWindow;

  analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];

  // Clear previous event parameters to prevent stale tracking values.
  analyticsWindow.dataLayer.push({
    page_path: undefined,
    service_name: undefined,
    booking_channel: undefined,
    platform: undefined,
    lead_source: undefined,
    ...parameters,
    event
  });
}