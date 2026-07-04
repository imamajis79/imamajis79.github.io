import { LeadForm } from "@/components/lead-form";

export function CtaBand({ title = "Konsultasikan kebutuhan karoseri armada Anda." }: { title?: string }) {
  return (
    <section className="gradient-industrial py-12 text-white sm:py-14 lg:py-16">
      <div className="site-container grid gap-7 lg:grid-cols-[1fr_380px] lg:items-start">
        <div className="flex flex-col justify-center lg:-translate-y-3">
          <p className="eyebrow-gold">Lead WhatsApp</p>
          <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-2xl leading-7 text-white/65">
            Ceritakan jenis kendaraan, fungsi, kota, dan target penggunaan. Tim kami akan mengarahkan opsi karoseri yang paling sesuai.
          </p>
        </div>
        <LeadForm compact />
      </div>
    </section>
  );
}
