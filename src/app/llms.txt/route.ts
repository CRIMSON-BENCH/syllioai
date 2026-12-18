// llms.txt — a concise map of the site for AI search engines (SEO-CONTENT-PLAYBOOK §7).
// Lists the strong, indexable hubs so LLMs cite the right pages.

const BODY = `# Syllio

> Syllio is the AI-powered student and teacher OS. Students photograph a syllabus and Syllio
> extracts every exam, assignment, and reading deadline into one calendar, forecasts heavy weeks
> with Burnout Radar, and auto-builds a verified 4-year portfolio. Teachers build a polished
> syllabus, lesson plans, and assignments with AI and publish them to students with a class code.

## Start here
- [Home](https://www.syllioai.com): what Syllio is and who it is for.
- [Features](https://www.syllioai.com/features): the full student + teacher toolkit.
- [Pricing](https://www.syllioai.com/pricing): Free, student, teacher, school, and district plans.

## For students
- [AI Syllabus Scan](https://www.syllioai.com/features/ai-syllabus-scan): photo or PDF to a full deadline calendar.
- [Burnout Radar](https://www.syllioai.com/features/burnout-radar): a 7-day warning before overloaded weeks.
- [Club OS](https://www.syllioai.com/features/club-os): roster, attendance, and push for student orgs.
- [4-Year Portfolio](https://www.syllioai.com/features/portfolio): a shareable, verified record of activities.
- [LMS Sync](https://www.syllioai.com/features/lms-sync): Canvas, Blackboard, and Google Classroom in one view.

## For teachers
- [AI Syllabus Builder](https://www.syllioai.com/features/syllabus-builder): a complete syllabus in minutes.
- [AI Lesson Planner](https://www.syllioai.com/features/lesson-planner): week-by-week, standards-aligned plans.
- [Class Code Import](https://www.syllioai.com/features/class-code): students import every deadline in seconds.

## Browse
- [Universities](https://www.syllioai.com/universities): per-campus guides to using Syllio.
- [Syllabus templates](https://www.syllioai.com/templates): starting points by subject.
- [Compare](https://www.syllioai.com/compare/magicschool-ai): how Syllio stacks up against the alternatives.
- [Glossary](https://www.syllioai.com/glossary): plain-language definitions of study and LMS terms.
- [Blog](https://www.syllioai.com/blog): guides on studying, deadlines, and teaching with AI.

Sign up: https://app.syllioai.com/auth
`;

export function GET() {
  return new Response(BODY, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
