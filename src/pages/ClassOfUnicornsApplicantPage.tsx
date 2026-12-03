import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { EditorialShell } from "@/components/editorial/EditorialLayout";
import CouCheckout from "@/components/classofunicorns/CouCheckout";
import { APPLICANT_LESSONS } from "@/components/classofunicorns/applicant-lessons";
import { COU_DEADLINE } from "@/components/classofunicorns/classofunicorns-copy";
import { COU_AI_INCLUDED, COU_MONTHLY, COU_PLANS, formatSek, type CouPlanId } from "@/lib/cou-pricing";
import { addApplicantInfoFn, withdrawApplicationFn } from "@/lib/school-applicant.functions";
import type { ApplicantView } from "@/lib/school-applications.server";

const INK = "#081426";
const NAVY = "#0F2747";
const IVORY = "#F7F5F0";
const GOLD = "#B08D57";
const GOLD_DARK = "#7C633D";
const GREY = "#9AA6B4";
const BODY = "#46525F";

const tag = "font-mono text-[12px] font-medium uppercase tracking-[0.16em]";
const display = "font-['Inter_Tight',_sans-serif] font-[700] tracking-[-0.02em]";
const card = "rounded-[28px] p-7 bg-white";
const wrap = "max-w-[1200px] mx-auto px-6 md:px-8";
const btn =
  "inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[16px] font-semibold transition-opacity hover:opacity-90 disabled:opacity-60";

const DEADLINE_DATE = new Date("2027-01-15T23:59:59+01:00");
const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

type Props = { token: string; view: ApplicantView | null; refresh: () => void };

export default function ClassOfUnicornsApplicantPage({ token, view, refresh }: Props) {
  return (
    <EditorialShell>
      <main style={{ background: IVORY, color: INK }}>
        <div className="edit-tokens" style={{ background: INK, color: IVORY }}>
          <div className={`${wrap} pt-28 pb-6 flex flex-wrap items-center justify-between gap-4`}>
            <div className="flex items-center gap-3">
              <a href="/en/classofunicorns" className={`${display} text-[22px]`} style={{ color: IVORY }}>
                ClassOfUnicorns
              </a>
              <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full" style={{ background: GOLD, color: INK }}>
                Beta
              </span>
            </div>
            <span className="text-[14px]" style={{ color: GREY }}>
              Your private page. Keep the link to yourself.
            </span>
          </div>
        </div>
        {view ? <Applicant token={token} view={view} refresh={refresh} /> : <NotFound />}
      </main>
    </EditorialShell>
  );
}

function NotFound() {
  return (
    <section className={`${wrap} py-24`}>
      <h1 className={`${display} text-[40px]`}>We couldn't find this page.</h1>
      <p className="mt-4 text-[18px]" style={{ color: BODY }}>
        Check that you copied the whole link from your email. Or email{" "}
        <a className="underline" href="mailto:ivan.daza@ravolution.se">ivan.daza@ravolution.se</a>.
      </p>
    </section>
  );
}

const STEPS = ["Submitted", "In review", "Decision", "Choose your model", "Student"] as const;

function stepIndex(s: ApplicantView["status"]) {
  if (s === "accepted") return 3;
  if (s === "declined") return 2;
  return 1;
}

