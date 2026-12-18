import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const url = `${site.url}${path === "/" ? "/" : path.replace(/\/$/, "") + "/"}`;
  return {
    title: path === "/" ? { absolute: `${profile.name} | ${title}` } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      type: "website",
      images: [
        {
          url: site.url + profile.photo,
          alt: profile.name,
          width: 1244,
          height: 1600,
        },
      ],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [site.url + profile.photo],
    },
  };
}
