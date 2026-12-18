// Verified, stable per-university facts — the anti-thin data layer (SEO-CONTENT-PLAYBOOK §5/§6).
//
// RULES FOR THIS FILE:
// 1. Every value here is a real, stable, publicly-documented fact. Nothing is invented.
// 2. If a fact is not known with confidence, the field is omitted — never guessed.
// 3. Only universities that carry a profile here are indexable (see isUniversityIndexable).
//    Universities without a profile stay live but noindex until a verified profile is added
//    (the §5 graduation backlog). This is the index gate that keeps the domain off doorway spam.
//
// `termSystem` is the primary differentiator used in page copy: it is the single fact that most
// changes how a student's deadlines cluster, and therefore how Syllio's scan + Burnout Radar help.
// It is only set where the semester/quarter/trimester framing is accurate and well-known.

export type TermSystem = "semester" | "quarter" | "trimester";
export type Control = "public" | "private";
export type Size = "large" | "mid" | "small";

export interface UniversityProfile {
  /** matches University.slug in universities.ts */
  slug: string;
  control?: Control;
  /** year the institution was founded/chartered */
  founded?: number;
  /** rough size class — descriptive, not a year-to-year enrollment figure */
  size?: Size;
  /** athletic nickname / mascot where one is well-established (mostly US) */
  nickname?: string;
  /** academic calendar — only set where accurate and well-known */
  termSystem?: TermSystem;
  /** university system the campus belongs to, where relevant */
  system?: string;
}

const P = (
  slug: string,
  control: Control | undefined,
  founded: number | undefined,
  size: Size | undefined,
  nickname?: string,
  termSystem?: TermSystem,
  system?: string,
): UniversityProfile => ({ slug, control, founded, size, nickname, termSystem, system });