function Applicant({ token, view, refresh }: Props & { view: ApplicantView }) {
  const isFeedback = view.kind === "pitch_feedback";
  const daysLeft = Math.max(0, Math.ceil((DEADLINE_DATE.getTime() - Date.now()) / 86_400_000));
  const statusTitle: Record<ApplicantView["status"], string> = {
    in_review: isFeedback ? "Your pitch is with us" : "In review",
    accepted: "You're accepted",
    declined: "Not this time",
    answered: "Your feedback is ready",
    withdrawn: "Withdrawn",
  };

  return (
    <>
      <section className={`${wrap} pt-12 pb-6`}>
        <h1 className={`${display} text-[36px] md:text-[56px] leading-[1.02]`}>
          {view.status === "accepted" ? `You're accepted, ${view.first_name}.` : `Welcome, ${view.first_name}.`}
        </h1>
        <p className="mt-3 max-w-[720px] text-[19px] leading-[1.5]" style={{ color: BODY }}>
          {view.status === "in_review"
            ? isFeedback
              ? "Your pitch is with us. You'll get personal feedback from Ivan together with the AI council."
              : "Your idea is with us. Here's where it stands, and what you can do while you wait."
            : view.status === "withdrawn"
              ? "You withdrew this. If that was a mistake, email ivan.daza@ravolution.se."
              : "Here's our answer. It was also sent to you by email."}
        </p>
      </section>

      <section className={`${wrap} pb-6`}>
        <div className="rounded-[28px] p-7 md:p-9" style={{ background: NAVY, color: IVORY }}>
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="min-w-0 flex-[1_1_420px]">
              <p className={tag} style={{ color: GOLD }}>
                {isFeedback ? "Pitch feedback" : "Your application · First cohort"}
              </p>
              <h2 className={`${display} mt-3 text-[30px]`}>{statusTitle[view.status]}</h2>
              <p className="mt-2 leading-[1.55]" style={{ color: GREY }}>
                Submitted {fmtDate(view.created_at)}.
                {view.status === "in_review" && !isFeedback &&
                  " Ivan and the teachers read every application. You'll get an answer by email and here, and if it's a no, a short note on why."}
              </p>
            </div>
            {!isFeedback && view.status === "in_review" && (
              <div className="rounded-[20px] p-5 flex-[0_1_260px]" style={{ background: INK }}>
                <p className={tag} style={{ color: GOLD }}>Applications close</p>
                <p className={`${display} mt-2 text-[28px]`}>{COU_DEADLINE}</p>
                <p className="mt-1 text-[14px]" style={{ color: GREY }}>
                  {daysLeft > 0 ? `${daysLeft} days left` : "Closed"}
                </p>
              </div>
            )}
          </div>
          {!isFeedback && view.status !== "withdrawn" && (
            <ol className="mt-8 grid grid-cols-5 gap-2 text-[13px] md:text-[14px]">
              {STEPS.map((s, i) => {
                const done = i <= stepIndex(view.status);
                const label = i === 2 && view.status === "accepted" ? "Accepted" : i === 2 && view.status === "declined" ? "Declined" : s;
                return (
                  <li key={s} className="border-t-4 pt-2.5" style={{ borderColor: done ? GOLD : "#5A6B82", color: done ? IVORY : GREY }}>
                    <strong>{label}</strong>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </section>

      {view.decision_note && (view.status === "accepted" || view.status === "declined" || view.status === "answered") && (
        <section className={`${wrap} pb-6`}>
          <div className={card}>
            <p className={tag} style={{ color: GOLD_DARK }}>
              {view.status === "answered" ? "Feedback from Ivan and the AI council" : "A note from Ivan"}
            </p>
            <p className="mt-3 text-[17px] leading-[1.6] whitespace-pre-wrap">{view.decision_note}</p>
          </div>
        </section>
      )}

      {view.status === "accepted" && <ChooseModel name={view.first_name} email={view.email ?? ""} />}

      {view.status === "in_review" && <WhatYouSent token={token} view={view} refresh={refresh} />}

      {view.status !== "withdrawn" && view.status !== "accepted" && <WhileYouWait isFeedback={isFeedback} status={view.status} />}

      <footer className={`${wrap} py-10 flex flex-wrap justify-between gap-4 text-[14px] border-t`} style={{ color: BODY, borderColor: "#DDD8CC" }}>
        <span>
          Questions? Email <a className="underline" href="mailto:ivan.daza@ravolution.se">ivan.daza@ravolution.se</a>
        </span>
        <span className="flex flex-wrap gap-3">
          <a className="underline" href="https://thecreator.ravolution.se/trust">Trust</a>
          <a className="underline" href="/en/privacy-policy">Privacy</a>
          {(view.status === "in_review" || view.status === "accepted") && <Withdraw token={token} refresh={refresh} />}
        </span>
      </footer>
    </>
  );
}

function WhatYouSent({ token, view, refresh }: Props & { view: ApplicantView }) {
  const add = useServerFn(addApplicantInfoFn);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = String(new FormData(e.currentTarget).get("text") ?? "").trim();
    if (!text) return;
    setState("sending");
    try {
      await add({ data: { token, text } });
      setOpen(false);
      setState("idle");
      refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save.");
      setState("error");
    }
  }
  return (
    <section className={`${wrap} pb-6`}>
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className={card}>
          <p className={tag} style={{ color: GOLD_DARK }}>What you sent</p>
          <p className="mt-3 leading-[1.6] whitespace-pre-wrap" style={{ color: "#1F2B3D" }}>{view.idea}</p>
          {view.link && (
            <p className="mt-3 text-[15px]">
              <a className="underline" href={view.link} target="_blank" rel="noopener noreferrer">Your deck or link</a>
            </p>
          )}
          {view.additions.length > 0 && (
            <ul className="mt-4 space-y-2 border-t pt-4" style={{ borderColor: "#E7E2D6" }}>
              {view.additions.map((a) => (
                <li key={a.at} className="text-[15px] leading-[1.55]">
                  <span className="text-[13px]" style={{ color: BODY }}>Added {fmtDate(a.at)}: </span>
                  {a.text}
                </li>
              ))}
            </ul>
          )}
          {view.can_add_info && view.additions.length < 5 &&
            (open ? (
              <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3">
                <label htmlFor="add-info" className="text-[14px] font-semibold">Add more information</label>
                <textarea id="add-info" name="text" rows={4} maxLength={2000} required className="w-full rounded-[14px] border-[1.5px] px-4 py-3 bg-white" style={{ borderColor: "#7A8594" }} />
                <div className="flex gap-3">
                  <button type="submit" disabled={state === "sending"} className={btn} style={{ background: NAVY, color: "#fff" }}>
                    {state === "sending" ? "Saving…" : "Add"}
                  </button>
                  <button type="button" onClick={() => setOpen(false)} className="underline text-[15px]">Cancel</button>
                </div>
                {state === "error" && <p role="alert" className="text-[14px]" style={{ color: "#9B2C2C" }}>{error}</p>}
              </form>
            ) : (
              <p className="mt-4 text-[15px]">
                <button type="button" onClick={() => setOpen(true)} className="underline font-semibold">Add more information</button>
                <span className="block mt-1 text-[13px]" style={{ color: BODY }}>
                  Possible until we start reviewing. After that, reply to our email.
                </span>
              </p>
            ))}
        </div>
        {view.kind === "application" && (
          <div className="rounded-[28px] p-7" style={{ background: GOLD, color: INK }}>
            <p className={tag}>If you're accepted</p>
            <h3 className={`${display} mt-3 text-[22px]`}>You choose how to join</h3>
            <p className="mt-2 leading-[1.55]">
              Three ways to share the upside with the school, the same monthly fee in all three. You pay only once you're
              accepted and choose to join.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function ChooseModel({ name, email }: { name: string; email: string }) {
  const [plan, setPlan] = useState<CouPlanId | null>(null);
  return (
    <section className={`${wrap} pb-10`}>
      <h2 className={`${display} text-[28px]`}>Choose how you join</h2>
      <p className="mt-1.5" style={{ color: BODY }}>
        The less you share, the more you pay up front. The monthly fee is the same in all three. Prices exclude VAT.
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {COU_PLANS.map((p) => {
          const active = plan === p.id;
          return (
            <div key={p.id} className="flex flex-col gap-2.5 rounded-[28px] p-7" style={{ background: active ? INK : "#fff", color: active ? IVORY : INK }}>
              <p className={tag} style={{ color: active ? GOLD : GOLD_DARK }}>Share {p.share}%</p>
              <p className={`${display} text-[36px] leading-none`}>{formatSek(p.start)}</p>
              <p style={{ color: active ? GREY : BODY }}>starting cost, + {formatSek(COU_MONTHLY)} per month for 3–12 months</p>
              <button type="button" onClick={() => setPlan(p.id)} aria-pressed={active} className={`${btn} mt-2`} style={{ background: active ? GOLD : NAVY, color: active ? INK : "#fff" }}>
                {active ? "Selected" : `Choose ${p.share}%`}
              </button>
            </div>
          );
        })}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-[28px] p-6" style={{ background: GOLD }}>
          <p className="leading-[1.55]">
            <strong>Included in every model:</strong> AI operations in TheCreator worth {formatSek(COU_AI_INCLUDED)} per month,
            the learning platform, your teachers and advisors, and your own case in the first cohort.
          </p>
        </div>
        <div className={card}>
          <p className="leading-[1.55]">
            <strong>Next:</strong> pay the starting cost and the first month below. Then we send the agreement and your
            project opens in TheCreator.
          </p>
        </div>
      </div>
      {plan && email && (
        <div className="mt-8">
          <CouCheckout key={plan} plan={plan} name={name} email={email} company="" />
        </div>
      )}
      <p className="mt-6 text-[15px]">
        Not sure which model fits? <a className="underline" href="mailto:ivan.daza@ravolution.se?subject=ClassOfUnicorns%20cost%20model">Ask Ivan</a>.
      </p>
    </section>
  );
}

function WhileYouWait({ isFeedback, status }: { isFeedback: boolean; status: ApplicantView["status"] }) {
  const [openLesson, setOpenLesson] = useState<string | null>(null);
  return (
    <section className={`${wrap} pt-6 pb-14`}>
      <p className={tag} style={{ color: GOLD_DARK }}>{status === "in_review" ? "While you wait" : "Keep going"}</p>
      <h2 className={`${display} mt-2.5 text-[30px]`}>Get a head start</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {APPLICANT_LESSONS.map((l) => (
          <div key={l.id} className={card}>
            <p className={tag} style={{ color: GOLD_DARK }}>{l.tag}</p>
            <h3 className={`${display} mt-2.5 text-[20px]`}>{l.title}</h3>
            <button type="button" onClick={() => setOpenLesson(openLesson === l.id ? null : l.id)} aria-expanded={openLesson === l.id} aria-controls={l.id} className={`${btn} mt-4`} style={{ background: NAVY, color: "#fff" }}>
              {openLesson === l.id ? "Close lesson" : "Start lesson"}
            </button>
          </div>
        ))}
        {isFeedback ? (
          <div className={card}>
            <p className={tag} style={{ color: GOLD_DARK }}>First cohort</p>
            <h3 className={`${display} mt-2.5 text-[20px]`}>Ready to build it with us?</h3>
            <a href="/en/classofunicorns#apply" className={`${btn} mt-4`} style={{ background: NAVY, color: "#fff" }}>Apply by {COU_DEADLINE}</a>
          </div>
        ) : (
          <div className={card}>
            <p className={tag} style={{ color: GOLD_DARK }}>Personal feedback</p>
            <h3 className={`${display} mt-2.5 text-[20px]`}>Send your pitch to the AI council</h3>
            <a href="/en/classofunicorns#feedback" className={`${btn} mt-4`} style={{ background: NAVY, color: "#fff" }}>Send my pitch</a>
          </div>
        )}
        <div className={card}>
          <p className={tag} style={{ color: GOLD_DARK }}>Meet the founder</p>
          <h3 className={`${display} mt-2.5 text-[20px]`}>Why this school exists</h3>
          <a href="/en/story" className={`${btn} mt-4 border-[1.5px]`} style={{ borderColor: NAVY, color: NAVY }}>Read the story</a>
        </div>
      </div>
      {APPLICANT_LESSONS.filter((l) => l.id === openLesson).map((l) => (
        <article key={l.id} id={l.id} className={`${card} mt-6 md:p-10`}>
          <p className={tag} style={{ color: GOLD_DARK }}>{l.tag}</p>
          <h3 className={`${display} mt-3 text-[30px]`}>{l.title}</h3>
          <h4 className="mt-6 font-semibold">Why it matters</h4>
          <p className="mt-1.5 leading-[1.6]" style={{ color: "#1F2B3D" }}>{l.why}</p>
          <h4 className="mt-5 font-semibold">How</h4>
          <ul className="mt-1.5 list-disc pl-5 space-y-1.5 leading-[1.6]" style={{ color: "#1F2B3D" }}>
            {l.how.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <h4 className="mt-5 font-semibold">Example</h4>
          <p className="mt-1.5 leading-[1.6]" style={{ color: "#1F2B3D" }}>{l.example}</p>
          <h4 className="mt-5 font-semibold">Checklist</h4>
          <ul className="mt-1.5 space-y-1.5">
            {l.checklist.map((c) => (
              <li key={c}>
                <label className="flex gap-2.5 items-start"><input type="checkbox" className="mt-1" /> {c}</label>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}

function Withdraw({ token, refresh }: { token: string; refresh: () => void }) {
  const withdraw = useServerFn(withdrawApplicationFn);
  const [confirming, setConfirming] = useState(false);
  if (!confirming) {
    return <button type="button" className="underline" onClick={() => setConfirming(true)}>Withdraw my application</button>;
  }
  return (
    <span>
      Withdraw for good?{" "}
      <button type="button" className="underline font-semibold" onClick={async () => { await withdraw({ data: { token } }); refresh(); }}>Yes, withdraw</button>{" "}
      <button type="button" className="underline" onClick={() => setConfirming(false)}>Cancel</button>
    </span>
  );
}
