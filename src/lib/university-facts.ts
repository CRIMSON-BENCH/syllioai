// Unified, non-fabricated fact layer for per-school pages.
// Merges two real sources:
//   1. university-ipeds.json — official IPEDS directory (control, enrollment size band,
//      Carnegie classification, HBCU flag) matched precision-first to our schools.
//   2. university-profiles.ts — hand-verified stable facts (academic term system, founded
//      year, nickname, university system) for well-known US + international schools.
// IPEDS wins for control/size (authoritative); profiles supply term/founded/nickname.
// Any field we don't have is simply absent — never guessed.

import ipedsData from "./university-ipeds.json";
import programsData from "./university-programs.json";
import {
  getUniversityProfile,
  sizeLabel,
  controlLabel,
  termSystemNote,
  type TermSystem,
  type Control,
} from "./university-profiles";

interface IpedsRecord {
  unitid?: number;
  matched?: string;
  control?: "public" | "private";
  size?: string; // enrollment band, e.g. "20,000+ students"
  carnegie?: string;
  hbcu?: boolean;
}

const ipeds = ipedsData as Record<string, IpedsRecord>;
const programs = programsData as Record<string, string[]>;

export interface UniversityFacts {
  control?: Control;
  /** human enrollment phrase, e.g. "20,000+ students" */
  students?: string;
  carnegie?: string;
  hbcu?: boolean;
  /** most-awarded fields of study (College Scorecard), most common first */
  programs?: string[];
  termSystem?: TermSystem;
  founded?: number;
  nickname?: string;
  system?: string;
  /** true when we have at least one substantive, school-specific fact */
  rich: boolean;
}

export function getUniversityFacts(slug: string): UniversityFacts {
  const p = getUniversityProfile(slug);
  const d = ipeds[slug];

  const control = d?.control ?? p?.control;
  const students = d?.size ?? (p?.size ? sizeLabel(p.size) : undefined);

  const facts: UniversityFacts = {
    control,
    students,
    carnegie: d?.carnegie,
    hbcu: d?.hbcu,
    programs: programs[slug],
    termSystem: p?.termSystem,
    founded: p?.founded,
    nickname: p?.nickname,
    system: p?.system,
    rich: false,
  };
  facts.rich = Boolean(
    facts.control || facts.students || facts.carnegie || facts.termSystem ||
      facts.founded || facts.nickname || facts.hbcu ||
      (facts.programs && facts.programs.length),
  );
  return facts;
}

/** A single, fact-grounded summary sentence (only real facts, gracefully omits blanks). */
export function factSummary(name: string, f: UniversityFacts): string {
  const typeWords = [
    f.control ? controlLabel(f.control) : "",
    f.carnegie ? carnegieShort(f.carnegie) : "",
  ]
    .filter(Boolean)
    .join(" ");

  const clauses: string[] = [];
  if (typeWords) {
    clauses.push(`is a ${typeWords}${f.students ? ` with ${f.students}` : ""}`);
  } else if (f.students) {
    clauses.push(`has ${f.students}`);
  }
  if (f.nickname) clauses.push(`is home of the ${f.nickname}`);
  if (f.system) clauses.push(`belongs to the ${f.system} system`);
  if (f.founded) clauses.push(`was founded in ${f.founded}`);
  if (!clauses.length) return "";

  // Join as a readable sentence: "X is a ..., is home of ..., and was founded in ...".
  const joined =
    clauses.length === 1
      ? clauses[0]
      : clauses.slice(0, -1).join(", ") + ", and " + clauses[clauses.length - 1];
  return `${name} ${joined}.`;
}

/** Shorten the Carnegie label for inline prose. */
function carnegieShort(c: string): string {
  if (c.startsWith("R1")) return "research university";
  if (c.startsWith("R2")) return "research university";
  if (c.startsWith("doctoral")) return "doctoral/professional university";
  if (c.startsWith("master")) return "master's university";
  if (c.startsWith("baccalaureate")) return "undergraduate-focused college";
  return "university";
}

export { termSystemNote };

/** Real, term-system-specific study-load guidance (true for the calendar type, not invented). */
export function studyLoadTips(term: TermSystem): string[] {
  switch (term) {
    case "quarter":
      return [
        "Quarters move fast — first midterms often land around week 4, so Syllio starts nudging you in week 2.",
        "Three sets of finals a year: Syllio keeps all three quarters on one timeline so nothing sneaks up.",
        "A dropped or added class mid-quarter reshuffles everything — re-scan the new syllabus and the calendar rebuilds itself.",
      ];
    case "trimester":
      return [
        "Trimesters pack a term into roughly ten weeks — Syllio front-loads reminders so papers don't collide with exams.",
        "Each term is short enough that one missed deadline hurts; Burnout Radar flags the heavy weeks early.",
      ];
    case "semester":
    default:
      return [
        "On a semester, midterms tend to cluster in weeks 6–8 and again before finals — Syllio's Burnout Radar flags both.",
        "Long papers and projects are easy to defer; Syllio counts back from the due date and reminds you to start.",
        "Scan every syllabus in the first week and your whole semester is on one calendar before add/drop closes.",
      ];
  }
}

/** A genuinely typical first-year load (a true general statement, not a claim about this school's catalog). */
export const TYPICAL_FIRST_YEAR: string[] = [
  "First-year writing / composition",
  "A math course (calculus or statistics)",
  "A lab science (biology, chemistry, or physics)",
  "An intro social science (psychology, economics, or sociology)",
  "A foreign language or humanities elective",
];
