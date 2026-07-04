import Link from "next/link";
import { cities } from "@/data/cities";
import { services } from "@/data/services";
import { displayBrandName } from "@/lib/brand";
import { siteConfig, whatsappUrl } from "@/lib/site";

type SocialLink = {
  name: "Facebook" | "TikTok" | "Instagram";
  href?: string;
  className: string;
};

export function Footer() {
  const featuredCities = cities.slice(0, 8);
  const featuredServices = services.slice(0, 8);
  const socialLinks: SocialLink[] = [
    {
      name: "Facebook",
      className: "border-[#1877f2]/55 bg-[#1877f2]/12 text-[#1877f2] hover:border-[#1877f2] hover:bg-[#1877f2]/18 hover:text-[#4da3ff]"
    },
    {
      name: "TikTok",
      href: "https://vt.tiktok.com/ZSxjku58S/",
      className: "border-[#25f4ee]/45 bg-[#010101] text-white hover:border-[#fe2c55] hover:text-[#25f4ee]"
    },
    {
      name: "Instagram",
      className:
        "border-[#f77737]/45 bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_8%,#fd5949_42%,#d6249f_66%,#285AEB_100%)] text-white hover:border-[#fdf497]"
    }
  ];

  return (
    <footer className="site-dark-section text-white">
      <div className="site-container py-12">
        <div className="grid gap-8 border-b border-white/10 pb-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div className="max-w-xl">
            <div className="footer-brand-lockup">
              <p className="footer-brand-title">{displayBrandName}</p>
              <p className="footer-brand-subtitle">melayani dengan sepenuh hati</p>
            </div>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/65">{siteConfig.tagline}</p>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/58">{siteConfig.address}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-[1fr_auto] lg:justify-end">
            <div className="rounded-sm border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Informasi Pemesanan</p>
              <div className="mt-3 grid gap-2 text-sm">
                {siteConfig.marketingContacts.map((contact) => (
                  <div key={contact.whatsapp} className="inline-flex w-fit items-center gap-2 text-white/72">
                    <span className="font-semibold text-white">{contact.label}</span>
                    <span>{contact.phoneDisplay}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:justify-end">
              {socialLinks.map((item) => {
                const classes = `inline-flex h-9 w-9 items-center justify-center border shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_22px_rgba(0,0,0,0.22)] transition ${item.className}`;

                if (!item.href) {
                  return (
                    <span
                      key={item.name}
                      className={`${classes} cursor-default opacity-80`}
                      aria-label={`${item.name} Anugerah Urip Tehnik 88`}
                    >
                      <SocialIcon name={item.name} />
                    </span>
                  );
                }

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={classes}
                    aria-label={`${item.name} Anugerah Urip Tehnik 88`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <SocialIcon name={item.name} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid gap-8 pt-8 md:grid-cols-[0.78fr_1.42fr] xl:grid-cols-[0.7fr_1.45fr_0.85fr]">
          <div className="border-l border-gold/25 pl-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Navigasi</p>
            <div className="mt-4 grid gap-2.5 text-sm text-white/62">
              <Link href="/" className="hover:text-gold">
                Home
              </Link>
              <Link href="/tentang-kami" className="hover:text-gold">
                Tentang Kami
              </Link>
              <Link href="/layanan" className="hover:text-gold">
                Layanan
              </Link>
              <Link href="/galeri-proyek" className="hover:text-gold">
                Produk Kami
              </Link>
              <Link href="/artikel" className="hover:text-gold">
                Artikel
              </Link>
              <Link href="/kontak" className="hover:text-gold">
                Kontak
              </Link>
            </div>
          </div>

          <div className="border-l border-gold/25 pl-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Layanan</p>
            <div className="mt-4 grid gap-x-8 gap-y-2.5 text-sm leading-6 text-white/62 sm:grid-cols-2">
              {featuredServices.map((service) => (
                <Link key={service.slug} href={`/layanan/${service.slug}`} className="hover:text-gold">
                  {service.title}
                </Link>
              ))}
            </div>
            <Link href="/layanan" className="mt-4 inline-flex text-xs font-bold uppercase tracking-[0.16em] text-gold transition hover:text-white">
              Lihat Semua Layanan
            </Link>
          </div>

          <div className="border-l border-gold/25 pl-4 md:col-span-2 xl:col-span-1">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Area</p>
            <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2 text-sm text-white/62 sm:grid-cols-4 xl:grid-cols-2">
              {featuredCities.map((city) => (
                <Link key={city.slug} href={`/area-layanan/${city.slug}`} className="transition hover:text-gold">
                  {city.name}
                </Link>
              ))}
            </div>
            <Link href="/area-layanan" className="mt-4 inline-flex text-xs font-bold uppercase tracking-[0.16em] text-gold transition hover:text-white">
              Lihat Semua Area
            </Link>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm font-medium leading-7 text-white/64">Butuh arahan spesifikasi karoseri? Konsultasikan kebutuhan kendaraan, kota operasional, dan target penggunaan.</p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <a href={whatsappUrl("Halo PT Anugerah Urip Tehnik 88, saya ingin konsultasi karoseri kendaraan komersial.")} className="btn-cta justify-center px-4 py-3 text-xs">
              Konsultasi WhatsApp
            </a>
            <Link href="/kontak" className="inline-flex justify-center border border-white/15 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white/70 transition hover:border-gold hover:text-gold">
              Kontak
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/60">
        &copy; 2026 {displayBrandName}. All rights reserved.
      </div>
    </footer>
  );
}

function SocialIcon({ name }: { name: string }) {
  if (name === "Facebook") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M14.2 8.2h2.1V4.7a26 26 0 0 0-3.1-.2c-3.1 0-5.2 1.9-5.2 5.3v3H4.5v3.9H8V24h4.3v-7.3h3.4l.5-3.9h-3.9v-2.4c0-1.1.3-2.2 1.9-2.2Z" />
      </svg>
    );
  }

  if (name === "TikTok") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <path d="M15.9 3.8c.4 2.4 1.8 3.9 4.1 4.1v3.2a7.6 7.6 0 0 1-4-1.1v5.7c0 4-2.5 6.3-6.3 6.3A5.9 5.9 0 0 1 3.2 16.2c0-3.7 2.9-6.2 6.9-5.9v3.5c-1.7-.3-2.9.5-2.9 2.1 0 1.4 1 2.3 2.4 2.3 1.6 0 2.4-.9 2.4-2.8V3.8h3.9Z" fill="#25F4EE" />
        <path d="M17 3c.4 2.4 1.8 3.9 4.1 4.1v3.6a7.6 7.6 0 0 1-4-1.1v6.1c0 4-2.5 6.3-6.3 6.3A5.9 5.9 0 0 1 4.3 16.2c0-3.7 2.9-6.2 6.9-5.9v3.8c-1.7-.3-2.9.5-2.9 2.1 0 1.4 1 2.3 2.4 2.3 1.6 0 2.4-.9 2.4-2.8V3H17Z" fill="#FE2C55" opacity=".86" />
        <path d="M16.4 3c.4 2.4 1.8 3.9 4.1 4.1v3.4a7.6 7.6 0 0 1-4-1.1v6.1c0 4-2.5 6.3-6.3 6.3a5.9 5.9 0 0 1-6.1-5.8c0-3.7 2.9-6.2 6.9-5.9v3.7c-1.7-.3-2.9.5-2.9 2.1 0 1.4 1 2.3 2.4 2.3 1.6 0 2.4-.9 2.4-2.8V3h3.5Z" fill="white" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.7" />
      <path d="M17.5 7.5h.01" strokeLinecap="round" />
    </svg>
  );
}
