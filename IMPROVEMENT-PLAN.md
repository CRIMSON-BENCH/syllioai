# SyllioAI marketing site — best-in-class improvement plan

**Repo:** `CRIMSON-BENCH/syllioai` (this folder) — the public marketing/SEO site at **syllioai.com**.
**Stack:** Next.js 16.3.1 App Router, React 19, Tailwind v4. No auth, no AI, no DB in this repo — all CTAs point to the product app at `app.syllioai.com`.
**Branch:** `claude/angry-hugle-d78ed0` off `main`. Autonomous: plan → build → verify → deploy to production.
**Scope note:** This is the SEO site only. The product app (`CRIMSON-BENCH/syllio-ai`, Lovable/Vite→Next migration) is a separate repo and is handled elsewhere — see "Flags to the mother."

---

## 1. Where the site is today

The site already ships a large programmatic surface (~30k routes): ~400 universities, ~108 subjects, K-12 schools, districts, counties, cities, countries, states, blog, glossary, competitor comparisons, LMS integrations, features, use-cases, lesson-plans. The chrome (Nav, Footer, MonetizationStrip, Breadcrumb), brand palette (violet/teal), JSON-LD, and per-page metadata are in good shape. Real pricing and the monetization strip link cleanly to `/pricing` and `/tutors`.

**The problem, measured against `SEO-CONTENT-PLAYBOOK.md` §5 (the anti-thin gate):**

1. **Doorway cross-products (critical).** Every `×subject` page — `universities/[slug]/[subject]`, `districts/[slug]/[subject]`, `counties/[slug]/[subject]`, `cities/[city]/[subject]`, `countries/[country]/[subject]`, plus `lesson-plans/[grade]/[subject]` — differs from its siblings only by a swapped noun. No unique data point. Tens of thousands of these are statically generated **and** listed in the sitemap **and** fully indexable. This is exactly the mass-thin/doorway pattern Google's helpful-content and spam systems demote whole domains for. It is the #1 risk on the site.

2. **University pages are templated, not differentiated.** `/universities/[slug]` is substantive in layout but the only per-school variation is name/city/state. Under §5 each needs ≥1 unique, specific, true data point. It currently has none.

3. **No anti-thin infrastructure.** No `noindex` anywhere; `robots.ts` allows everything; the sitemap lists every generated URL regardless of quality; no `llms.txt` (§7).

4. **Mobile UX gaps.** Nav links are hidden on mobile with no menu; no native-feel polish (tap highlight, safe-area insets, sticky CTA, active-state feedback, view transitions).

---

## 2. Flagship (primary) — fat, real-data per-school pages, all indexed

Per the owner's decision: **do not de-index school pages. Make them fat with real public data and keep them all indexed** — that is the whole point of per-school SEO (a student Googles their own school and finds Syllio). The flagship is a genuinely rich, non-fabricated page for every school, built from two real sources + the Syllio value prop + useful student content.

