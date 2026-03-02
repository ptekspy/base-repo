import { siteBrand } from "@stratum-index/utils/site/brand";
import type { LegalDocument } from "@stratum-index/utils/site/legal";

interface LegalDocumentViewProps {
  document: LegalDocument;
}

export const LegalDocumentView = ({ document }: LegalDocumentViewProps) => {
  return (
    <main className="mx-auto w-full max-w-4xl space-y-7 px-4 pb-20 pt-10 sm:px-6">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Legal</p>
        <h1 className="text-4xl font-semibold text-foreground">{document.title}</h1>
        <p className="text-xs uppercase tracking-[0.12em] text-muted">
          Effective date: {siteBrand.legalEffectiveDate}
        </p>
      </header>

      <section className="space-y-3 rounded-lg border border-border bg-surface p-6 shadow-soft">
        {document.intro.map((paragraph) => (
          <p key={paragraph} className="text-sm leading-relaxed text-muted">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="space-y-5">
        {document.sections.map((section) => (
          <article key={section.heading} className="rounded-lg border border-border bg-surface p-6 shadow-soft">
            <h2 className="text-xl font-semibold text-foreground">{section.heading}</h2>

            <div className="mt-3 space-y-2">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            {section.bullets && section.bullets.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="text-sm leading-relaxed text-muted">
                    • {bullet}
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </section>
    </main>
  );
};
