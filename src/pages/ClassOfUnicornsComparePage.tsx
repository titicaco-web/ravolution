import { EditorialShell } from "@/components/editorial/EditorialLayout";
import { compareCopy } from "@/components/classofunicorns/cou-compare";
import type { CouLang } from "@/components/classofunicorns/cou-copy";

const INK = "#081426";
const NAVY = "#0F2747";
const IVORY = "#F7F5F0";
const GOLD = "#B08D57";
const GOLD_DARK = "#7C633D";
const BODY = "#46525F";
const tag = "font-mono text-[12px] font-medium uppercase tracking-[0.16em]";
const display = "font-['Inter_Tight',_sans-serif] font-[700] tracking-[-0.02em]";
const wrap = "max-w-[1200px] mx-auto px-6 md:px-8";

export default function ClassOfUnicornsComparePage({ lang }: { lang: CouLang }) {
  const c = compareCopy[lang];
  const base = `/${lang}/classofunicorns`;
  return (
    <EditorialShell>
      <main lang={lang} style={{ background: IVORY, color: INK }}>
        <div className="edit-tokens" style={{ background: INK, color: IVORY }}>
          <div className={`${wrap} pt-28 pb-6 flex flex-wrap items-center justify-between gap-4`}>
            <a href={base} className={`${display} text-[20px]`}>{c.back}</a>
            <a href={`${base}#apply`} className="rounded-full px-5 py-3 text-[15px] font-semibold" style={{ background: GOLD, color: INK }}>{c.cta}</a>
          </div>
        </div>

        <article className={`${wrap} pt-14 pb-20`}>
          <p className={tag} style={{ color: GOLD_DARK }}>{c.eyebrow}</p>
          <h1 className={`${display} mt-4 max-w-[1000px] text-[36px] md:text-[60px] leading-[1.02]`}>{c.h1}</h1>
          <p className="mt-6 max-w-[760px] text-[19px] leading-[1.55]" style={{ color: BODY }}>{c.intro}</p>

          <div className="mt-10 overflow-x-auto rounded-[28px] bg-white">
            <table className="w-full min-w-[900px] text-left text-[15px]">
              <thead>
                <tr style={{ background: INK, color: IVORY }}>
                  {c.heads.map((h, i) =>
                    i === 0 ? <td key="blank" className="p-4" /> : (
                      <th key={h} scope="col" className="p-4 font-semibold" style={i === 1 ? { color: GOLD } : undefined}>{h}</th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {c.rows.map((r) => (
                  <tr key={r.k} className="border-t align-top" style={{ borderColor: "#E7E2D6" }}>
                    <th scope="row" className="p-4 font-semibold">{r.k}</th>
                    {r.v.map((v, i) => (
                      <td key={i} className={`p-4 ${i === 0 ? "font-medium" : ""}`} style={i ? { color: BODY } : undefined}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[14px]" style={{ color: BODY }}>{c.tableNote}</p>

          <section className="mt-16 max-w-[860px]">
            <h2 className={`${display} text-[30px] md:text-[42px]`}>{c.fiTitle}</h2>
            {c.fiBody.map((p, i) => (
              <p key={i} className="mt-4 text-[18px] leading-[1.6]" style={{ color: "#1F2B3D" }}>{p}</p>
            ))}
            <p className="mt-3 text-[14px]" style={{ color: BODY }}>
              {c.fiSourceLabel}: <a href="https://fi.co/sweden" rel="noopener" className="underline underline-offset-2">fi.co</a>. {c.checked}
            </p>
          </section>

          <section className="mt-16">
            <h2 className={`${display} text-[30px] md:text-[42px]`}>{c.choosingTitle}</h2>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {c.choosing.map((x, i) => (
                <li key={x.who} className="rounded-[20px] p-6" style={i === c.choosing.length - 1 ? { background: NAVY, color: IVORY } : { background: "#fff" }}>
                  <p className="text-[16px] leading-[1.55]">{x.who}</p>
                  <p className={`${display} mt-2 text-[20px]`} style={{ color: i === c.choosing.length - 1 ? GOLD : GOLD_DARK }}>→ {x.pick}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16">
            <h2 className={`${display} text-[24px]`}>{c.sourcesTitle}</h2>
            <ul className="mt-4 space-y-2 text-[15px]">
              {c.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} rel="noopener" className="underline underline-offset-2">{s.label}</a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[14px]" style={{ color: BODY }}>{c.checked}</p>
          </section>

          <p className="mt-14">
            <a href={`${base}#apply`} className="inline-flex rounded-full px-7 py-4 text-[17px] font-semibold" style={{ background: NAVY, color: "#fff" }}>{c.cta}</a>
          </p>
        </article>
      </main>
    </EditorialShell>
  );
}
