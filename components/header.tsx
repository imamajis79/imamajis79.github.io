import Link from "next/link";
import Image from "next/image";
import { whatsappUrl } from "@/lib/site";

const nav = [
  ["Home", "/"],
  ["Tentang Kami", "/tentang-kami"],
  ["Layanan", "/layanan"],
  ["Produk Kami", "/galeri-proyek"],
  ["Artikel", "/artikel"],
  ["Kontak", "/kontak"]
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-gold/15 bg-industrial-black/96 text-white shadow-[0_12px_34px_rgba(0,0,0,0.32)] backdrop-blur">
      <div className="site-container flex items-center justify-between gap-3 py-1.5 sm:gap-4 sm:py-2 lg:py-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-0.5 sm:gap-1 lg:flex-none">
          <span className="brand-logo-mark" aria-hidden="true">
            <Image
              src="/images/logo-aut88-clean.png"
              alt=""
              width={366}
              height={384}
              priority
              sizes="80px"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="brand-header-lockup" aria-label="ANUGERAH URIP TEHNIK 88 melayani dengan sepenuh hati">
            <span className="brand-header-name">ANUGERAH URIP TEHNIK 88</span>
            <span className="brand-header-tagline">melayani dengan sepenuh hati</span>
          </span>
        </div>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-5">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="header-nav-link">
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={whatsappUrl("Halo PT Anugerah Urip Tehnik 88, saya ingin konsultasi pembuatan karoseri.")}
            className="header-whatsapp-button hidden sm:inline-flex"
          >
            WhatsApp
          </a>
          <details className="group lg:hidden">
            <summary className="inline-flex h-9 w-9 cursor-pointer list-none items-center justify-center border border-white/15 text-white transition hover:border-gold hover:text-gold sm:h-10 sm:w-10 [&::-webkit-details-marker]:hidden">
              <span className="sr-only">Menu</span>
              <span className="grid gap-1.5">
                <span className="block h-0.5 w-5 bg-current transition group-open:translate-y-2 group-open:rotate-45" />
                <span className="block h-0.5 w-5 bg-current transition group-open:opacity-0" />
                <span className="block h-0.5 w-5 bg-current transition group-open:-translate-y-2 group-open:-rotate-45" />
              </span>
            </summary>
            <nav className="absolute left-0 right-0 top-full border-t border-white/10 bg-industrial-black px-4 py-4 shadow-premium">
              <div className="site-container grid gap-1">
                {nav.map(([label, href]) => (
                  <Link key={href} href={href} className="border-b border-white/10 py-3 font-heading text-sm font-bold uppercase tracking-[0.055em] text-white/78 transition hover:text-gold">
                    {label}
                  </Link>
                ))}
                <a href={whatsappUrl("Halo PT Anugerah Urip Tehnik 88, saya ingin konsultasi pembuatan karoseri.")} className="btn-cta mt-3 w-full">
                  WhatsApp
                </a>
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
