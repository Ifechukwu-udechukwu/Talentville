import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { resolve } from "node:path";
const pages = {
  "/": {
    "title": "Creator & Talent Agency | The Talentville Africa",
    "description": "Talentville Africa connects brands and creators through influencer campaigns, talent representation, media production and creative experiences.",
    "url": "https://www.talentvilleafrica.com/"
  },
  "/about": {
    "title": "About Us | The Talentville Africa",
    "description": "Discover Talentville Africa, a strategy, talent and storytelling company building cultural relevance and lasting audience connections.",
    "url": "https://www.talentvilleafrica.com/about"
  },
  "/services": {
    "title": "Our Services | The Talentville Africa",
    "description": "Explore influencer campaigns, media and film, productions, creative experiences and talent networks at Talentville Africa.",
    "url": "https://www.talentvilleafrica.com/services"
  },
  "/our-work": {
    "title": "Campaigns & Case Studies | The Talentville Africa",
    "description": "Explore Talentville Africa’s creator campaigns, brand storytelling, live productions and cultural experiences.",
    "url": "https://www.talentvilleafrica.com/our-work"
  },
  "/our-team": {
    "title": "Our Team | The Talentville Africa",
    "description": "Meet the strategists, producers, managers and creatives behind Talentville Africa.",
    "url": "https://www.talentvilleafrica.com/our-team"
  },
  "/loud-urban-choir": {
    "title": "Loud Urban Choir | The Talentville Africa",
    "description": "Discover Loud Urban Choir, a contemporary vocal collective available for live concerts, events and creative collaborations.",
    "url": "https://www.talentvilleafrica.com/loud-urban-choir"
  },
  "/contact": {
    "title": "Contact & Bookings | The Talentville Africa",
    "description": "Contact Talentville Africa for brand campaigns, creator partnerships, talent bookings and creative production enquiries.",
    "url": "https://www.talentvilleafrica.com/contact"
  },
  "/services/influencer-campaigns": {
    "title": "Influencer Campaigns & Brand Storytelling | The Talentville Africa",
    "description": "Explore creator-led campaigns, influencer management, content production and brand storytelling.",
    "url": "https://www.talentvilleafrica.com/services/influencer-campaigns"
  },
  "/services/media-film": {
    "title": "Media & Film | The Talentville Africa",
    "description": "Explore editorial content, branded media, documentary and narrative production from Talentville Africa.",
    "url": "https://www.talentvilleafrica.com/services/media-film"
  },
  "/services/productions-experiences": {
    "title": "Productions & Creative Experiences | The Talentville Africa",
    "description": "Explore live productions, brand activations, cultural events and immersive creative experiences.",
    "url": "https://www.talentvilleafrica.com/services/productions-experiences"
  },
  "/services/talent-networks": {
    "title": "Talent & Creator Networks | The Talentville Africa",
    "description": "Discover talent representation, creator development and brand partnerships at Talentville Africa.",
    "url": "https://www.talentvilleafrica.com/services/talent-networks"
  }
};
const template = await readFile("dist/index.html", "utf8");
const escape = value => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
for (const [path, page] of Object.entries(pages)) {
  if (path === "/") continue;
  let output = template.replace(/<title>[^<]*<\/title>/, `<title>${escape(page.title)}</title>`);
  for (const [key, value] of Object.entries({description: page.description, "og:title": page.title, "og:description": page.description, "og:url": page.url, "twitter:title": page.title, "twitter:description": page.description})) {
    const attribute = key.startsWith("og:") ? "property" : "name";
    const pattern = new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*/?>`);
    if (!pattern.test(output)) throw new Error(`Missing meta tag ${key}`);
    output = output.replace(pattern, `<meta ${attribute}="${key}" content="${escape(value)}" />`);
  }
  output = output.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${page.url}" />`);
  const folder = resolve("dist", "." + path);
  await mkdir(folder, { recursive: true });
  await writeFile(resolve(folder, "index.html"), output);
}
console.log(`Generated ${Object.keys(pages).length - 1} route-specific HTML metadata files.`);

// Preload the exact responsive image candidates emitted by Vite, homepage only.
const assets = await readdir("dist/assets");
const candidates = assets.map(name => ({name, match: /^hero1-(\d+)-.+\.webp$/.exec(name)})).filter(item => item.match).sort((a,b) => Number(a.match[1])-Number(b.match[1]));
if (candidates.length !== 4) throw new Error("Expected four hero1 responsive assets");
const srcset = candidates.map(item => `/assets/${item.name} ${item.match[1]}w`).join(", ");
const preload = `<link rel="preload" as="image" imagesrcset="${srcset}" imagesizes="100vw" fetchpriority="high">`;
await writeFile("dist/index.html", template.replace("</head>", `${preload}\n</head>`));
console.log("Homepage responsive hero preload generated.");
