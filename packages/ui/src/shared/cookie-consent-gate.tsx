"use client";

import { useEffect, useState } from "react";

import { Button } from "./button";

export interface CookieConsentGateCopy {
  readonly title: string;
  readonly description: string;
  readonly actionLabel: string;
  readonly policyLabel: string;
  readonly policyHref: string;
}

interface CookieConsentGateProps {
  initialAccepted: boolean;
  copy: CookieConsentGateCopy;
  cookieName?: string;
  cookieValue?: string;
  cookieMaxAgeSeconds?: number;
}

const DEFAULT_COOKIE_NAME = "stratum-cookie-consent";
const DEFAULT_COOKIE_VALUE = "accepted";
const DEFAULT_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

const hasConsentCookie = (cookieName: string, cookieValue: string): boolean => {
  const cookies = document.cookie.split(";").map((entry) => entry.trim());
  return cookies.some((entry) => entry === `${cookieName}=${cookieValue}`);
};

export const CookieConsentGate = ({
  initialAccepted,
  copy,
  cookieName = DEFAULT_COOKIE_NAME,
  cookieValue = DEFAULT_COOKIE_VALUE,
  cookieMaxAgeSeconds = DEFAULT_COOKIE_MAX_AGE_SECONDS,
}: CookieConsentGateProps) => {
  const [accepted, setAccepted] = useState(() => {
    if (initialAccepted || typeof document === "undefined") {
      return initialAccepted;
    }

    return hasConsentCookie(cookieName, cookieValue);
  });

  useEffect(() => {
    const body = document.body;
    const root = document.documentElement;
    const previousBodyOverflow = body.style.overflow;
    const previousRootOverflow = root.style.overflow;

    if (!accepted) {
      body.style.overflow = "hidden";
      root.style.overflow = "hidden";
    }

    return () => {
      body.style.overflow = previousBodyOverflow;
      root.style.overflow = previousRootOverflow;
    };
  }, [accepted]);

  if (accepted) {
    return null;
  }

  const acceptCookies = () => {
    const secureFlag = window.location.protocol === "https:" ? "; secure" : "";
    document.cookie = `${cookieName}=${cookieValue}; path=/; max-age=${cookieMaxAgeSeconds}; samesite=lax${secureFlag}`;
    setAccepted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[120] bg-background/85 backdrop-blur-sm"
      data-testid="cookie-consent-gate"
    >
      <div className="mx-auto flex min-h-screen w-full max-w-2xl items-center px-4 sm:px-6">
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-consent-title"
          className="w-full rounded-xl border border-border bg-surface p-6 shadow-strong sm:p-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Privacy</p>
          <h2 id="cookie-consent-title" className="mt-2 text-2xl font-semibold text-foreground">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{copy.description}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              type="button"
              size="md"
              data-testid="cookie-consent-accept"
              onClick={acceptCookies}
            >
              {copy.actionLabel}
            </Button>
            <a
              href={copy.policyHref}
              className="text-sm font-medium text-info-600 transition-colors hover:text-info-500"
            >
              {copy.policyLabel}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
