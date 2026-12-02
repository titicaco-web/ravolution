import { useState, type FormEvent } from "react";
import { EditorialShell } from "@/components/editorial/EditorialLayout";
import { COU_AI_INCLUDED, COU_MONTHLY, COU_PLANS, formatSek, type CouPlanId } from "@/lib/cou-pricing";
import CouCheckout from "./CouCheckout";

const INK = "#081426";
const NAVY = "#0F2747";
const IVORY = "#F7F5F0";
const GOLD = "#B08D57";
const GOLD_DARK = "#7C633D";
const BODY = "#46525F";

const tag = "font-mono text-[12px] font-medium uppercase tracking-[0.16em]";
const display = "font-['Inter_Tight',_sans-serif] font-[700] tracking-[-0.02em]";
const wrap = "max-w-[1200px] mx-auto px-6 md:px-8";
const input = "w-full rounded-[4px] border px-4 py-3 text-[16px] bg-white";
const btn = "inline-flex items-center justify-center rounded-full px-7 py-4 text-[17px] font-semibold transition-opacity hover:opacity-90";

const clientToken = import.meta.env["VITE_PAYMENTS_CLIENT_TOKEN"] as string | undefined;

function TestBanner() {
  if (!clientToken) {
    return (
      <div className="w-full px-4 py-2 text-center text-sm" style={{ background: "#FDE2E2", color: "#7A1F1F" }}>
        Payments are not live yet. Complete go-live in the Payments tab to accept real payments.
      </div>
    );
  }
  if (clientToken.startsWith("pk_test_")) {
    return (
      <div className="w-full px-4 py-2 text-center text-sm" style={{ background: "#FCEBD2", color: "#5C3D0E" }}>
        All payments made in the preview are in test mode.{" "}
        <a href="https://docs.lovable.dev/features/payments#test-and-live-environments" target="_blank" rel="noopener noreferrer" className="underline font-medium">
          Read more
        </a>
      </div>
    );
  }
  return null;
}

export default function CouAcceptedPage({ sessionId }: { sessionId?: string | undefined }) {
  const [plan, setPlan] = useState<CouPlanId | null>(null);
  const [student, setStudent] = useState<{ name: string; email: string; company: string } | null>(null);

  function onDetails(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    setStudent({ name: v("name"), email: v("email"), company: v("company") });
  }

  return (
    <EditorialShell>
      <main style={{ background: IVORY, color: INK }}>
        <div className="edit-tokens pt-24" style={{ background: INK, color: IVORY }}>
          <TestBanner />
          <div className={`${wrap} py-14`}>
            <p className={tag} style={{ color: GOLD }}>ClassOfUnicorns · Accepted students</p>
            <h1 className={`${display} mt-4 text-[40px] md:text-[64px] leading-[1]`}>Welcome to the class.</h1>
            <p className="mt-5 max-w-[640px] text-[18px] leading-[1.55]">
              Choose your cost model. Every model includes the school, the advisors and TheCreator Founder Operating System.
              Prices exclude VAT.
            </p>
          </div>
        </div>

        {sessionId ? (
          <section className={`${wrap} py-20`} role="status">
            <h2 className={`${display} text-[34px]`}>Payment received. You're in.</h2>
            <p className="mt-3 max-w-[560px] text-[17px] leading-[1.55]" style={{ color: BODY }}>
              A receipt is on its way to your email. We'll activate you and your case in the class this semester and be in touch
              shortly. Questions: <a className="underline" href="mailto:ivan.daza@ravolution.se">ivan.daza@ravolution.se</a>
            </p>
          </section>
        ) : (
          <section className={`${wrap} py-16`}>
            <div className="grid gap-5 md:grid-cols-3">
              {COU_PLANS.map((p) => {
                const active = plan === p.id;
                return (
                  <div
                    key={p.id}
                    className="flex flex-col rounded-[4px] border p-7"
                    style={{ background: active ? NAVY : "#fff", color: active ? IVORY : INK, borderColor: active ? GOLD : "#C9CED6" }}
                  >
                    <p className={tag} style={{ color: active ? GOLD : GOLD_DARK }}>
                      {p.share > 0 ? `${p.share}% equity to Ravolution` : "No equity"}
                    </p>
                    <p className={`${display} mt-5 text-[40px] leading-none`}>{formatSek(p.start)}</p>
                    <p className="mt-2 text-[15px]">one-time starting fee</p>
                    <p className={`${display} mt-6 text-[26px] leading-none`}>+ {formatSek(COU_MONTHLY)}<span className="text-[15px] font-medium"> / month</span></p>
                    <p className="mt-2 text-[15px]">includes {formatSek(COU_AI_INCLUDED)} AI operations</p>
                    <button
                      type="button"
                      onClick={() => setPlan(p.id)}
                      aria-pressed={active}
                      className={`${btn} mt-8`}
                      style={{ background: GOLD, color: INK }}
                    >
                      {active ? "Selected" : `Choose ${p.share}% model`}
                    </button>
                  </div>
                );
              })}
            </div>

            {plan && !student && (
              <form onSubmit={onDetails} className="mt-12 max-w-[560px] flex flex-col gap-4">
                <h2 className={`${display} text-[28px]`}>Your details</h2>
                <div>
                  <label htmlFor="acc-name" className="block text-[14px] font-semibold mb-1.5">Your name</label>
                  <input id="acc-name" name="name" required autoComplete="name" className={input} style={{ borderColor: "#7A8594" }} />
                </div>
                <div>
                  <label htmlFor="acc-email" className="block text-[14px] font-semibold mb-1.5">Email</label>
                  <input id="acc-email" name="email" type="email" required autoComplete="email" className={input} style={{ borderColor: "#7A8594" }} />
                </div>
                <div>
                  <label htmlFor="acc-company" className="block text-[14px] font-semibold mb-1.5">Company or project name (optional)</label>
                  <input id="acc-company" name="company" className={input} style={{ borderColor: "#7A8594" }} />
                </div>
                <button type="submit" className={`${btn} self-start`} style={{ background: INK, color: IVORY }}>
                  Continue to payment
                </button>
                <p className="text-[13px]" style={{ color: BODY }}>
                  Today you pay the starting fee plus the first month. The membership then renews monthly.
                </p>
              </form>
            )}

            {plan && student && (
              <div className="mt-12">
                <button type="button" className="mb-4 text-[14px] underline" onClick={() => setStudent(null)}>
                  Change details
                </button>
                <CouCheckout key={`${plan}-${student.email}`} plan={plan} {...student} />
              </div>
            )}
          </section>
        )}
      </main>
    </EditorialShell>
  );
}
