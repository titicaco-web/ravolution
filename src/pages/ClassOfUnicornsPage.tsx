import { useState, type FormEvent } from "react";
import { EditorialShell } from "@/components/editorial/EditorialLayout";
import { submitForm } from "@/lib/submit-form";
import ivanPortrait from "@/assets/ivan-daza.jpg";
import { couCopy, type CouCopy, type CouLang } from "@/components/classofunicorns/cou-copy";

const INK = "#081426";
const NAVY = "#0F2747";
const IVORY = "#F7F5F0";
const GOLD = "#B08D57";
const GOLD_DARK = "#7C633D";
const GREY = "#9AA6B4";
const BODY = "#46525F";

const tag = "font-mono text-[12px] font-medium uppercase tracking-[0.16em]";
const display = "font-['Inter_Tight',_sans-serif] font-[700] tracking-[-0.02em]";
const card = "rounded-[28px] p-7";
const wrap = "max-w-[1200px] mx-auto px-6 md:px-8";
const btn =
  "inline-flex items-center justify-center rounded-full px-7 py-4 text-[17px] font-semibold transition-opacity hover:opacity-90";
const input = "w-full rounded-[14px] border-[1.5px] px-4 py-3.5 text-[16px] bg-white";

export default function ClassOfUnicornsPage({ lang = "en" }: { lang?: CouLang }) {
  const c = couCopy[lang];
  const base = `/${lang}/classofunicorns`;
  return (
    <EditorialShell>
      <main lang={lang} style={{ background: IVORY, color: INK }}>
        {/* School sub-navigation on a dark band, so the site's light header stays readable */}
        <div className="edit-tokens" style={{ background: INK, color: IVORY }}>
          <div className={`${wrap} pt-28 pb-6 flex flex-wrap items-center justify-between gap-4`}>
            <div className="flex items-center gap-3">
              <span className={`${display} text-[22px]`}>ClassOfUnicorns</span>
              <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full" style={{ background: GOLD, color: INK }}>
                Beta
              </span>
            </div>
            <nav aria-label="ClassOfUnicorns" className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[15px] font-medium">
              <a href="#school" className="py-2.5">{c.nav.school}</a>
              <a href="#steps" className="py-2.5">{c.nav.steps}</a>
              <a href="#council" className="py-2.5">{c.nav.council}</a>
              <a href={`${base}/compare`} className="py-2.5">{c.nav.compare}</a>
              <a href="/en/classofunicorns/learn" className="py-2.5">{c.nav.learn}</a>
              <a href="#faq" className="py-2.5">FAQ</a>
              <a href="#apply" className={`${btn} px-5 py-3 text-[15px]`} style={{ background: GOLD, color: INK }}>
                {c.nav.apply}
              </a>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className={`${wrap} pt-14 pb-16`}>
          <p className={tag} style={{ color: GOLD_DARK }}>{c.eyebrow}</p>
          <h1 className={`${display} mt-4 max-w-[1050px] text-[44px] md:text-[80px] lg:text-[92px] leading-[0.98]`}>{c.h1}</h1>
          <p className="mt-7 max-w-[720px] text-[19px] md:text-[21px] leading-[1.5]" style={{ color: BODY }}>{c.intro}</p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold" aria-label={c.cohort.first}>
            <li>{c.cohort.deadline}</li>
            <li style={{ color: BODY }}>{c.cohort.first}</li>
            <li style={{ color: BODY }}>{c.cohort.time}</li>
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <a href="#apply" className={btn} style={{ background: NAVY, color: "#fff" }}>{c.nav.apply}</a>
            <span className="text-[15px] max-w-[420px]" style={{ color: BODY }}>{c.payNote}</span>
          </div>
          <p className="mt-5 text-[15px]">
            {c.notReady}{" "}
            <a href="#feedback" className="font-semibold underline underline-offset-2" style={{ color: GOLD_DARK }}>{c.notReadyLink}</a>
          </p>
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.stats.map((s) => (
              <div key={s.n} className={card} style={s.dark ? { background: INK, color: "#fff" } : { background: "#fff" }}>
                <p className={`${display} text-[40px] md:text-[44px]`}>{s.n}</p>
                <p className="mt-1.5" style={{ color: s.dark ? GREY : BODY }}>{s.t}</p>
              </div>
            ))}
          </div>
          {/* Answer-first summary, readable by people, search engines and AI assistants */}
          <p className="mt-10 max-w-[900px] text-[16px] leading-[1.65]" style={{ color: BODY }}>{c.answer}</p>
        </section>

        {/* Four platforms */}
        <section id="school" className={`${wrap} pt-10 pb-16 scroll-mt-24`}>
          <h2 className={`${display} max-w-[900px] text-[34px] md:text-[56px] leading-[1.02]`}>
            {c.schoolTitle}
            <br />
            <span style={{ color: GOLD_DARK }}>{c.schoolTitleAccent}</span>
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.platforms.map((p) => (
              <div key={p.tag} className={card} style={{ background: p.gold ? GOLD : "#fff" }}>
                <p className={tag} style={{ color: p.gold ? INK : GOLD_DARK }}>{p.tag}</p>
                <h3 className={`${display} mt-3.5 text-[24px]`}>{p.h}</h3>
                <p className="mt-2.5 leading-[1.55]" style={{ color: p.gold ? INK : BODY }}>{p.p}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Eight steps */}
        <section id="steps" className="py-20 scroll-mt-24" style={{ background: INK, color: "#fff" }}>
          <div className={wrap}>
            <p className={tag} style={{ color: GOLD }}>{c.stepsEyebrow}</p>
            <h2 className={`${display} mt-4 max-w-[900px] text-[34px] md:text-[56px] leading-[1.02]`}>{c.stepsTitle}</h2>
            <ul className="mt-7 flex flex-wrap gap-3 text-[15px]">
              {c.principles.map(([k, v]) => (
                <li key={k} className="rounded-full border px-3.5 py-2" style={{ borderColor: "#5A6B82" }}>
                  <strong>{k}</strong> · {v}
                </li>
              ))}
            </ul>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.steps.map((s) => (
                <li key={s.tag} className={card} style={{ background: NAVY }}>
                  <p className={tag} style={{ color: GOLD }}>{s.tag}</p>
                  <h3 className={`${display} mt-3 text-[22px]`}>{s.h}</h3>
                  <p className="mt-2.5 leading-[1.5]" style={{ color: GREY }}>{c.gateLabel}: {s.gate}</p>
                  <p className="mt-1.5 leading-[1.5]" style={{ color: GREY }}>
                    {c.lessonLabel}:{" "}
                    <a href={`/en/classofunicorns/learn/${s.slug}`} className="underline underline-offset-2" style={{ color: IVORY }}>{s.lesson}</a>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* AI council */}
        <section id="council" className={`${wrap} pt-20 pb-16 scroll-mt-24`}>
          <h2 className={`${display} max-w-[900px] text-[34px] md:text-[56px] leading-[1.02]`}>
            {c.councilTitle}
            <br />
            <span style={{ color: GOLD_DARK }}>{c.councilAccent}</span>
          </h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-[2fr_2fr_1.3fr]">
            <div className={card} style={{ background: "#fff" }}>
              <p className={tag} style={{ color: GOLD_DARK }}>{c.council.advisors[0]}</p>
              <h3 className={`${display} mt-3.5 text-[26px]`}>{c.council.advisors[1]}</h3>
              <p className="mt-2.5 leading-[1.55]" style={{ color: BODY }}>{c.council.advisors[2]}</p>
            </div>
            <div className={card} style={{ background: NAVY, color: "#fff" }}>
              <p className={tag} style={{ color: GOLD }}>{c.council.chair[0]}</p>
              <h3 className={`${display} mt-3.5 text-[26px]`}>{c.council.chair[1]}</h3>
              <p className="mt-2.5 leading-[1.55]">{c.council.chair[2]}</p>
            </div>
            <div className={card} style={{ background: GOLD }}>
              <p className={tag}>{c.council.final[0]}</p>
              <h3 className={`${display} mt-3.5 text-[26px]`}>{c.council.final[1]}</h3>
              <p className="mt-2.5 leading-[1.55]">{c.council.final[2]}</p>
            </div>
          </div>
        </section>

        {/* How we compare */}
        <section id="compare" className={`${wrap} pt-6 pb-16 scroll-mt-24`}>
          <p className={tag} style={{ color: GOLD_DARK }}>{c.compareEyebrow}</p>
          <h2 className={`${display} mt-3.5 max-w-[960px] text-[30px] md:text-[44px] leading-[1.06]`}>{c.compareTitle}</h2>
          <p className="mt-5 max-w-[820px] text-[17px] leading-[1.6]" style={{ color: BODY }}>{c.compareBody}</p>
          <div className="mt-8 overflow-x-auto rounded-[28px] bg-white">
            <table className="w-full min-w-[720px] text-left text-[15px]">
              <thead>
                <tr style={{ background: INK, color: IVORY }}>
                  <td className="p-4" />
                  <th scope="col" className="p-4 font-semibold" style={{ color: GOLD }}>{c.compareHeads.cou}</th>
                  <th scope="col" className="p-4 font-semibold">{c.compareHeads.acc}</th>
                  <th scope="col" className="p-4 font-semibold">{c.compareHeads.studio}</th>
                </tr>
              </thead>
              <tbody>
                {c.compareRows.map((r) => (
                  <tr key={r.k} className="border-t align-top" style={{ borderColor: "#E7E2D6" }}>
                    <th scope="row" className="p-4 font-semibold">{r.k}</th>
                    <td className="p-4 font-medium">{r.cou}</td>
                    <td className="p-4" style={{ color: BODY }}>{r.acc}</td>
                    <td className="p-4" style={{ color: BODY }}>{r.studio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-[15px]">
            <a href={`${base}/compare`} className="font-semibold underline underline-offset-2" style={{ color: GOLD_DARK }}>{c.compareLink}</a>
          </p>
        </section>

        {/* Free lessons */}
        <section id="learn" className={`${wrap} pt-4 pb-16 scroll-mt-24`}>
          <div className="edit-tokens rounded-[28px] p-8 md:p-10 flex flex-wrap items-end justify-between gap-6" style={{ background: NAVY, color: IVORY }}>
            <div className="max-w-[700px]">
              <p className={tag} style={{ color: GOLD }}>{c.learnEyebrow}</p>
              <h2 className={`${display} mt-3 text-[30px] md:text-[40px]`}>{c.learnTitle}</h2>
              <p className="mt-3 text-[17px] leading-[1.55]">{c.learnBody}</p>
              {c.learnNote && <p className="mt-2 text-[14px]" style={{ color: GREY }}>{c.learnNote}</p>}
            </div>
            <a href="/en/classofunicorns/learn" className={btn} style={{ background: GOLD, color: INK }}>{c.learnLink}</a>
          </div>
        </section>

        {/* Founder's note */}
        <section id="founder" className={`${wrap} pt-8 pb-20 scroll-mt-24`}>
          <div className={`${card} md:p-12 flex flex-wrap gap-10`} style={{ background: "#fff" }}>
            <div className="w-full max-w-[240px]">
              <img src={ivanPortrait} alt="Ivan Daza, founder of ClassOfUnicorns and Ravolution" width={240} height={240} loading="lazy" className="w-full aspect-square object-cover rounded-3xl" />
              <p className={`${display} mt-4 text-[20px]`}>Ivan Daza</p>
              <p className="mt-1 text-[15px]" style={{ color: BODY }}>{c.founderRole}</p>
            </div>
            <div className="flex-[999_1_420px] min-w-0">
              <p className={tag} style={{ color: GOLD_DARK }}>{c.founderEyebrow}</p>
              <h2 className={`${display} mt-3.5 text-[28px] md:text-[42px] leading-[1.08]`}>{c.founderTitle}</h2>
              {c.founderBody.map((p, i) => (
                <p key={i} className={`${i ? "mt-4" : "mt-5"} text-[18px] leading-[1.6]`} style={{ color: "#1F2B3D" }}>{p}</p>
              ))}
              <p className="mt-5 text-[15px]">
                <a href={`/${lang}/story`} className="underline underline-offset-2">{c.storyLink}</a>
                <span aria-hidden> · </span>
                <a href={`/${lang}/about`} className="underline underline-offset-2">{c.aboutLink}</a>
              </p>
            </div>
          </div>
        </section>

        {/* FAQ: same text as the FAQPage JSON-LD */}
        <section id="faq" className={`${wrap} pt-2 pb-20 scroll-mt-24`}>
          <h2 className={`${display} text-[34px] md:text-[48px]`}>{c.faqTitle}</h2>
          <div className="mt-8 grid gap-3">
            {c.faqs.map((f) => (
              <details key={f.q} className="group rounded-[20px] bg-white px-6 py-5">
                <summary className={`${display} cursor-pointer list-none text-[19px] flex justify-between gap-4`}>
                  <h3 className="inline">{f.q}</h3>
                  <span aria-hidden className="transition-transform group-open:rotate-45" style={{ color: GOLD_DARK }}>+</span>
                </summary>
                <p className="mt-3 text-[16px] leading-[1.6]" style={{ color: "#1F2B3D" }}>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Apply */}
        <section id="apply" className="edit-tokens py-20 scroll-mt-24" style={{ background: NAVY, color: IVORY }}>
          <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
            <div>
              <h2 className={`${display} text-[38px] md:text-[64px] leading-[1]`}>{c.applyTitle}</h2>
              <ol className="mt-8 space-y-4 text-[18px] leading-[1.5]">
                {c.applySteps.map(([b, t]) => (
                  <li key={b}><strong>{b}</strong> {t}</li>
                ))}
              </ol>
              <p className="mt-7 max-w-[460px] text-[16px] leading-[1.55]">{c.applyAim}</p>
            </div>
            <ApplyForm c={c} lang={lang} />
          </div>
        </section>

        {/* Not ready yet: pitch feedback */}
        <section id="feedback" className={`${wrap} py-20 scroll-mt-24`}>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className={tag} style={{ color: GOLD_DARK }}>{c.feedback.eyebrow}</p>
              <h2 className={`${display} mt-3.5 text-[34px] md:text-[52px] leading-[1.02]`}>{c.feedback.title}</h2>
              <p className="mt-6 text-[18px] leading-[1.6]" style={{ color: BODY }}>{c.feedback.body}</p>
            </div>
            <FeedbackForm c={c} lang={lang} />
          </div>
        </section>

        <footer className={`${wrap} py-10 flex flex-wrap justify-between gap-4 text-[14px]`} style={{ color: BODY }}>
          <span>{c.footer}</span>
          <span>
            <a href="https://thecreator.ravolution.se/trust" className="underline underline-offset-2">{c.footerLinks.trust}</a>
            {" · "}
            <a href={`/${lang}/thecreator`} className="underline underline-offset-2">{c.footerLinks.thecreator}</a>
            {" · "}
            <a href={`/${lang}/privacy-policy`} className="underline underline-offset-2">{c.footerLinks.privacy}</a>
          </span>
        </footer>
      </main>
    </EditorialShell>
  );
}

function PrivateLink({ href, c }: { href: string | null; c: CouCopy }) {
  if (!href) return null;
  return (
    <p className="mt-4 text-[15px] leading-[1.55]">
      {c.form.privateLink}{" "}
      <a href={href} className="font-semibold underline underline-offset-2 break-all">{c.form.privateLinkText}</a>
      {c.form.privateLinkAfter}
    </p>
  );
}

type FormState = "idle" | "sending" | "sent" | "error";

function ApplyForm({ c, lang }: { c: CouCopy; lang: CouLang }) {
  const [state, setState] = useState<FormState>("idle");
  const [link, setLink] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (v("website")) return; // honeypot
    setState("sending");
    const { data, error } = await submitForm("send-classofunicorns-application", {
      name: v("name"),
      email: v("email"),
      idea: v("idea"),
      link: v("link"),
      language: lang,
    });
    setLink(data?.applicantLink ?? null);
    setState(error ? "error" : "sent");
  }

  if (state === "sent") {
    return (
      <div className={`${card} p-9`} style={{ background: "#fff", color: INK }} role="status">
        <h3 className={`${display} text-[28px]`}>{c.form.thanksTitle}</h3>
        <p className="mt-3 text-[17px] leading-[1.55]" style={{ color: BODY }}>{c.form.thanksBody}</p>
        <PrivateLink href={link} c={c} />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`${card} p-9 flex flex-col gap-4`} style={{ background: "#fff", color: INK }}>
      <div>
        <label htmlFor="cou-name" className="block text-[14px] font-semibold mb-1.5">{c.form.name}</label>
        <input id="cou-name" name="name" required autoComplete="name" className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div>
        <label htmlFor="cou-email" className="block text-[14px] font-semibold mb-1.5">{c.form.email}</label>
        <input id="cou-email" name="email" type="email" required autoComplete="email" className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div>
        <label htmlFor="cou-idea" className="block text-[14px] font-semibold mb-1.5">{c.form.idea}</label>
        <textarea id="cou-idea" name="idea" required rows={5} maxLength={4000} placeholder={c.form.ideaPh} className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div>
        <label htmlFor="cou-link" className="block text-[14px] font-semibold mb-1.5">{c.form.link}</label>
        <input id="cou-link" name="link" type="url" className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div className="hidden" aria-hidden>
        <label htmlFor="cou-website">Website</label>
        <input id="cou-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={state === "sending"} className={`${btn} mt-2 disabled:opacity-60`} style={{ background: GOLD, color: INK }}>
        {state === "sending" ? c.form.sending : c.form.submit}
      </button>
      <p className="text-[13px] text-center" style={{ color: BODY }}>{c.form.deadlineNote}</p>
      {state === "error" && <p role="alert" className="text-[14px]" style={{ color: "#9B2C2C" }}>{c.form.error}</p>}
      <p className="text-[13px]" style={{ color: BODY }}>
        {c.form.privacy}{" "}
        <a href={`/${lang}/privacy-policy`} className="underline underline-offset-2">{c.form.privacyLink}</a>.
      </p>
    </form>
  );
}

function FeedbackForm({ c, lang }: { c: CouCopy; lang: CouLang }) {
  const [state, setState] = useState<FormState>("idle");
  const [link, setLink] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (v("website")) return; // honeypot
    setState("sending");
    const { data, error } = await submitForm("send-classofunicorns-feedback", {
      name: v("name"),
      email: v("email"),
      idea: v("pitch"),
      link: v("link"),
      language: lang,
    });
    setLink(data?.applicantLink ?? null);
    setState(error ? "error" : "sent");
  }

  if (state === "sent") {
    return (
      <div className={`${card} p-9`} style={{ background: "#fff" }} role="status">
        <h3 className={`${display} text-[28px]`}>{c.feedback.thanksTitle}</h3>
        <p className="mt-3 text-[17px] leading-[1.55]" style={{ color: BODY }}>{c.feedback.thanksBody}</p>
        <PrivateLink href={link} c={c} />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`${card} p-9 flex flex-col gap-4`} style={{ background: "#fff" }}>
      <div>
        <label htmlFor="cou-fb-name" className="block text-[14px] font-semibold mb-1.5">{c.form.name}</label>
        <input id="cou-fb-name" name="name" required autoComplete="name" className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div>
        <label htmlFor="cou-fb-email" className="block text-[14px] font-semibold mb-1.5">{c.form.email}</label>
        <input id="cou-fb-email" name="email" type="email" required autoComplete="email" className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div>
        <label htmlFor="cou-fb-pitch" className="block text-[14px] font-semibold mb-1.5">{c.feedback.pitch}</label>
        <textarea id="cou-fb-pitch" name="pitch" required rows={5} maxLength={4000} placeholder={c.feedback.pitchPh} className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div>
        <label htmlFor="cou-fb-link" className="block text-[14px] font-semibold mb-1.5">{c.feedback.deck}</label>
        <input id="cou-fb-link" name="link" type="url" className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div className="hidden" aria-hidden>
        <label htmlFor="cou-fb-website">Website</label>
        <input id="cou-fb-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={state === "sending"} className={`${btn} mt-2 disabled:opacity-60`} style={{ background: NAVY, color: "#fff" }}>
        {state === "sending" ? c.form.sending : c.feedback.submit}
      </button>
      {state === "error" && <p role="alert" className="text-[14px]" style={{ color: "#9B2C2C" }}>{c.form.error}</p>}
      <p className="text-[13px]" style={{ color: BODY }}>
        {c.feedback.privacy}{" "}
        <a href={`/${lang}/privacy-policy`} className="underline underline-offset-2">{c.form.privacyLink}</a>.
      </p>
    </form>
  );
}
