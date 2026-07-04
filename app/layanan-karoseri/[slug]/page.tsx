import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { services } from "@/data/content";
import { pageMetadata, serviceSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: `${service.excerpt} Konsultasikan kebutuhan ${service.title.toLowerCase()} via WhatsApp.`,
    path: `/layanan-karoseri/${service.slug}`
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd data={serviceSchema(service.title, service.description)} />
      <PageHero eyebrow="Detail Layanan" title={service.title} description={service.description} />
      <section className="site-dark-section py-16 text-white">
        <div className="site-container grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-white">Keunggulan</h2>
            <div className="mt-5 grid gap-3">
              {service.benefits.map((benefit) => (
                <p key={benefit} className="light-steel-panel border-l-2 border-gold px-4 py-3 text-sm font-semibold text-graphite">
                  {benefit}
                </p>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Spesifikasi umum</h2>
            <div className="mt-5 grid gap-3">
              {service.specs.map((spec) => (
                <p key={spec} className="light-steel-panel px-4 py-3 text-sm text-graphite">
                  {spec}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CtaBand title={`Konsultasikan kebutuhan ${service.title.toLowerCase()} Anda.`} />
    </>
  );
}
