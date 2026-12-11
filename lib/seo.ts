import type { Metadata } from "next";
import { siteConfig } from "./site-config";

export const channel = "https://www.youtube.com/@UdruzenjeStazeKrajine";
export const organizationId = siteConfig.url + "/#udruzenje";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const images = [path === "/" ? "/vodici/janjske-otoke.webp" : "/hero.jpeg"];
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, images, locale: "bs_BA", siteName: siteConfig.shortName },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
