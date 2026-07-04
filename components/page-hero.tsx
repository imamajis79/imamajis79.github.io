export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="site-dark-surface py-14 text-white sm:py-16 lg:py-20">
      <div className="site-container">
        <div className="max-w-5xl">
          <p className="eyebrow-gold">{eyebrow}</p>
          <h1 className="hero-title-clean mt-4 text-[2.15rem] sm:text-5xl lg:text-[3.35rem]">{title}</h1>
          <p className="hero-copy-clean mt-6">{description}</p>
        </div>
      </div>
    </section>
  );
}
