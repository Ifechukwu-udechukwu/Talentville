import { choirSchema } from "@/data/choirSchema";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pageMetadata, siteOrigin } from "@/data/seo";

export default function PageSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const page = Object.prototype.hasOwnProperty.call(pageMetadata, path) ? pageMetadata[path] : undefined;
    const title = page?.title ?? "Page not found | The Talentville Africa";
    const description = page?.description ?? "The requested page could not be found.";
    const setMeta = (attribute: string, key: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.content = value;
    };

    const existingSchema =
      document.getElementById("choir-structured-data");

    if (path === "/loud-urban-choir") {
      const script =
        existingSchema || document.createElement("script");

      script.id = "choir-structured-data";
      script.setAttribute("type", "application/ld+json");
      script.textContent = JSON.stringify(choirSchema);

      if (!existingSchema) {
        document.head.appendChild(script);
      }
    } else {
      existingSchema?.remove();
    }

    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", page ? "index, follow" : "noindex, follow");
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", page?.url ?? siteOrigin + path);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (page) {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = page.url;
    } else canonical?.remove();
  }, [pathname]);
  return null;
}
