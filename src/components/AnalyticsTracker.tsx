import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackEvent } from "@/lib/analytics";
import { pageMetadata } from "@/data/seo";

export default function AnalyticsTracker() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";

    if (!Object.prototype.hasOwnProperty.call(pageMetadata, path)) {
      return;
    }

    trackEvent("page_view", {
      page_path: path
    });

    if (path.startsWith("/services/")) {
      trackEvent("service_view", {
        service_name: path.split("/").pop() || ""
      });
    }
  }, [pathname]);

  useEffect(() => {
    const playedVideos = new WeakSet<HTMLVideoElement>();

    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;

      const url = new URL(link.href, window.location.origin);
      const host = url.hostname.toLowerCase();

      const pagePath =
        window.location.pathname.replace(/\/+$/, "") || "/";

      const path = Object.prototype.hasOwnProperty.call(
        pageMetadata, pagePath
      ) ? pagePath : "other";

      if (host === "wa.me" || host === "api.whatsapp.com") {
        trackEvent("whatsapp_click", {
          page_path: path
        });

        if (path === "/loud-urban-choir") {
          trackEvent("choir_booking_click", {
            booking_channel: "whatsapp"
          });
        }

        return;
      }

      const platforms = [
        "instagram.com",
        "linkedin.com",
        "youtube.com",
        "tiktok.com",
        "facebook.com"
      ];

      const platform = platforms.find(
        domain => host === domain || host.endsWith("." + domain)
      );

      if (platform) {
        trackEvent("social_click", {
          platform,
          page_path: path
        });
      }
    };

    const handleVideo = (event: Event) => {
      if (!(event.target instanceof HTMLVideoElement)) return;

      const video = event.target;

      if (playedVideos.has(video)) return;
      playedVideos.add(video);

      const pagePath = window.location.pathname.replace(/\/+$/, "") || "/";

      const path = Object.prototype.hasOwnProperty.call(
        pageMetadata, pagePath
      ) ? pagePath : "other";

      trackEvent("video_start", {
        page_path: path
      });
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("play", handleVideo, true);

    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("play", handleVideo, true);
    };
  }, []);

  return null;
}
