import { useState, type FormEvent } from "react";
import { EditorialShell } from "@/components/editorial/EditorialLayout";
import { submitForm } from "@/lib/submit-form";
import ivanPortrait from "@/assets/ivan-daza.jpg";
import {
  COU_DEADLINE,
  COU_PLATFORMS,
  COU_PRINCIPLES,
  COU_STATS,
  COU_STEPS,
} from "@/components/classofunicorns/classofunicorns-copy";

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

export default function ClassOfUnicornsPage() {
  return (
    <EditorialShell>
      <main style={{ background: IVORY, color: INK }}>
        {/* School sub-navigation on a dark band, so the site's light header stays readable */}
        <div className="edit-tokens" style={{ background: INK, color: IVORY }}>
        <div className={`${wrap} pt-28 pb-6 flex flex-wrap items-center justify-between gap-4`}>
          <div className="flex items-center gap-3">
            <span className={`${display} text-[22px]`}>ClassOfUnicorns</span>
            <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full" style={{ background: GOLD, color: INK }}>
              Beta
            </span>
          </div>
          <nav aria-label="ClassOfUnicorns" className="flex flex-wrap items-center gap-6 text-[15px] font-medium">
            <a href="#school" className="py-2.5">The school</a>
            <a href="#steps" className="py-2.5">The 8 steps</a>
            <a href="#council" className="py-2.5">AI council</a>
            <a href="#founder" className="py-2.5">Founder's note</a>
            <a href="#apply" className={`${btn} px-5 py-3 text-[15px]`} style={{ background: GOLD, color: INK }}>
              Deliver your idea
            </a>
          </nav>
        </div>
        </div>

        {/* Hero */}
        <section className={`${wrap} pt-14 pb-16`}>
          <p className={tag} style={{ color: GOLD_DARK }}>A startup school that builds your company with you</p>
          <h1 className={`${display} mt-4 max-w-[1050px] text-[44px] md:text-[80px] lg:text-[92px] leading-[0.98]`}>
            We run this school until one of our students builds a unicorn.
          </h1>
          <p className="mt-7 max-w-[720px] text-[19px] md:text-[21px] leading-[1.5]" style={{ color: BODY }}>
            Our idea is simple. You bring the idea, the brainpower and the vision. We bring teachers, advisors and our
            Founder Operating System, TheCreator. During the course we deliver a real startup together.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold" aria-label="First cohort">
            <li>Apply by {COU_DEADLINE}</li>
            <li style={{ color: BODY }}>First cohort</li>
            <li style={{ color: BODY }}>Applying takes about 5 minutes, 2 if your pitch is ready</li>
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <a href="#apply" className={btn} style={{ background: NAVY, color: "#fff" }}>Deliver your idea</a>
            <span className="text-[15px] max-w-[420px]" style={{ color: BODY }}>You pay only once you're accepted and choose to join. If it's a no, we tell you why.</span>
          </div>
          <p className="mt-5 text-[15px]">
            Not ready yet?{" "}
            <a href="#feedback" className="font-semibold underline underline-offset-2" style={{ color: GOLD_DARK }}>
              Send us your pitch and get personal feedback →
            </a>
          </p>
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COU_STATS.map((s) => (
              <div key={s.n} className={card} style={"dark" in s ? { background: INK, color: "#fff" } : { background: "#fff" }}>
                <p className={`${display} text-[40px] md:text-[44px]`}>{s.n}</p>
                <p className="mt-1.5" style={{ color: "dark" in s ? GREY : BODY }}>{s.t}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Four platforms */}
        <section id="school" className={`${wrap} pt-10 pb-16 scroll-mt-24`}>
          <h2 className={`${display} max-w-[900px] text-[34px] md:text-[56px] leading-[1.02]`}>
            Not just a course.
            <br />
            <span style={{ color: GOLD_DARK }}>The actual build of your startup.</span>
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COU_PLATFORMS.map((p) => (
              <div key={p.tag} className={card} style={{ background: "gold" in p ? GOLD : "#fff" }}>
                <p className={tag} style={{ color: "gold" in p ? INK : GOLD_DARK }}>{p.tag}</p>
                <h3 className={`${display} mt-3.5 text-[24px]`}>{p.h}</h3>
                <p className="mt-2.5 leading-[1.55]" style={{ color: "gold" in p ? INK : BODY }}>{p.p}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Eight steps */}
        <section id="steps" className="py-20 scroll-mt-24" style={{ background: INK, color: "#fff" }}>
          <div className={wrap}>
            <p className={tag} style={{ color: GOLD }}>The default setup every project gets</p>
            <h2 className={`${display} mt-4 max-w-[900px] text-[34px] md:text-[56px] leading-[1.02]`}>
              Eight steps. Do, prove, decide, learn.
            </h2>
            <ul className="mt-7 flex flex-wrap gap-3 text-[15px]">
              {COU_PRINCIPLES.map(([k, v]) => (
                <li key={k} className="rounded-full border px-3.5 py-2" style={{ borderColor: "#5A6B82" }}>
                  <strong>{k}</strong> · {v}
                </li>
              ))}
            </ul>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {COU_STEPS.map((s) => (
                <li key={s.tag} className={card} style={{ background: NAVY }}>
                  <p className={tag} style={{ color: GOLD }}>{s.tag}</p>
                  <h3 className={`${display} mt-3 text-[22px]`}>{s.h}</h3>
                  <p className="mt-2.5 leading-[1.5]" style={{ color: GREY }}>Gate: {s.gate}</p>
                  <p className="mt-1.5 leading-[1.5]" style={{ color: GREY }}>Lesson: {s.lesson}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* AI council */}
        <section id="council" className={`${wrap} pt-20 pb-16 scroll-mt-24`}>
          <h2 className={`${display} max-w-[900px] text-[34px] md:text-[56px] leading-[1.02]`}>
            Several AIs argue.
            <br />
            <span style={{ color: GOLD_DARK }}>One decides. You approve.</span>
          </h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-[2fr_2fr_1.3fr]">
            <div className={card} style={{ background: "#fff" }}>
              <p className={tag} style={{ color: GOLD_DARK }}>Advisors</p>
              <h3 className={`${display} mt-3.5 text-[26px]`}>ChatGPT, Grok and Gemini each propose</h3>
              <p className="mt-2.5 leading-[1.55]" style={{ color: BODY }}>
                On every important decision, each one gives a proposal and the risks it sees. Replit can join as a builder
                for apps and mockups.
              </p>
            </div>
            <div className={card} style={{ background: NAVY, color: "#fff" }}>
              <p className={tag} style={{ color: GOLD }}>Chair</p>
              <h3 className={`${display} mt-3.5 text-[26px]`}>Claude weighs it and writes the recommendation</h3>
              <p className="mt-2.5 leading-[1.55]">Where the others disagreed, and why, is recorded in the open.</p>
            </div>
            <div className={card} style={{ background: GOLD }}>
              <p className={tag}>Final call</p>
              <h3 className={`${display} mt-3.5 text-[26px]`}>You and your teacher</h3>
              <p className="mt-2.5 leading-[1.55]">A human approves. The decision log keeps everything.</p>
            </div>
          </div>
        </section>

        {/* Founder's note */}
        <section id="founder" className={`${wrap} pt-8 pb-20 scroll-mt-24`}>
          <div className={`${card} md:p-12 flex flex-wrap gap-10`} style={{ background: "#fff" }}>
            <div className="w-full max-w-[240px]">
              <img src={ivanPortrait} alt="Ivan Daza, founder of ClassOfUnicorns and Ravolution" width={240} height={240} loading="lazy" className="w-full aspect-square object-cover rounded-3xl" />
              <p className={`${display} mt-4 text-[20px]`}>Ivan Daza</p>
              <p className="mt-1 text-[15px]" style={{ color: BODY }}>Founder, ClassOfUnicorns and Ravolution AB. Coding since 1981.</p>
            </div>
            <div className="flex-[999_1_420px] min-w-0">
              <p className={tag} style={{ color: GOLD_DARK }}>A note from the founder</p>
              <h2 className={`${display} mt-3.5 text-[28px] md:text-[42px] leading-[1.08]`}>
                I haven't founded a unicorn yet. That irritates me.
              </h2>
              <p className="mt-5 text-[18px] leading-[1.6]" style={{ color: "#1F2B3D" }}>
                Not because of the money. Simply because I know I have the capacity, and I have been close several
                times. Some ideas were stolen. Others were interrupted by co-owners. And some died of my own stupidity,
                like writing an article describing Skype three years before it existed. It would have been slightly
                smarter to keep my mouth shut and build it myself.
              </p>
              <p className="mt-4 text-[18px] leading-[1.6]" style={{ color: "#1F2B3D" }}>
                So the idea of this school is to launch one or several unicorns together with our students. I dearly
                hope you are the one.
              </p>
              <p className="mt-5 text-[15px]">
                <a href="/en/story" className="underline underline-offset-2">Read the story</a>
                <span aria-hidden> · </span>
                <a href="/en/about" className="underline underline-offset-2">About Ravolution</a>
              </p>
            </div>
          </div>
        </section>

        {/* Apply */}
        <section id="apply" className="py-20 scroll-mt-24" style={{ background: NAVY, color: IVORY }}>
          <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
            <div>
              <h2 className={`${display} text-[38px] md:text-[64px] leading-[1]`}>Start by delivering your idea here.</h2>
              <ol className="mt-8 space-y-4 text-[18px] leading-[1.5]">
                <li><strong>1. You apply by {COU_DEADLINE}.</strong> Tell us the idea and who you are. About 5 minutes, 2 if your pitch is ready.</li>
                <li><strong>2. We respond shortly.</strong></li>
                <li><strong>3. Accepted?</strong> We show you the cost models. You pay only if you choose to join; then we activate you and your concept as a student in the first cohort, with your own case in the class.</li>
                <li><strong>Not accepted?</strong> You get a short note on why.</li>
              </ol>
              <p className="mt-7 max-w-[460px] text-[16px] leading-[1.55]">
                The aim is a launched startup within 12 months, built to become a unicorn. If it doesn't get there, we
                can assure you that you will learn a lot.
              </p>
            </div>
            <ApplyForm />
          </div>
        </section>

        {/* Not ready yet: pitch feedback */}
        <section id="feedback" className={`${wrap} py-20 scroll-mt-24`}>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className={tag} style={{ color: GOLD_DARK }}>Not ready to apply yet?</p>
              <h2 className={`${display} mt-3.5 text-[34px] md:text-[52px] leading-[1.02]`}>
                Send us your pitch. Get honest feedback.
              </h2>
              <p className="mt-6 text-[18px] leading-[1.6]" style={{ color: BODY }}>
                You'll get feedback from the founder personally, together with our AI council: ChatGPT, Grok and Gemini
                each challenge your pitch, Claude sums up what to fix, and Ivan tells you what he really thinks. Free,
                and no obligation to apply.
              </p>
            </div>
            <FeedbackForm />
          </div>
        </section>

        <footer className={`${wrap} py-10 flex flex-wrap justify-between gap-4 text-[14px]`} style={{ color: BODY }}>
          <span>ClassOfUnicorns is a beta programme by Ravolution AB, Stockholm. It moves to ClassOfUnicorns.com after the beta.</span>
          <span>
            <a href="https://thecreator.ravolution.se/trust" className="underline underline-offset-2">Trust</a>
            {" · "}
            <a href="/en/thecreator" className="underline underline-offset-2">TheCreator</a>
            {" · "}
            <a href="/en/privacy-policy" className="underline underline-offset-2">Privacy</a>
          </span>
        </footer>
      </main>
    </EditorialShell>
  );
}

const input = "w-full rounded-[14px] border-[1.5px] px-4 py-3.5 text-[16px] bg-white";

function PrivateLink({ href }: { href: string | null }) {
  if (!href) return null;
  return (
    <p className="mt-4 text-[15px] leading-[1.55]">
      Follow it on your private page:{" "}
      <a href={href} className="font-semibold underline underline-offset-2 break-all">
        open my page
      </a>
      . Bookmark it; the link is your key, so keep it to yourself.
    </p>
  );
}

function ApplyForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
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
    });
    setLink(data?.applicantLink ?? null);
    setState(error ? "error" : "sent");
  }

  if (state === "sent") {
    return (
      <div className={`${card} p-9`} style={{ background: "#fff", color: INK }} role="status">
        <h3 className={`${display} text-[28px]`}>Thank you. Your idea is with us.</h3>
        <p className="mt-3 text-[17px] leading-[1.55]" style={{ color: BODY }}>
          We'll respond shortly. If you're accepted, we'll show you the cost models. If not, you'll get a short note on why.
        </p>
        <PrivateLink href={link} />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`${card} p-9 flex flex-col gap-4`} style={{ background: "#fff", color: INK }}>
      <div>
        <label htmlFor="cou-name" className="block text-[14px] font-semibold mb-1.5">Your name</label>
        <input id="cou-name" name="name" required autoComplete="name" className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div>
        <label htmlFor="cou-email" className="block text-[14px] font-semibold mb-1.5">Email</label>
        <input id="cou-email" name="email" type="email" required autoComplete="email" className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div>
        <label htmlFor="cou-idea" className="block text-[14px] font-semibold mb-1.5">Your idea</label>
        <textarea id="cou-idea" name="idea" required rows={5} maxLength={4000} placeholder="What is it, who is it for, and why you?" className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div>
        <label htmlFor="cou-link" className="block text-[14px] font-semibold mb-1.5">Link to a deck, repo or website (optional)</label>
        <input id="cou-link" name="link" type="url" className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div className="hidden" aria-hidden>
        <label htmlFor="cou-website">Website</label>
        <input id="cou-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={state === "sending"} className={`${btn} mt-2 disabled:opacity-60`} style={{ background: GOLD, color: INK }}>
        {state === "sending" ? "Sending…" : "Deliver your idea"}
      </button>
      <p className="text-[13px] text-center" style={{ color: BODY }}>
        Apply by {COU_DEADLINE}. You pay only once you're accepted and choose to join.
      </p>
      {state === "error" && (
        <p role="alert" className="text-[14px]" style={{ color: "#9B2C2C" }}>
          Something went wrong. Please try again, or email ivan.daza@ravolution.se.
        </p>
      )}
      <p className="text-[13px]" style={{ color: BODY }}>
        Your idea stays private and is only read by the ClassOfUnicorns team. See our{" "}
        <a href="/en/privacy-policy" className="underline underline-offset-2">privacy policy</a>.
      </p>
    </form>
  );
}

function FeedbackForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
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
    });
    setLink(data?.applicantLink ?? null);
    setState(error ? "error" : "sent");
  }

  if (state === "sent") {
    return (
      <div className={`${card} p-9`} style={{ background: "#fff" }} role="status">
        <h3 className={`${display} text-[28px]`}>Thank you. Your pitch is with us.</h3>
        <p className="mt-3 text-[17px] leading-[1.55]" style={{ color: BODY }}>
          You'll get personal feedback by email. When you're ready, apply by {COU_DEADLINE}.
        </p>
        <PrivateLink href={link} />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`${card} p-9 flex flex-col gap-4`} style={{ background: "#fff" }}>
      <div>
        <label htmlFor="cou-fb-name" className="block text-[14px] font-semibold mb-1.5">Your name</label>
        <input id="cou-fb-name" name="name" required autoComplete="name" className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div>
        <label htmlFor="cou-fb-email" className="block text-[14px] font-semibold mb-1.5">Email</label>
        <input id="cou-fb-email" name="email" type="email" required autoComplete="email" className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div>
        <label htmlFor="cou-fb-pitch" className="block text-[14px] font-semibold mb-1.5">Your pitch</label>
        <textarea id="cou-fb-pitch" name="pitch" required rows={5} maxLength={4000} placeholder="The problem, who has it, your solution, and why now" className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div>
        <label htmlFor="cou-fb-link" className="block text-[14px] font-semibold mb-1.5">Link to your deck (optional, https://)</label>
        <input id="cou-fb-link" name="link" type="url" className={input} style={{ borderColor: "#7A8594" }} />
      </div>
      <div className="hidden" aria-hidden>
        <label htmlFor="cou-fb-website">Website</label>
        <input id="cou-fb-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={state === "sending"} className={`${btn} mt-2 disabled:opacity-60`} style={{ background: NAVY, color: "#fff" }}>
        {state === "sending" ? "Sending…" : "Send my pitch for feedback"}
      </button>
      {state === "error" && (
        <p role="alert" className="text-[14px]" style={{ color: "#9B2C2C" }}>
          Something went wrong. Please try again, or email ivan.daza@ravolution.se.
        </p>
      )}
      <p className="text-[13px]" style={{ color: BODY }}>
        Your pitch stays private. It is read by Ivan and reviewed with the AI models in our AI council. See our{" "}
        <a href="/en/privacy-policy" className="underline underline-offset-2">privacy policy</a>.
      </p>
    </form>
  );
}
