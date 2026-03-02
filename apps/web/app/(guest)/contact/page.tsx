import { contactContent } from "@stratum-index/utils/site/contact";
import { siteBrand } from "@stratum-index/utils/site/brand";

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-4xl space-y-6 px-4 pb-20 pt-10 sm:px-6" data-testid="contact-page">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Support</p>
        <h1 className="text-4xl font-semibold text-foreground">{contactContent.title}</h1>
        <p className="text-base text-muted">{contactContent.subtitle}</p>
      </header>

      <section className="rounded-lg border border-border bg-surface p-6 shadow-soft">
        <p className="text-sm leading-relaxed text-muted">{contactContent.description}</p>

        <div className="mt-5 rounded-md border border-border bg-surface-2 px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{contactContent.supportLabel}</p>
          <a
            href={`mailto:${siteBrand.supportEmail}`}
            className="mt-1 inline-block text-base font-semibold text-info-600 transition-colors hover:text-info-500"
          >
            {siteBrand.supportEmail}
          </a>
        </div>
      </section>
    </main>
  );
}
