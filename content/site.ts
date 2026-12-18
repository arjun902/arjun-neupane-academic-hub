import type { SiteConfig } from "./types";
export const site: SiteConfig = {
  name: "Arjun Neupane",
  description:
    "Arjun Neupane, lecturer and electronics and communication engineer in Kathmandu. Explore his courses, research in quantum information and engineering projects.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://arjun902.github.io/arjun-neupane-academic-hub"
  ).replace(/\/$/, ""),
  navigation: [
    ["Home", "/"],
    ["Profile", "/profile"],
    ["Teaching", "/teaching"],
    ["Research", "/research"],
    ["Resources", "/resources"],
    ["Contact", "/contact"],
  ],
};
export const asset = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
