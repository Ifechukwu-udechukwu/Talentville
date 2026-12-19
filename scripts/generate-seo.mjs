import { choirSchema } from "../src/data/choirSchema.ts";
import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { pageMetadata as pages } from "../src/data/seo.ts";

const template = await readFile("dist/index.html", "utf8");

const escape = value =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

function renderMetadata(page) {
  let output = template;

  if (!/<title>[^<]*<\/title>/.test(output)) {
    throw new Error("Missing title tag");
  }

  output = output.replace(
    /<title>[^<]*<\/title>/,
    `<title>${escape(page.title)}</title>`
  );

  const metadata = {
    description: page.description,
    "og:title": page.title,
    "og:description": page.description,
    "og:url": page.url,
    "twitter:title": page.title,
    "twitter:description": page.description
  };

  for (const [key, value] of Object.entries(metadata)) {
    const attribute = key.startsWith("og:") ? "property" : "name";

    const pattern = new RegExp(
      `<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*/?>`
    );

    if (!pattern.test(output)) {
      throw new Error(`Missing metadata tag: ${key}`);
    }

    output = output.replace(
      pattern,
      `<meta ${attribute}="${key}" content="${escape(value)}" />`
    );
  }

  const canonicalPattern = /<link rel="canonical" href="[^"]*"\s*\/?>/;

  if (!canonicalPattern.test(output)) {
    throw new Error("Missing canonical tag");
  }

  return output.replace(
    canonicalPattern,
    `<link rel="canonical" href="${escape(page.url)}" />`
  );
}

for (const [path, page] of Object.entries(pages)) {
  if (path === "/") continue;

  const folder = resolve("dist", "." + path);

  await mkdir(folder, { recursive: true });

  await writeFile(
    resolve(folder, "index.html"),
    path === "/loud-urban-choir"
      ? renderMetadata(page).replace(
          "</head>",
          `<script id="choir-structured-data" type="application/ld+json">${JSON.stringify(choirSchema)}</script>\n</head>`
        )
      : renderMetadata(page),
    "utf8"
  );

  console.log(`SEO generated: ${path}`);
}

const assets = await readdir("dist/assets");

const candidates = assets
  .map(name => ({
    name,
    match: /^hero1-(\d+)-.+\.webp$/.exec(name)
  }))
  .filter(item => item.match)
  .sort((a, b) => Number(a.match[1]) - Number(b.match[1]));

if (candidates.length !== 4) {
  throw new Error("Expected four responsive homepage hero images");
}

const srcset = candidates
  .map(item => `/assets/${item.name} ${item.match[1]}w`)
  .join(", ");

const preload =
  `<link rel="preload" as="image" imagesrcset="${srcset}" imagesizes="100vw" fetchpriority="high">`;

const homepage = renderMetadata(pages["/"]);

await writeFile(
  "dist/index.html",
  homepage.replace("</head>", `${preload}\n</head>`),
  "utf8"
);

console.log(`Successfully synchronized all ${Object.keys(pages).length} pages.`);
console.log("Homepage responsive hero preload preserved.");


// CHOIR_HERO_PRELOAD
{
  const fs = await import("node:fs/promises");

  const assets = await fs.readdir("dist/assets");

  const matches = assets.filter(
    name => /^loudslide1-(?!mobile-)[\w-]+\.webp$/.test(name)
  );

  if (matches.length !== 1) {
    throw new Error("Expected exactly one built choir hero image");
  }

  const mobileMatches = assets.filter(
    name => /^loudslide1-mobile-[\w-]+\.webp$/.test(name)
  );

  if (mobileMatches.length !== 1) {
    throw new Error("Missing mobile choir hero");
  }

  const htmlPath = "dist/loud-urban-choir/index.html";

  let html = await fs.readFile(htmlPath, "utf8");

  html = html.replace(
    /<link\b[^>]*>/gi,
    tag => /\brel=["']preload["']/i.test(tag)
      && /\bas=["']image["']/i.test(tag)
      ? ""
      : tag
  );

  html = html.replace(
    "</head>",
    `<link rel="preload" as="image" imagesrcset="/assets/${mobileMatches[0]} 960w, /assets/${matches[0]} 1600w" imagesizes="(max-width: 767px) 480px, 100vw" fetchpriority="high" />\n</head>`
  );

  await fs.writeFile(htmlPath, html, "utf8");

  console.log("Choir-specific hero preload generated.");
}
