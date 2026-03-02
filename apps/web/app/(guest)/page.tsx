import { marketingFeatures } from "@stratum-index/utils/site/features";
import {
  homeFeaturePreview,
  homeHighlights,
  homeHero,
  homePrimaryCta,
  homeSocialProof,
} from "@stratum-index/utils/site/home";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-14 px-4 pb-20 pt-10 sm:px-6">
      <section className="rounded-lg border border-border bg-linear-to-br from-surface to-info-50 p-8 shadow-strong dark:from-surface dark:to-info-100/20 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{homeHero.eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
          {homeHero.title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">{homeHero.description}</p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={homeHero.primaryCta.href}
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-600"
          >
            {homeHero.primaryCta.label}
          </a>
          <a
            href={homeHero.secondaryCta.href}
            className="rounded-md border border-border bg-surface px-4 py-2 text-sm font-semibold text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
          >
            {homeHero.secondaryCta.label}
          </a>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{homeSocialProof.title}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {homeSocialProof.logos.map((logo) => (
            <p
              key={logo}
              className="rounded-md border border-border bg-surface px-3 py-4 text-center text-sm font-semibold text-foreground"
            >
              {logo}
            </p>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {homeHighlights.map((highlight) => (
          <article key={highlight.title} className="rounded-lg border border-border bg-surface p-5 shadow-soft">
            <h2 className="text-lg font-semibold text-foreground">{highlight.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{highlight.description}</p>
          </article>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-foreground">{homeFeaturePreview.title}</h2>
        <p className="max-w-3xl text-sm leading-relaxed text-muted">{homeFeaturePreview.description}</p>
        <div className="grid gap-4 md:grid-cols-2">
          {marketingFeatures.slice(0, 4).map((feature) => (
            <article key={feature.id} className="rounded-lg border border-border bg-surface p-5 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{feature.iconName}</p>
              <h3 className="mt-2 text-xl font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-border bg-linear-to-br from-surface to-secondary-50 p-8 shadow-strong dark:from-surface dark:to-secondary-100/20 sm:p-10">
        <h2 className="max-w-3xl text-3xl font-semibold text-foreground">{homePrimaryCta.title}</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{homePrimaryCta.description}</p>
        <a
          href={homePrimaryCta.action.href}
          className="mt-6 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-600"
        >
          {homePrimaryCta.action.label}
        </a>
      </section>
    </main>
  );
}
