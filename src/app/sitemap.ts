import { MetadataRoute } from "next";
import { getAllUniversitySlugs } from "@/lib/universities";
import { getAllSubjectSlugs } from "@/lib/subjects";
import { getAllStateSlugs } from "@/lib/states";
import { getAllDistrictSlugs } from "@/lib/districts";
import { getAllCountySlugs } from "@/lib/counties";
import { getAllSchoolSlugs } from "@/lib/k12schools";
import { getAllPostSlugs } from "@/lib/blog";
import { getAllTermSlugs } from "@/lib/glossary";
import { getAllCompetitorSlugs } from "@/lib/competitors";
import { lmsIntegrations } from "@/lib/lms";
import { useCases } from "@/lib/use-cases";
import { features } from "@/lib/features";
import { getAllCountrySlugs } from "@/lib/countries";
import { getAllCitySlugs } from "@/lib/cities";
import { getAllInternationalSchoolSlugs } from "@/lib/international-schools";

const BASE = "https://www.syllioai.com";

// This sitemap lists ONLY indexable pages (SEO-CONTENT-PLAYBOOK §5, §8).
// Deliberately excluded because they are noindex: every ×subject doorway
// cross-product (universities/districts/counties/cities/countries),
// lesson-plans grade×subject, and un-profiled universities.

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Static hubs + singular marketing pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/pricing`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/features`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/templates`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/glossary`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/universities`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/countries`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/cities`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${BASE}/lesson-plans`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/tutors`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];

  // Universities — all indexed; each page carries real IPEDS facts + Syllio guidance.
  const universityPages: MetadataRoute.Sitemap = getAllUniversitySlugs().map(({ slug }) => ({
    url: `${BASE}/universities/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Subjects / syllabus templates (one real subject each)
  const subjectPages: MetadataRoute.Sitemap = getAllSubjectSlugs().map(({ slug }) => ({
    url: `${BASE}/templates/${slug}`,
    lastModified: now, changeFrequency: "monthly" as const, priority: 0.7,
  }));

  // States (singular place pages)
  const statePages: MetadataRoute.Sitemap = getAllStateSlugs().map(({ state }) => ({
    url: `${BASE}/states/${state}`,
    lastModified: now, changeFrequency: "monthly" as const, priority: 0.6,
  }));

  // Districts (index/singular only — ×subject children are noindex)
  const districtPages: MetadataRoute.Sitemap = getAllDistrictSlugs().map(({ slug }) => ({
    url: `${BASE}/districts/${slug}`,
    lastModified: now, changeFrequency: "monthly" as const, priority: 0.6,
  }));

  // Counties (index/singular only)
  const countyPages: MetadataRoute.Sitemap = getAllCountySlugs().map(({ slug }) => ({
    url: `${BASE}/counties/${slug}`,
    lastModified: now, changeFrequency: "monthly" as const, priority: 0.6,
  }));

  // US K-12 schools (singular)
  const schoolPages: MetadataRoute.Sitemap = getAllSchoolSlugs().map(({ slug }) => ({
    url: `${BASE}/schools/${slug}`,
    lastModified: now, changeFrequency: "monthly" as const, priority: 0.6,
  }));

  // International schools (singular)
  const intlSchoolPages: MetadataRoute.Sitemap = getAllInternationalSchoolSlugs().map(({ slug }) => ({
    url: `${BASE}/intl-schools/${slug}`,
    lastModified: now, changeFrequency: "monthly" as const, priority: 0.6,
  }));

  // Countries (index/singular only)
  const countryPages: MetadataRoute.Sitemap = getAllCountrySlugs().map(({ country }) => ({
    url: `${BASE}/countries/${country}`,
    lastModified: now, changeFrequency: "monthly" as const, priority: 0.7,
  }));

  // Cities (index/singular only)
  const cityPages: MetadataRoute.Sitemap = getAllCitySlugs().map(({ city }) => ({
    url: `${BASE}/cities/${city}`,
    lastModified: now, changeFrequency: "monthly" as const, priority: 0.7,
  }));

  // Blog posts (real points of view)
  const blogPages: MetadataRoute.Sitemap = getAllPostSlugs().map(({ slug }) => ({
    url: `${BASE}/blog/${slug}`,
    lastModified: now, changeFrequency: "monthly" as const, priority: 0.7,
  }));

  // Glossary terms (real definitions)
  const glossaryPages: MetadataRoute.Sitemap = getAllTermSlugs().map(({ term }) => ({
    url: `${BASE}/glossary/${term}`,
    lastModified: now, changeFrequency: "yearly" as const, priority: 0.5,
  }));

  // Competitor comparisons
  const comparePages: MetadataRoute.Sitemap = getAllCompetitorSlugs().map(({ competitor }) => ({
    url: `${BASE}/compare/${competitor}`,
    lastModified: now, changeFrequency: "monthly" as const, priority: 0.8,
  }));

  // LMS integrations
  const lmsPages: MetadataRoute.Sitemap = lmsIntegrations.map((l) => ({
    url: `${BASE}/integrations/${l.slug}`,
    lastModified: now, changeFrequency: "monthly" as const, priority: 0.7,
  }));

  // Use cases
  const useCasePages: MetadataRoute.Sitemap = useCases.map((u) => ({
    url: `${BASE}/for/${u.slug}`,
    lastModified: now, changeFrequency: "monthly" as const, priority: 0.7,
  }));

  // Features
  const featurePages: MetadataRoute.Sitemap = features.map((f) => ({
    url: `${BASE}/features/${f.slug}`,
    lastModified: now, changeFrequency: "monthly" as const, priority: 0.8,
  }));

  return [
    ...staticPages,
    ...universityPages,
    ...subjectPages,
    ...statePages,
    ...districtPages,
    ...countyPages,
    ...schoolPages,
    ...intlSchoolPages,
    ...countryPages,
    ...cityPages,
    ...blogPages,
    ...glossaryPages,
    ...comparePages,
    ...lmsPages,
    ...useCasePages,
    ...featurePages,
  ];
}
