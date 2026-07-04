import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site";

const defaultOgImage = {
  url: "/images/hero-karoseri.png",
  width: 1200,
  height: 800,
  alt: "PT Anugerah Urip Tehnik 88 jasa karoseri kendaraan komersial"
};

export function pageMetadata({
  title,
  description,
  path
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: siteConfig.name,
      locale: "id_ID",
      type: "website",
      images: [defaultOgImage]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultOgImage.url]
    },
    robots: {
      index: true,
      follow: true
    }
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    logo: absoluteUrl("/images/hero-karoseri.png"),
    image: absoluteUrl("/images/hero-karoseri.png"),
    telephone: `+${siteConfig.whatsapp}`,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressCountry: "ID",
      addressLocality: siteConfig.address
    },
    areaServed: {
      "@type": "Country",
      name: "Indonesia"
    },
    priceRange: "$$",
    description: siteConfig.tagline,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${siteConfig.whatsapp}`,
      contactType: "customer service",
      availableLanguage: ["id-ID"]
    }
  };
}

export function serviceSchema(name: string, description: string, path = "/layanan") {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    description,
    url: absoluteUrl(path),
    provider: {
      "@id": `${siteConfig.url}/#localbusiness`
    },
    areaServed: {
      "@type": "Country",
      name: "Indonesia"
    },
    serviceType: "Jasa karoseri kendaraan komersial"
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.url)
    }))
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    inLanguage: "id-ID",
    publisher: {
      "@id": `${siteConfig.url}/#localbusiness`
    }
  };
}
