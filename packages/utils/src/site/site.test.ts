import { describe, expect, it } from "vitest";

import { siteBrand } from "./brand";
import { footerSections } from "./footer";
import { featuresPageContent, marketingFeatures } from "./features";
import { homeFeaturePreview, homeHighlights, homeHero } from "./home";
import {
  cookieConsentBannerContent,
  cookiePolicy,
  privacyPolicy,
  termsAndConditions,
} from "./legal";
import {
  adminMenuLinks,
  publicNavLinks,
  signedOutNavLinks,
  userMenuLinks,
} from "./navigation";
import { pricingPageContent, pricingTiers } from "./pricing";
import { dashboardSidebarLinks, internalSidebarLinks } from "./sidebar";

const getDuplicateValues = (values: readonly string[]): string[] => {
  const seen = new Set<string>();
  const duplicates = new Set<string>();

  values.forEach((value) => {
    if (seen.has(value)) {
      duplicates.add(value);
      return;
    }

    seen.add(value);
  });

  return [...duplicates];
};

describe("site content contracts", () => {
  it("defines core brand fields", () => {
    expect(siteBrand.productName.length).toBeGreaterThan(0);
    expect(siteBrand.companyName.length).toBeGreaterThan(0);
    expect(siteBrand.supportEmail).toContain("@");
    expect(siteBrand.legalEffectiveDate.length).toBeGreaterThan(0);
  });

  it("keeps nav hrefs unique per group", () => {
    const navGroups = [publicNavLinks, signedOutNavLinks, userMenuLinks, adminMenuLinks];

    navGroups.forEach((group) => {
      const duplicates = getDuplicateValues(group.map((item) => item.href));
      expect(duplicates).toEqual([]);
      expect(group.length).toBeGreaterThan(0);
    });
  });

  it("has footer sections with links", () => {
    expect(footerSections.length).toBeGreaterThan(0);

    footerSections.forEach((section) => {
      expect(section.title.length).toBeGreaterThan(0);
      expect(section.links.length).toBeGreaterThan(0);
    });
  });

  it("has non-empty homepage hero and highlights", () => {
    expect(homeHero.title.length).toBeGreaterThan(0);
    expect(homeHero.primaryCta.href).toBeTruthy();
    expect(homeHighlights.length).toBeGreaterThan(0);
    expect(homeFeaturePreview.title.length).toBeGreaterThan(0);
  });

  it("has features with unique IDs", () => {
    expect(featuresPageContent.title.length).toBeGreaterThan(0);
    expect(marketingFeatures.length).toBeGreaterThanOrEqual(6);

    const duplicates = getDuplicateValues(marketingFeatures.map((feature) => feature.id));
    expect(duplicates).toEqual([]);
  });

  it("has pricing tiers with unique IDs and feature lists", () => {
    expect(pricingPageContent.title.length).toBeGreaterThan(0);
    expect(pricingTiers.length).toBeGreaterThanOrEqual(2);

    const duplicates = getDuplicateValues(pricingTiers.map((tier) => tier.id));
    expect(duplicates).toEqual([]);

    pricingTiers.forEach((tier) => {
      expect(tier.features.length).toBeGreaterThan(0);
      expect(tier.monthlyPrice.length).toBeGreaterThan(0);
      expect(tier.yearlyPrice.length).toBeGreaterThan(0);
    });
  });

  it("has long-form legal sections", () => {
    const legalDocs = [privacyPolicy, termsAndConditions, cookiePolicy];

    legalDocs.forEach((doc) => {
      expect(doc.title.length).toBeGreaterThan(0);
      expect(doc.intro.length).toBeGreaterThan(0);
      expect(doc.sections.length).toBeGreaterThanOrEqual(4);

      doc.sections.forEach((section) => {
        expect(section.heading.length).toBeGreaterThan(0);
        expect(section.paragraphs.length).toBeGreaterThan(0);
      });
    });
  });

  it("defines cookie consent banner copy", () => {
    expect(cookieConsentBannerContent.title.length).toBeGreaterThan(0);
    expect(cookieConsentBannerContent.description.length).toBeGreaterThan(0);
    expect(cookieConsentBannerContent.actionLabel.length).toBeGreaterThan(0);
    expect(cookieConsentBannerContent.policyLabel.length).toBeGreaterThan(0);
    expect(cookieConsentBannerContent.policyHref).toBe("/cookie-policy");
  });

  it("defines dashboard and internal sidebar links", () => {
    expect(dashboardSidebarLinks.length).toBeGreaterThan(0);
    expect(internalSidebarLinks.length).toBeGreaterThan(0);

    const dashboardDuplicates = getDuplicateValues(
      dashboardSidebarLinks.map((link) => link.href),
    );
    const internalDuplicates = getDuplicateValues(
      internalSidebarLinks.map((link) => link.href),
    );

    expect(dashboardDuplicates).toEqual([]);
    expect(internalDuplicates).toEqual([]);
  });
});
