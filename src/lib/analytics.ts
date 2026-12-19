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
  dataLayer?: unknown[];
};

export type ConsentChoice = "accepted" | "rejected";

const GTM_ID = "GTM-NJGBX2ZL";
const CONSENT_KEY = "talentville_analytics_consent";

let analyticsStarted = false;

export function getConsent(): ConsentChoice | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);

    return value === "accepted" || value === "rejected"
      ? value
      : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Continue safely if browser storage is unavailable.
  }
}

export function startAnalytics() {
  if (typeof window === "undefined" || analyticsStarted) return;

  const analyticsWindow = window as AnalyticsWindow;

  analyticsWindow.dataLayer =
    analyticsWindow.dataLayer || [];

  const dataLayer = analyticsWindow.dataLayer;

  function gtag(..._args: unknown[]) {
    dataLayer.push(arguments);
  }

  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });

  gtag("consent", "update", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });

  dataLayer.push({
    "gtm.start": Date.now(),
    event: "gtm.js"
  });

  const script = document.createElement("script");

  script.id = "talentville-gtm";
  script.async = true;
  script.src =
    `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;

  Object.assign(window, {
    "ga-disable-G-B0783Z78XE": false
  });

  analyticsStarted = true;

  document.head.appendChild(script);
}

export function stopAnalytics() {
  const wasStarted = analyticsStarted;

  analyticsStarted = false;

  Object.assign(window, {
    "ga-disable-G-B0783Z78XE": true
  });

  document.cookie.split(";").forEach(cookie => {
    const name = cookie.split("=")[0].trim();

    if (name === "_ga" || name.startsWith("_ga_")) {
      const expired = `${name}=; Max-Age=0; path=/`;

      document.cookie = expired;

      document.cookie =
        `${expired}; domain=.talentvilleafrica.com`;

      document.cookie =
        `${expired}; domain=${window.location.hostname}`;
    }
  });

  if (wasStarted) {
    window.location.reload();
  }
}

export function trackEvent(
  event: AnalyticsEvent,
  parameters: AnalyticsParameters = {}
) {
  if (
    typeof window === "undefined" ||
    !analyticsStarted
  ) {
    return;
  }

  const analyticsWindow = window as AnalyticsWindow;

  analyticsWindow.dataLayer =
    analyticsWindow.dataLayer || [];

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
