import { copyrightText, siteBrand } from "@stratum-index/utils/site/brand";
import { footerSections } from "@stratum-index/utils/site/footer";

export const GlobalFooter = () => {
  return (
    <footer className="border-t border-border/80 bg-surface/70 px-4 py-10 sm:px-6">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        <section className="space-y-3">
          <p className="text-sm font-semibold tracking-wide text-foreground">{siteBrand.siteName}</p>
          <p className="text-sm leading-relaxed text-muted">{siteBrand.longTagline}</p>
          <p className="text-xs uppercase tracking-[0.12em] text-muted">
            Effective {siteBrand.legalEffectiveDate}
          </p>
        </section>

        {footerSections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="text-sm font-semibold text-foreground">{section.title}</h2>
            <ul className="space-y-2">
              {section.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mx-auto mt-8 w-full max-w-7xl border-t border-border/70 pt-6">
        <p className="text-xs text-muted">{copyrightText}</p>
      </div>
    </footer>
  );
};
