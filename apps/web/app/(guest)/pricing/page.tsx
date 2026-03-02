import { pricingPageContent, pricingTiers } from "@stratum-index/utils/site/pricing";

export default function PricingPage() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 px-4 pb-20 pt-10 sm:px-6" data-testid="pricing-page">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{pricingPageContent.eyebrow}</p>
        <h1 className="text-4xl font-semibold text-foreground">{pricingPageContent.title}</h1>
        <p className="max-w-3xl text-sm leading-relaxed text-muted">{pricingPageContent.description}</p>
      </header>

      <section className="grid gap-4 lg:grid-cols-3">
        {pricingTiers.map((tier) => (
          <article
            key={tier.id}
            className={`rounded-lg border bg-surface p-6 shadow-soft ${
              tier.highlighted ? "border-primary shadow-strong" : "border-border"
            }`}
          >
            <h2 className="text-xl font-semibold text-foreground">{tier.name}</h2>
            <p className="mt-2 text-sm text-muted">{tier.description}</p>

            <div className="mt-4 flex items-end gap-2">
              <p className="text-3xl font-semibold text-foreground">{tier.monthlyPrice}</p>
              <p className="pb-1 text-sm text-muted">{pricingPageContent.monthlySuffix}</p>
            </div>
            <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted">
              {tier.yearlyPrice}
              {pricingPageContent.yearlySuffix}
            </p>

            <ul className="mt-5 space-y-2">
              {tier.features.map((feature) => (
                <li key={feature} className="text-sm text-muted">
                  • {feature}
                </li>
              ))}
            </ul>

            <a
              href={tier.cta.href}
              className={`mt-6 inline-flex rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                tier.highlighted
                  ? "bg-primary text-primary-foreground hover:bg-primary-600"
                  : "border border-border bg-surface text-foreground hover:bg-surface-2"
              }`}
            >
              {tier.cta.label}
            </a>
          </article>
        ))}
      </section>
    </main>
  );
}