const list: UniversityProfile[] = [
  // ── US flagships & well-known privates (semester unless noted) ───────────────
  P("university-of-alabama", "public", 1831, "large", "Crimson Tide", "semester"),
  P("auburn-university", "public", 1856, "large", "Tigers", "semester"),
  P("university-of-arizona", "public", 1885, "large", "Wildcats", "semester"),
  P("arizona-state-university", "public", 1885, "large", "Sun Devils", "semester"),
  P("university-of-arkansas", "public", 1871, "large", "Razorbacks", "semester"),

  // California — the UC quarter system is the standout differentiator
  P("ucla", "public", 1919, "large", "Bruins", "quarter", "University of California"),
  P("uc-berkeley", "public", 1868, "large", "Golden Bears", "semester", "University of California"),
  P("university-of-southern-california", "private", 1880, "large", "Trojans", "semester"),
  P("stanford-university", "private", 1885, "large", "Cardinal", "quarter"),
  P("uc-san-diego", "public", 1960, "large", "Tritons", "quarter", "University of California"),
  P("uc-davis", "public", 1905, "large", "Aggies", "quarter", "University of California"),
  P("uc-santa-barbara", "public", 1909, "large", "Gauchos", "quarter", "University of California"),
  P("uc-irvine", "public", 1965, "large", "Anteaters", "quarter", "University of California"),
  P("san-diego-state-university", "public", 1897, "large", "Aztecs", "semester"),
  P("cal-poly-san-luis-obispo", "public", 1901, "large", "Mustangs", "quarter"),
  P("san-jose-state-university", "public", 1857, "large", "Spartans", "semester"),

  // Colorado
  P("university-of-colorado-boulder", "public", 1876, "large", "Buffaloes", "semester"),
  P("colorado-state-university", "public", 1870, "large", "Rams", "semester"),
  P("university-of-denver", "private", 1864, "mid", "Pioneers", "quarter"),

  // Connecticut
  P("yale-university", "private", 1701, "mid", "Bulldogs", "semester"),
  P("university-of-connecticut", "public", 1881, "large", "Huskies", "semester"),

  // Delaware
  P("university-of-delaware", "public", 1743, "large", "Blue Hens", "semester"),

  // Florida
  P("university-of-florida", "public", 1853, "large", "Gators", "semester"),
  P("florida-state-university", "public", 1851, "large", "Seminoles", "semester"),
  P("university-of-central-florida", "public", 1963, "large", "Knights", "semester"),
  P("university-of-miami", "private", 1925, "large", "Hurricanes", "semester"),
  P("university-of-south-florida", "public", 1956, "large", "Bulls", "semester"),

  // Georgia
  P("university-of-georgia", "public", 1785, "large", "Bulldogs", "semester"),
  P("georgia-institute-of-technology", "public", 1885, "large", "Yellow Jackets", "semester"),
  P("georgia-state-university", "public", 1913, "large", "Panthers", "semester"),
  P("morehouse-college", "private", 1867, "small", "Maroon Tigers", "semester"),
  P("spelman-college", "private", 1881, "small", "Jaguars", "semester"),

  // Hawaii / Idaho
  P("university-of-hawaii-at-manoa", "public", 1907, "large", "Rainbow Warriors", "semester"),
  P("boise-state-university", "public", 1932, "large", "Broncos", "semester"),

  // Illinois — Northwestern & UChicago are quarter
  P("northwestern-university", "private", 1851, "large", "Wildcats", "quarter"),
  P("university-of-chicago", "private", 1890, "mid", "Maroons", "quarter"),
  P("university-of-illinois-urbana-champaign", "public", 1867, "large", "Fighting Illini", "semester"),
  P("depaul-university", "private", 1898, "large", "Blue Demons", "quarter"),
  P("loyola-university-chicago", "private", 1870, "large", "Ramblers", "semester"),

  // Indiana
  P("purdue-university", "public", 1869, "large", "Boilermakers", "semester"),
  P("indiana-university-bloomington", "public", 1820, "large", "Hoosiers", "semester"),
  P("university-of-notre-dame", "private", 1842, "mid", "Fighting Irish", "semester"),

  // Iowa
  P("university-of-iowa", "public", 1847, "large", "Hawkeyes", "semester"),
  P("iowa-state-university", "public", 1858, "large", "Cyclones", "semester"),

  // Kansas
  P("university-of-kansas", "public", 1865, "large", "Jayhawks", "semester"),
  P("kansas-state-university", "public", 1863, "large", "Wildcats", "semester"),

  // Kentucky
  P("university-of-kentucky", "public", 1865, "large", "Wildcats", "semester"),
  P("university-of-louisville", "public", 1798, "large", "Cardinals", "semester"),

  // Louisiana
  P("louisiana-state-university", "public", 1860, "large", "Tigers", "semester"),
  P("tulane-university", "private", 1834, "mid", "Green Wave", "semester"),

  // Maryland
  P("university-of-maryland", "public", 1856, "large", "Terrapins", "semester"),
  P("johns-hopkins-university", "private", 1876, "mid", "Blue Jays", "semester"),

  // Massachusetts
  P("massachusetts-institute-of-technology", "private", 1861, "mid", "Engineers", "semester"),
  P("harvard-university", "private", 1636, "mid", "Crimson", "semester"),
  P("boston-university", "private", 1839, "large", "Terriers", "semester"),
  P("northeastern-university", "private", 1898, "large", "Huskies", "semester"),
  P("tufts-university", "private", 1852, "mid", "Jumbos", "semester"),
  P("university-of-massachusetts-amherst", "public", 1863, "large", "Minutemen", "semester"),
  P("wellesley-college", "private", 1870, "small", "Blue", "semester"),
  P("boston-college", "private", 1863, "large", "Eagles", "semester"),

  // Michigan
  P("university-of-michigan", "public", 1817, "large", "Wolverines", "semester"),
  P("michigan-state-university", "public", 1855, "large", "Spartans", "semester"),
  P("wayne-state-university", "public", 1868, "large", "Warriors", "semester"),

  // Minnesota — Carleton is on trimesters
  P("university-of-minnesota", "public", 1851, "large", "Golden Gophers", "semester"),
  P("carleton-college", "private", 1866, "small", "Knights", "trimester"),
  P("macalester-college", "private", 1874, "small", "Scots", "semester"),

  // Missouri
  P("washington-university-in-st-louis", "private", 1853, "mid", "Bears", "semester"),
  P("university-of-missouri", "public", 1839, "large", "Tigers", "semester"),
  P("saint-louis-university", "private", 1818, "mid", "Billikens", "semester"),

  // Nebraska / Nevada
  P("university-of-nebraska-lincoln", "public", 1869, "large", "Cornhuskers", "semester"),
  P("university-of-nevada-las-vegas", "public", 1957, "large", "Rebels", "semester"),
  P("university-of-nevada-reno", "public", 1874, "large", "Wolf Pack", "semester"),

  // New Hampshire — Dartmouth quarter (D-Plan)
  P("dartmouth-college", "private", 1769, "mid", "Big Green", "quarter"),
  P("university-of-new-hampshire", "public", 1866, "large", "Wildcats", "semester"),

  // New Jersey
  P("princeton-university", "private", 1746, "mid", "Tigers", "semester"),
  P("rutgers-university", "public", 1766, "large", "Scarlet Knights", "semester"),
  P("new-jersey-institute-of-technology", "public", 1881, "mid", "Highlanders", "semester"),

  // New Mexico
  P("university-of-new-mexico", "public", 1889, "large", "Lobos", "semester"),

  // New York
  P("columbia-university", "private", 1754, "large", "Lions", "semester"),
  P("cornell-university", "private", 1865, "large", "Big Red", "semester"),
  P("new-york-university", "private", 1831, "large", "Violets", "semester"),
  P("fordham-university", "private", 1841, "mid", "Rams", "semester"),
  P("syracuse-university", "private", 1870, "large", "Orange", "semester"),
  P("suny-buffalo", "public", 1846, "large", "Bulls", "semester", "State University of New York"),
  P("stony-brook-university", "public", 1957, "large", "Seawolves", "semester", "State University of New York"),
  P("rensselaer-polytechnic-institute", "private", 1824, "mid", "Engineers", "semester"),
  P("binghamton-university", "public", 1946, "large", "Bearcats", "semester", "State University of New York"),

  // North Carolina
  P("university-of-north-carolina-at-chapel-hill", "public", 1789, "large", "Tar Heels", "semester"),
  P("north-carolina-state-university", "public", 1887, "large", "Wolfpack", "semester"),
  P("duke-university", "private", 1838, "mid", "Blue Devils", "semester"),
  P("wake-forest-university", "private", 1834, "mid", "Demon Deacons", "semester"),
  P("davidson-college", "private", 1837, "small", "Wildcats", "semester"),
  P("elon-university", "private", 1889, "mid", "Phoenix", "semester"),

  // Ohio — OSU moved to semesters in 2012
  P("ohio-state-university", "public", 1870, "large", "Buckeyes", "semester"),
  P("case-western-reserve-university", "private", 1826, "mid", "Spartans", "semester"),
  P("university-of-cincinnati", "public", 1819, "large", "Bearcats", "semester"),
  P("miami-university", "public", 1809, "large", "RedHawks", "semester"),
  P("ohio-university", "public", 1804, "large", "Bobcats", "semester"),
  P("kent-state-university", "public", 1910, "large", "Golden Flashes", "semester"),

  // Oklahoma
  P("university-of-oklahoma", "public", 1890, "large", "Sooners", "semester"),
  P("oklahoma-state-university", "public", 1890, "large", "Cowboys", "semester"),

  // Oregon — quarter country
  P("university-of-oregon", "public", 1876, "large", "Ducks", "quarter"),
  P("oregon-state-university", "public", 1868, "large", "Beavers", "quarter"),
  P("portland-state-university", "public", 1946, "large", "Vikings", "quarter"),
  P("reed-college", "private", 1908, "small", "Griffins", "semester"),

  // Pennsylvania — Drexel is quarter
  P("university-of-pennsylvania", "private", 1740, "large", "Quakers", "semester"),
  P("university-of-pittsburgh", "public", 1787, "large", "Panthers", "semester"),
  P("temple-university", "public", 1884, "large", "Owls", "semester"),
  P("carnegie-mellon-university", "private", 1900, "mid", "Tartans", "semester"),
  P("penn-state-university", "public", 1855, "large", "Nittany Lions", "semester"),
  P("drexel-university", "private", 1891, "large", "Dragons", "quarter"),
  P("villanova-university", "private", 1842, "mid", "Wildcats", "semester"),
  P("lehigh-university", "private", 1865, "mid", "Mountain Hawks", "semester"),
  P("swarthmore-college", "private", 1864, "small", "Garnet", "semester"),

  // Rhode Island
  P("brown-university", "private", 1764, "mid", "Bears", "semester"),
  P("university-of-rhode-island", "public", 1892, "large", "Rams", "semester"),

  // South Carolina
  P("university-of-south-carolina", "public", 1801, "large", "Gamecocks", "semester"),
  P("clemson-university", "public", 1889, "large", "Tigers", "semester"),

  // Tennessee
  P("vanderbilt-university", "private", 1873, "mid", "Commodores", "semester"),
  P("university-of-tennessee", "public", 1794, "large", "Volunteers", "semester"),

  // Texas
  P("university-of-texas-at-austin", "public", 1883, "large", "Longhorns", "semester"),
  P("texas-am-university", "public", 1876, "large", "Aggies", "semester"),
  P("rice-university", "private", 1912, "mid", "Owls", "semester"),
  P("southern-methodist-university", "private", 1911, "mid", "Mustangs", "semester"),
  P("texas-christian-university", "private", 1873, "mid", "Horned Frogs", "semester"),
  P("baylor-university", "private", 1845, "large", "Bears", "semester"),
  P("texas-tech-university", "public", 1923, "large", "Red Raiders", "semester"),
  P("university-of-houston", "public", 1927, "large", "Cougars", "semester"),

  // Utah
  P("university-of-utah", "public", 1850, "large", "Utes", "semester"),
  P("utah-state-university", "public", 1888, "large", "Aggies", "semester"),
  P("brigham-young-university", "private", 1875, "large", "Cougars", "semester"),

  // Vermont
  P("university-of-vermont", "public", 1791, "mid", "Catamounts", "semester"),
  P("middlebury-college", "private", 1800, "small", "Panthers", "semester"),

  // Virginia
  P("university-of-virginia", "public", 1819, "large", "Cavaliers", "semester"),
  P("virginia-tech", "public", 1872, "large", "Hokies", "semester"),
  P("george-mason-university", "public", 1949, "large", "Patriots", "semester"),
  P("college-of-william-and-mary", "public", 1693, "mid", "Tribe", "semester"),
  P("virginia-commonwealth-university", "public", 1838, "large", "Rams", "semester"),

  // DC
  P("howard-university", "private", 1867, "mid", "Bison", "semester"),

  // Washington — UW quarter
  P("university-of-washington", "public", 1861, "large", "Huskies", "quarter"),
  P("washington-state-university", "public", 1890, "large", "Cougars", "semester"),
  P("gonzaga-university", "private", 1887, "mid", "Bulldogs", "semester"),

  // West Virginia / Wisconsin / Wyoming
  P("west-virginia-university", "public", 1867, "large", "Mountaineers", "semester"),
  P("university-of-wisconsin-madison", "public", 1848, "large", "Badgers", "semester"),
  P("marquette-university", "private", 1881, "mid", "Golden Eagles", "semester"),
  P("university-of-wyoming", "public", 1886, "mid", "Cowboys", "semester"),

  // ── International (founded + control; term framing omitted where it doesn't map) ──
  P("university-of-oxford", "public", 1096, "mid"),
  P("university-of-cambridge", "public", 1209, "mid"),
  P("imperial-college-london", "public", 1907, "mid"),
  P("university-college-london", "public", 1826, "large"),
  P("london-school-of-economics", "public", 1895, "mid"),
  P("kings-college-london", "public", 1829, "large"),
  P("university-of-edinburgh", "public", 1583, "large"),
  P("university-of-manchester", "public", 1824, "large"),
  P("university-of-st-andrews", "public", 1413, "mid"),
  P("university-of-warwick", "public", 1965, "large"),
  P("durham-university", "public", 1832, "mid"),
  P("university-of-glasgow", "public", 1451, "large"),
  P("trinity-college-dublin", "public", 1592, "mid"),
  P("university-college-dublin", "public", 1854, "large"),
  P("university-of-toronto", "public", 1827, "large", "Varsity Blues", "semester"),
  P("university-of-british-columbia", "public", 1908, "large", "Thunderbirds", "semester"),
  P("mcgill-university", "public", 1821, "large", "Redbirds", "semester"),
  P("university-of-waterloo", "public", 1957, "large", "Warriors"),
  P("university-of-alberta", "public", 1908, "large", "Golden Bears", "semester"),
  P("eth-zurich", "public", 1855, "large"),
  P("epfl", "public", 1853, "mid"),
  P("university-of-melbourne", "public", 1853, "large"),
  P("university-of-sydney", "public", 1850, "large"),
  P("unsw-sydney", "public", 1949, "large"),
  P("australian-national-university", "public", 1946, "mid"),
  P("university-of-queensland", "public", 1909, "large"),
  P("monash-university", "public", 1958, "large"),
  P("national-university-of-singapore", "public", 1905, "large"),
  P("nanyang-technological-university", "public", 1981, "large"),
  P("university-of-tokyo", "public", 1877, "large"),
  P("kyoto-university", "public", 1897, "large"),
  P("tsinghua-university", "public", 1911, "large"),
  P("peking-university", "public", 1898, "large"),
  P("university-of-hong-kong", "public", 1911, "large"),
  P("seoul-national-university", "public", 1946, "large"),
];

