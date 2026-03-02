import { featuresPageContent, marketingFeatures } from "@stratum-index/utils/site/features";

export default function FeaturesPage() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 px-4 pb-20 pt-10 sm:px-6" data-testid="features-page">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{featuresPageContent.eyebrow}</p>
        <h1 className="text-4xl font-semibold text-foreground">{featuresPageContent.title}</h1>
        <p className="max-w-3xl text-sm leading-relaxed text-muted">{featuresPageContent.description}</p>
      </header>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {marketingFeatures.map((feature) => (
          <article key={feature.id} className="rounded-lg border border-border bg-surface p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{feature.iconName}</p>
            <h2 className="mt-2 text-lg font-semibold text-foreground">{feature.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
