import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col items-start gap-5 px-4 pb-20 pt-16 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">404</p>
      <h1 className="text-4xl font-semibold text-foreground">Page not found</h1>
      <p className="max-w-xl text-sm leading-relaxed text-muted">
        The page you requested does not exist or may have moved. Use one of the links below to continue.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/"
          className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-600"
        >
          Go home
        </Link>
        <Link
          href="/contact"
          className="rounded-md border border-border bg-surface px-4 py-2 text-sm font-semibold text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
        >
          Contact support
        </Link>
      </div>
    </main>
  );
}
