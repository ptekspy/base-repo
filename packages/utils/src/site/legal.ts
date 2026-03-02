export interface LegalSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
}

export interface LegalDocument {
  readonly title: string;
  readonly intro: readonly string[];
  readonly sections: readonly LegalSection[];
}

export interface CookieConsentBannerContent {
  readonly title: string;
  readonly description: string;
  readonly actionLabel: string;
  readonly policyLabel: string;
  readonly policyHref: string;
}

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  intro: [
    "This policy explains how Placeholder SaaS collects, uses, and protects information provided when using this service.",
    "This document is generic starter copy and must be reviewed for legal compliance before production use.",
  ],
  sections: [
    {
      heading: "Information We Collect",
      paragraphs: [
        "We collect account details such as name, email address, login metadata, and operational data generated while using the application.",
        "Technical telemetry may include browser metadata, request metadata, and error diagnostics used to improve reliability.",
      ],
      bullets: [
        "Profile information and account credentials",
        "Session and authentication events",
        "Usage analytics and device-level metadata",
        "Customer support communication records",
      ],
    },
    {
      heading: "How We Use Information",
      paragraphs: [
        "Information is used to deliver core product functionality, secure accounts, support users, and maintain service quality.",
        "We may use aggregate usage insights to improve product design and prioritize roadmap decisions.",
      ],
      bullets: [
        "Operate and secure the platform",
        "Respond to user requests and support tickets",
        "Detect abuse, fraud, and policy violations",
        "Provide transactional notices about the account",
      ],
    },
    {
      heading: "Data Retention",
      paragraphs: [
        "Data is retained only as long as necessary for legitimate business and legal purposes.",
        "Retention windows can vary by data category, regulatory requirement, and account status.",
      ],
      bullets: [
        "Active account records are retained while service is in use",
        "Certain records may be kept for audit and compliance obligations",
        "Deleted accounts may remain in backups for limited recovery windows",
      ],
    },
    {
      heading: "Your Rights",
      paragraphs: [
        "Depending on jurisdiction, users may request access, correction, deletion, or export of personal data.",
        "Requests can be submitted through the published support channel.",
      ],
      bullets: [
        "Access and review your personal information",
        "Request correction of inaccurate data",
        "Request deletion where legally permitted",
        "Object to specific processing activities",
      ],
    },
  ],
};

export const termsAndConditions: LegalDocument = {
  title: "Terms and Conditions",
  intro: [
    "These terms govern the use of Placeholder SaaS and define responsibilities between the provider and user.",
    "This generic document should be customized and reviewed by qualified counsel before production release.",
  ],
  sections: [
    {
      heading: "Acceptance of Terms",
      paragraphs: [
        "By creating an account or using the service, you agree to comply with these terms and applicable laws.",
        "If you do not agree, you should not use the platform.",
      ],
    },
    {
      heading: "Account Responsibilities",
      paragraphs: [
        "Users are responsible for maintaining credential confidentiality and for all activity performed under their account.",
        "You must provide accurate information and keep account details up to date.",
      ],
      bullets: [
        "Protect passwords and recovery methods",
        "Report suspected unauthorized access promptly",
        "Use the service only for lawful activities",
      ],
    },
    {
      heading: "Acceptable Use",
      paragraphs: [
        "You may not misuse the service, interfere with system integrity, or attempt unauthorized access to other accounts.",
        "Automated abuse, reverse engineering, and malicious activity are prohibited.",
      ],
      bullets: [
        "No unlawful, harmful, or deceptive use",
        "No circumvention of security controls",
        "No disruptive or abusive automated traffic",
      ],
    },
    {
      heading: "Service Availability and Changes",
      paragraphs: [
        "We may update, suspend, or discontinue features to improve security, reliability, or product direction.",
        "Reasonable efforts are made to provide notice for material changes where practical.",
      ],
    },
    {
      heading: "Limitation of Liability",
      paragraphs: [
        "To the fullest extent permitted by law, the service is provided without warranties and liability is limited for indirect or consequential damages.",
        "Certain jurisdictions may not allow these limitations; local law may apply.",
      ],
    },
  ],
};

export const cookiePolicy: LegalDocument = {
  title: "Cookie Policy",
  intro: [
    "This policy explains how cookies and similar technologies are used across Placeholder SaaS.",
    "Cookie categories and controls should be tailored to your production implementation.",
  ],
  sections: [
    {
      heading: "What Cookies Are",
      paragraphs: [
        "Cookies are small text files placed on a device to remember preferences, maintain sessions, and analyze usage patterns.",
        "Some cookies are essential to platform functionality while others support analytics and performance insights.",
      ],
    },
    {
      heading: "Cookie Categories",
      paragraphs: [
        "We may use essential, functional, and analytics cookies depending on configuration.",
      ],
      bullets: [
        "Essential cookies for authentication and security",
        "Functional cookies for preferences and session continuity",
        "Analytics cookies for service improvement",
      ],
    },
    {
      heading: "Managing Cookies",
      paragraphs: [
        "Most browsers allow users to block or delete cookies, though doing so may impact service behavior.",
        "Where required, consent mechanisms can be provided for non-essential cookie categories.",
      ],
      bullets: [
        "Adjust browser settings for cookie controls",
        "Clear existing cookies from device storage",
        "Use consent options where available",
      ],
    },
    {
      heading: "Policy Updates",
      paragraphs: [
        "This policy may change as product capabilities and legal requirements evolve.",
        "Material updates should be communicated through product notices or policy date revisions.",
      ],
    },
  ],
};

export const cookieConsentBannerContent: CookieConsentBannerContent = {
  title: "Cookie Consent Required",
  description:
    "We use essential cookies to run authentication, maintain secure sessions, and keep the product functional. Please accept cookies to continue.",
  actionLabel: "Accept cookies",
  policyLabel: "Review cookie policy",
  policyHref: "/cookie-policy",
};
