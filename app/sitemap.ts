import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { cities } from "@/data/cities";
import { services as legacyServices } from "@/data/content";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/tentang-kami", "/layanan", "/layanan-karoseri", "/area-layanan", "/galeri-proyek", "/artikel", "/kontak"];
  const serviceRoutes = services.map((service) => `/layanan/${service.slug}`);
  const legacyServiceRoutes = legacyServices.map((service) => `/layanan-karoseri/${service.slug}`);
  const cityRoutes = cities.map((city) => `/area-layanan/${city.slug}`);
  const articleRoutes = articles.map((article) => `/artikel/${article.slug}`);

  return [...staticRoutes, ...serviceRoutes, ...legacyServiceRoutes, ...cityRoutes, ...articleRoutes].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route.includes("/artikel/") ? "monthly" : "weekly",
    priority: route === "" ? 1 : route.includes("/layanan") ? 0.9 : 0.7
  }));
}
