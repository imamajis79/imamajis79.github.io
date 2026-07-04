import Image from "next/image";
import { whatsappUrl } from "@/lib/site";

export function FloatingWhatsApp() {
  const message = "Halo PT Anugerah Urip Tehnik 88, saya ingin konsultasi pembuatan karoseri.";

  return (
    <a
      href={whatsappUrl(message)}
      className="fixed bottom-4 right-4 z-50 inline-flex h-[50px] w-[108px] items-center justify-center transition hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#25D366]/35 sm:bottom-5 sm:right-5 sm:h-[58px] sm:w-[128px]"
      aria-label="Chat WhatsApp PT Anugerah Urip Tehnik 88"
    >
      <Image
        src="/images/whatsapp-aut88-current.png"
        alt="Chat WhatsApp Anugerah Urip Tehnik 88"
        width={300}
        height={151}
        className="h-auto w-full object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
      />
    </a>
  );
}
