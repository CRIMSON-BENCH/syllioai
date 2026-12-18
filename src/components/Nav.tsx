import Link from "next/link";

const LINKS = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/templates", label: "Templates" },
];

export default function Nav() {
  return (
    <nav className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50 safe-top">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        <Link href="/" className="font-bold text-lg text-violet-brand tap-feedback">
          Syllio
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-violet-brand transition-colors">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="https://app.syllioai.com/auth"
            className="hidden sm:inline text-sm text-slate-600 dark:text-slate-400 hover:text-violet-brand"
          >
            Sign in
          </Link>
          <Link
            href="https://app.syllioai.com/auth"
            className="text-sm bg-violet-brand text-white px-4 py-2 rounded-full hover:bg-violet-dark transition-colors tap-feedback"
          >
            Get started
          </Link>

          {/* Mobile menu — no-JS disclosure */}
          <details className="md:hidden relative">
            <summary
              className="list-none cursor-pointer p-2 -mr-2 text-slate-600 dark:text-slate-300 tap-feedback"
              aria-label="Open menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </summary>
            <div className="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl p-2 flex flex-col">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="px-3 py-2.5 rounded-lg text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="https://app.syllioai.com/auth"
                className="px-3 py-2.5 rounded-lg text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Sign in
              </Link>
            </div>
          </details>
        </div>
      </div>
    </nav>
  );
}