### A. Real data layer (two sources, nothing invented)
1. **U.S. Department of Education IPEDS directory** (`src/lib/university-ipeds.json`), pulled from the keyless Urban Institute Education Data API and matched precision-first to our schools (alias map for quirky names + strict same-state name match; omit on any ambiguity; reject for-profit mismatches). Real fields: **public/private control, enrollment size band, Carnegie classification (R1/R2/master's/baccalaureate), HBCU flag**. Coverage: **214 of 235 US schools (91%)**.
2. **U.S. College Scorecard program mix** (`src/lib/university-programs.json`), pulled from the College Scorecard API matched by exact UNITID (Scorecard `id` == IPEDS unitid, so no fuzzy risk): the **most-awarded fields of study** per school (top 4 by share of degrees). Covers all 214 matched schools.
3. **Hand-verified stable facts** (`src/lib/university-profiles.ts`): **academic term system** (semester/quarter/trimester), **founded year**, **nickname**, **university system** — for well-known US + international schools. Unknown fields omitted.

`src/lib/university-facts.ts` merges all three (IPEDS wins for control/size; Scorecard supplies programs; profiles supply term/founded/nickname) into one `getUniversityFacts(slug)`.

### B. What each page shows (real + useful + non-fabricated)
- An **"at a glance"** block: a fact sentence + a facts grid (founded, type, enrollment, calendar, teams) + Carnegie/HBCU badges, with an IPEDS source line.
- The **term-system value hook** — e.g. "UCLA runs on the quarter system — three sets of finals, tighter deadline clusters; Syllio's Burnout Radar is tuned for the compressed pace."
- **"Most popular fields of study at {school}"** — the real top-4 majors by degree share (College Scorecard), with a source line.
- **"What students keep on one timeline"**: a typical first-year load (a true general statement, not a claim about the school's catalog) + **term-aware study-load tips** that are genuinely true for that calendar type.
- **Fact FAQs** with real answers ("Is {school} public or private?", "What calendar does {school} use?") → real queries, FAQ JSON-LD.
- Everything is keyed to the school's name/city/state + its real peer set, so no page is a noun-swap of a sibling.

### C. Indexing
**Every university page is indexed and in the sitemap.** Pages with facts render the rich block; pages without (unmatched US + most internationals) still carry name/city/state context + the student-content sections and stay indexed. Coverage grows as IPEDS matching + profiles expand.

---

## 3. Secondary — deepen the student-OS story + technical SEO

- **Feature depth.** Surface the product capabilities the app now ships (course-aware study tools, adaptive study sets, AI tutor, scholarship tools) truthfully in the feature catalog and home "what's inside," without claiming anything the app doesn't do.
- **`llms.txt`** at the root listing the key hubs (§7), served via an app route.
- **`robots.ts`** keeps `allow: /` + sitemap; the quality gate lives in per-page `robots: { index }` + the sitemap, not in a blanket disallow.
- **Organization / WebSite JSON-LD**, `theme-color`, viewport, canonical coverage.
- Keep ALL real testimonials/metrics and the monetization strip intact (guardrails).

## 4. Platform — native mobile feel (dependency-free)

No new packages (adding the private `@crimson-bench/core` here would break the Vercel install, which needs a `read:packages` token — an ops item, not a code change). Instead, direct, build-safe polish: a real mobile nav menu, `-webkit-tap-highlight-color` off, safe-area insets on sticky elements, `overscroll-behavior`, smooth scroll, `:active` scale feedback on buttons (haptic feel), a sticky mobile "Start free" CTA on school pages, and View-Transition-ready navigation.

## 5. Verify → deploy

`npx tsc --noEmit` green → `next build` green → deploy the branch to a **Vercel preview** → smoke-test (home 200, a profiled university page renders with its real facts, a noindex doorway page returns its `noindex` meta, `app.syllioai.com/auth` link resolves, no 500s) → **only if all pass**, merge to `main` and confirm syllioai.com live. Any failure → stop, do not merge, report to the mother.

---

## Flags to the mother

1. **Data source — no API key provisioned.** Control/size/Carnegie/HBCU come from the **keyless Urban Institute Education Data API** (IPEDS mirror). Program mix comes from the **College Scorecard API** via the public `DEMO_KEY`, matched by exact UNITID and batched by id-list to fit the ~10 req/hour cap (3 requests covered all 214 schools). So no api.data.gov key was needed. A free key would only be required to refresh programs at larger scale, or to add Scorecard-only fields like admission rate or earnings outcomes.
2. **Coverage.** 214 of 235 US schools (91%) carry real IPEDS facts; the ~21 unmatched US schools and most of the 340 international schools fall back to hand-verified profiles (famous ones) + the student-content sections — all still indexed. Coverage grows by expanding the alias map / profiles.
3. **Cross-product de-index — APPLIED per owner direction.** School pages stay fully indexed. The pure non-school permutation sets — `universities/districts/counties/cities/countries × subject` + `lesson-plans/[grade]/[subject]` (noun-swap templates that can't be made unique) — are now `noindex`, rendered on-demand (build-disk relief), and out of the size-capped sitemap. Reversible in one edit if ever wanted back.
4. **`app.syllioai.com` Supabase→Clerk migration (separate repo).** `CRIMSON-BENCH/syllio-ai` has the Clerk migration built as open, unmerged PRs (#1–#11 per the build-audit note); production `app.syllioai.com` still runs Supabase auth until those merge. Not this folder.
