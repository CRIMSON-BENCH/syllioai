import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { features } from "@/lib/features";

export const metadata: Metadata = {
  title: "Features — Everything Inside the Syllio Student & Teacher OS",
  description:
    "Every Syllio feature in one place: AI syllabus scan, Burnout Radar, Club OS, 4-Year Portfolio, and the full teacher toolkit — AI Syllabus Builder, Lesson Planner, Assignment Generator, and LMS export.",
  alternates: { canonical: "https://www.syllioai.com/features" },
};

const groups: { key: "students" | "teachers" | "both"; label: string; blurb: string }[] = [
  {
    key: "students",
    label: "For students",
    blurb: "Scan once, and your whole semester runs itself — deadlines, workload, clubs, and a portfolio that builds as you go.",
  },
  {
    key: "teachers",
    label: "For teachers",
    blurb: "Go from a blank page to a published course in minutes: syllabus, lesson plans, assignments, and one-click LMS export.",
  },
  {
    key: "both",
    label: "The closed loop",
    blurb: "The link between the two sides — a teacher publishes once, every student imports everything in seconds.",
  },
];

export default function FeaturesIndexPage() {
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Syllio features",
    itemListElement: features.map((f, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: f.name,
      url: `https://www.syllioai.com/features/${f.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <Nav />

      <section className="bg-slate-950 text-white py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Features" }]} />
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 text-balance leading-tight">
            Everything inside Syllio.
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
            One app for the whole semester. Students scan a syllabus and get every deadline, a
            workload forecast, and a portfolio that builds itself. Teachers build and publish a
            course in minutes. Here is the full toolkit.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              href="https://app.syllioai.com/auth"
              className="bg-violet-brand text-white px-6 py-3 rounded-full font-semibold hover:bg-violet-dark transition-colors tap-feedback"
            >
              Get started — it&apos;s free
            </Link>
            <Link
              href="/pricing"
              className="border border-slate-700 text-slate-300 px-6 py-3 rounded-full font-semibold hover:border-slate-500 transition-colors tap-feedback"
            >
              See pricing
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        {groups.map((group) => {
          const items = features.filter((f) => f.audience === group.key);
          if (items.length === 0) return null;
          return (
            <section key={group.key}>
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-brand mb-2">
                {group.label}
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight mb-3 text-balance">
                {group.blurb}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">
                {items.map((f) => (
                  <Link
                    key={f.slug}
                    href={`/features/${f.slug}`}
                    className="group border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:border-violet-brand dark:hover:border-violet-brand transition-colors tap-feedback"
                  >
                    <div className="flex items-center justify-between mb-2 gap-3">
                      <h3 className="font-bold">{f.name}</h3>
                      <span className="shrink-0 text-xs font-semibold text-teal-brand">{f.price}</span>
                    </div>
                    <p className="text-sm text-violet-brand mb-2">{f.tagline}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {f.description}
                    </p>
                    <span className="inline-block text-sm text-violet-brand mt-3 group-hover:underline">
                      Explore {f.name} →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <section className="bg-slate-950 text-white py-20 px-4 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-extrabold tracking-tight mb-4">
            One app. Zero spreadsheets.
          </h2>
          <p className="text-slate-400 mb-8">
            Free forever for the basics. Upgrade when you need unlimited scans, LMS sync, and the
            teacher toolkit.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link
              href="https://app.syllioai.com/auth"
              className="bg-violet-brand text-white px-6 py-3 rounded-full font-semibold hover:bg-violet-dark transition-colors tap-feedback"
            >
              Create your free account
            </Link>
            <Link
              href="/pricing"
              className="border border-slate-700 text-slate-300 px-6 py-3 rounded-full font-semibold hover:border-slate-500 transition-colors tap-feedback"
            >
              Compare plans
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
