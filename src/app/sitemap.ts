import type { MetadataRoute } from "next";
import { KONTAK } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: KONTAK.situs, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${KONTAK.situs}/undangan/index.html`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${KONTAK.situs}/parang-menoreh`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];
}
