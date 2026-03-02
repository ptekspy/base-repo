import type { Metadata } from "next";
import localFont from "next/font/local";
import { cookies, headers } from "next/headers";

import { auth } from "@stratum-index/auth";
import { siteBrand } from "@stratum-index/utils/site/brand";
import { GlobalFooter } from "@stratum-index/ui/shared/global-footer";
import { GlobalNav } from "@stratum-index/ui/shared/global-nav";

import "./globals.css";
import Providers from "./providers";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: siteBrand.siteName,
  description: siteBrand.longTagline,
};

const THEME_STORAGE_KEY = "stratum-theme";

const themeInitScript = `
(() => {
  const key = "${THEME_STORAGE_KEY}";
  const root = document.documentElement;
  const stored = window.localStorage.getItem(key);
  const hasStoredTheme = stored === "dark" || stored === "light";
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolvedTheme = hasStoredTheme ? stored : (prefersDark ? "dark" : "light");

  root.classList.toggle("dark", resolvedTheme === "dark");
  root.style.colorScheme = resolvedTheme;
})();
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const savedTheme = cookieStore.get(THEME_STORAGE_KEY)?.value;
  const isDarkFromCookie = savedTheme === "dark";

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const userRole =
    session && "role" in session.user && typeof session.user.role === "string"
      ? session.user.role
      : null;

  return (
    <html lang="en" className={isDarkFromCookie ? "dark" : undefined} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background text-foreground antialiased`}
      >
        <Providers>
          <div className="flex min-h-screen flex-col">
            <GlobalNav
              siteName={siteBrand.siteName}
              authState={{
                isSignedIn: Boolean(session),
                isAdmin: userRole === "admin",
                userName: session?.user.name ?? null,
              }}
            />

            <div className="flex-1">{children}</div>

            <GlobalFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