export const universityProfiles: Record<string, UniversityProfile> = Object.fromEntries(
  list.map((p) => [p.slug, p]),
);

export function getUniversityProfile(slug: string): UniversityProfile | undefined {
  return universityProfiles[slug];
}

/** A university is indexable only if it carries a verified profile (the §5 index gate). */
export function isUniversityIndexable(slug: string): boolean {
  return slug in universityProfiles;
}

export function profiledUniversitySlugs(): string[] {
  return Object.keys(universityProfiles);
}

// ── Descriptive helpers (turn a stable fact into human copy) ────────────────────

export function sizeLabel(size?: Size): string {
  switch (size) {
    case "large":
      return "large research university";
    case "mid":
      return "mid-size university";
    case "small":
      return "small college";
    default:
      return "university";
  }
}

export function controlLabel(control?: Control): string {
  if (control === "public") return "public";
  if (control === "private") return "private";
  return "";
}

/** How the term system reshapes a student's deadline load — the Syllio value hook. */
export function termSystemNote(term: TermSystem): { label: string; blurb: string } {
  switch (term) {
    case "quarter":
      return {
        label: "quarter system",
        blurb:
          "three ~10-week quarters a year means three sets of finals and tighter, faster-moving deadline clusters than a semester school. Syllio's scanner reads every quarter's syllabus in one pass, and Burnout Radar is tuned for the compressed pace.",
      };
    case "trimester":
      return {
        label: "trimester system",
        blurb:
          "three terms a year pack deadlines into shorter, more intense blocks. Syllio keeps all three terms on one timeline so a reading due in one term never collides unseen with an exam in the next.",
      };
    case "semester":
    default:
      return {
        label: "semester system",
        blurb:
          "two long semesters mean midterms and finals bunch around predictable crunch windows. Syllio scans the whole semester's syllabus at once and Burnout Radar flags those crunch weeks up to a week ahead.",
      };
  }
}
