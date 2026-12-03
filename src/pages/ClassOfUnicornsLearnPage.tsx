import { EditorialShell } from "@/components/editorial/EditorialLayout";
import { COU_LESSONS, type Lesson } from "@/components/classofunicorns/cou-lessons";

const INK = "#081426";
const NAVY = "#0F2747";
const IVORY = "#F7F5F0";
const GOLD = "#B08D57";
const GOLD_DARK = "#7C633D";
const BODY = "#46525F";
const tag = "font-mono text-[12px] font-medium uppercase tracking-[0.16em]";
const display = "font-['Inter_Tight',_sans-serif] font-[700] tracking-[-0.02em]";
const wrap = "max-w-[1200px] mx-auto px-6 md:px-8";
const BASE = "/en/classofunicorns";

function Band({ back }: { back: { href: string; label: string } }) {
  return (
    <div className="edit-tokens" style={{ background: INK, color: IVORY }}>
      <div className={`${wrap} pt-28 pb-6 flex flex-wrap items-center justify-between gap-4`}>
        <a href={back.href} className={`${display} text-[20px]`}>← {back.label}</a>
        <a href={`${BASE}#apply`} className="rounded-full px-5 py-3 text-[15px] font-semibold" style={{ background: GOLD, color: INK }}>Deliver your idea</a>
      </div>
    </div>
  );
}

export function ClassOfUnicornsLearnIndex() {
  return (
    <EditorialShell>
      <main lang="en" style={{ background: IVORY, color: INK }}>
        <Band back={{ href: BASE, label: "ClassOfUnicorns" }} />
        <section className={`${wrap} pt-14 pb-20`}>
          <p className={tag} style={{ color: GOLD_DARK }}>Free lessons · the startup school that builds your startup</p>
          <h1 className={`${display} mt-4 max-w-[960px] text-[38px] md:text-[64px] leading-[1.02]`}>How to build a startup, in eight steps</h1>
          <p className="mt-6 max-w-[760px] text-[19px] leading-[1.55]" style={{ color: BODY }}>
            These are the lessons every ClassOfUnicorns student gets, one for each step of building the company. Each takes about three minutes:
            why the step matters, how to do it, an example and a checklist. They're free to read.
          </p>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2">
            {COU_LESSONS.map((l) => (
              <li key={l.slug} className="rounded-[28px] bg-white p-7">
                <p className={tag} style={{ color: GOLD_DARK }}>Step {l.step} · 3 min</p>
                <h2 className={`${display} mt-3 text-[24px]`}>
                  <a href={`${BASE}/learn/${l.slug}`} className="hover:underline underline-offset-4">{l.title}</a>
                </h2>
                <p className="mt-2.5 leading-[1.55]" style={{ color: BODY }}>{l.description}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </EditorialShell>
  );
}

export function ClassOfUnicornsLesson({ lesson }: { lesson: Lesson }) {
  const i = COU_LESSONS.findIndex((l) => l.slug === lesson.slug);
  const prev = COU_LESSONS[i - 1];
  const next = COU_LESSONS[i + 1];
  return (
    <EditorialShell>
      <main lang="en" style={{ background: IVORY, color: INK }}>
        <Band back={{ href: `${BASE}/learn`, label: "All lessons" }} />
        <article className={`${wrap} pt-14 pb-20 max-w-[860px]`}>
          <p className={tag} style={{ color: GOLD_DARK }}>ClassOfUnicorns · Step {lesson.step} of 7 · 3 min</p>
          <h1 className={`${display} mt-4 text-[36px] md:text-[56px] leading-[1.04]`}>{lesson.title}</h1>
          <p className="mt-5 text-[20px] leading-[1.55]" style={{ color: BODY }}>{lesson.description}</p>
          <p className="mt-3 text-[14px]" style={{ color: BODY }}>By Ivan Daza, founder of ClassOfUnicorns · 3 minutes</p>

          <h2 className={`${display} mt-12 text-[26px]`}>Why it matters</h2>
          <p className="mt-3 text-[18px] leading-[1.65]">{lesson.why}</p>

          <h2 className={`${display} mt-10 text-[26px]`}>How to do it</h2>
          <ol className="mt-3 list-decimal pl-6 space-y-2.5 text-[18px] leading-[1.65]">
            {lesson.how.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>

          <h2 className={`${display} mt-10 text-[26px]`}>Example</h2>
          <p className="mt-3 text-[18px] leading-[1.65]">{lesson.example}</p>

          <div className="mt-10 rounded-[28px] bg-white p-7">
            <h2 className={`${display} text-[22px]`}>Checklist</h2>
            <ul className="mt-4 space-y-2.5 text-[17px] leading-[1.5]">
              {lesson.checklist.map((x) => (
                <li key={x} className="flex gap-3"><span aria-hidden style={{ color: GOLD_DARK }}>☐</span>{x}</li>
              ))}
            </ul>
          </div>

          <div className="edit-tokens mt-6 rounded-[28px] p-7" style={{ background: NAVY, color: IVORY }}>
            <p className={tag} style={{ color: GOLD }}>The gate in ClassOfUnicorns</p>
            <p className="mt-2 text-[17px] leading-[1.55]">{lesson.gate}</p>
          </div>

          <nav aria-label="Lessons" className="mt-12 flex flex-wrap justify-between gap-4 text-[16px]">
            {prev ? <a href={`${BASE}/learn/${prev.slug}`} className="underline underline-offset-2">← {prev.title}</a> : <span />}
            {next ? <a href={`${BASE}/learn/${next.slug}`} className="underline underline-offset-2">{next.title} →</a> : <span />}
          </nav>

          <div className="mt-14 rounded-[28px] p-8" style={{ background: GOLD }}>
            <h2 className={`${display} text-[26px]`}>Want this step done with you, not just explained?</h2>
            <p className="mt-2 text-[17px] leading-[1.55]">
              In ClassOfUnicorns, the startup school that builds your startup, AI agents and Ravolution's advisors do this step with you on your own company. First cohort: apply by 15 January 2027.
            </p>
            <a href={`${BASE}#apply`} className="mt-5 inline-flex rounded-full px-7 py-4 text-[17px] font-semibold" style={{ background: INK, color: "#fff" }}>Deliver your idea</a>
          </div>
        </article>
      </main>
    </EditorialShell>
  );
}
