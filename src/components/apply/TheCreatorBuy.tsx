import { useCallback, useState, type FormEvent } from "react";
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import { useServerFn } from "@tanstack/react-start";
import { getStripe, getStripeEnvironment } from "@/lib/stripe";
import { startTheCreatorCheckout } from "@/lib/thecreator-checkout.functions";
import { THECREATOR_OFFERS, type TheCreatorOfferId } from "@/lib/thecreator-pricing";
import type { ApplyLanguage } from "./apply-copy";

const T = {
  en: { title: "Your details", name: "Your name", email: "Email", company: "Company (optional)", go: "Continue to payment", change: "Change details", close: "Cancel", test: "Preview payments are in test mode.", done: "Payment received. We'll be in touch shortly to set up your workspace." },
  sv: { title: "Dina uppgifter", name: "Ditt namn", email: "E-post", company: "Företag (valfritt)", go: "Fortsätt till betalning", change: "Ändra uppgifter", close: "Avbryt", test: "Betalningar i förhandsvisningen är i testläge.", done: "Betalningen är mottagen. Vi hör av oss inom kort för att sätta upp din arbetsyta." },
  es: { title: "Tus datos", name: "Tu nombre", email: "Correo electrónico", company: "Empresa (opcional)", go: "Continuar al pago", change: "Cambiar datos", close: "Cancelar", test: "Los pagos en la vista previa están en modo de prueba.", done: "Pago recibido. Te contactaremos pronto para configurar tu espacio de trabajo." },
} as const;

export const buyLabel = (lang: ApplyLanguage) => ({ en: "Buy now", sv: "Köp nu", es: "Comprar ahora" })[lang];
export const doneLabel = (lang: ApplyLanguage) => T[lang].done;

const input = "w-full rounded-[4px] border px-4 py-3 text-[15px] bg-white text-[#081426]";

export default function TheCreatorBuy({ offer, lang, onClose }: { offer: TheCreatorOfferId; lang: ApplyLanguage; onClose: () => void }) {
  const t = T[lang];
  const start = useServerFn(startTheCreatorCheckout);
  const [who, setWho] = useState<{ name: string; email: string; company: string } | null>(null);
  const token = import.meta.env["VITE_PAYMENTS_CLIENT_TOKEN"] as string | undefined;

  const fetchClientSecret = useCallback(async () => {
    if (!who) throw new Error("Missing details");
    const r = await start({
      data: {
        offer,
        name: who.name,
        email: who.email,
        ...(who.company ? { company: who.company } : {}),
        returnUrl: `${window.location.origin}${window.location.pathname}?paid=${offer}&session_id={CHECKOUT_SESSION_ID}`,
        environment: getStripeEnvironment(),
      },
    });
    if ("error" in r) throw new Error(r.error);
    return r.clientSecret;
  }, [start, offer, who]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    setWho({ name: v("name"), email: v("email"), company: v("company") });
  }

  return (
    <div className="mt-6 border p-6" style={{ borderColor: "#B08D57", background: "#0F2747" }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color: "#B08D57" }}>{THECREATOR_OFFERS[offer].name}</p>
        <button type="button" onClick={onClose} className="text-sm underline" style={{ color: "#F7F5F0" }}>{t.close}</button>
      </div>
      {token?.startsWith("pk_test_") && <p className="mt-2 text-xs" style={{ color: "#9AA6B4" }}>{t.test}</p>}
      {!who ? (
        <form onSubmit={submit} className="mt-4 grid gap-3 max-w-[520px]">
          <p className="font-semibold" style={{ color: "#F7F5F0" }}>{t.title}</p>
          <label className="text-sm" style={{ color: "#F7F5F0" }}>{t.name}<input name="name" required autoComplete="name" className={`${input} mt-1`} /></label>
          <label className="text-sm" style={{ color: "#F7F5F0" }}>{t.email}<input name="email" type="email" required autoComplete="email" className={`${input} mt-1`} /></label>
          <label className="text-sm" style={{ color: "#F7F5F0" }}>{t.company}<input name="company" autoComplete="organization" className={`${input} mt-1`} /></label>
          <button type="submit" className="justify-self-start rounded-full px-6 py-3 font-semibold" style={{ background: "#B08D57", color: "#081426" }}>{t.go}</button>
        </form>
      ) : (
        <div className="mt-4">
          <button type="button" className="mb-3 text-sm underline" style={{ color: "#F7F5F0" }} onClick={() => setWho(null)}>{t.change}</button>
          <div className="bg-white">
            <EmbeddedCheckoutProvider key={`${offer}-${who.email}`} stripe={getStripe()} options={{ fetchClientSecret }}>
              <EmbeddedCheckout />
            </EmbeddedCheckoutProvider>
          </div>
        </div>
      )}
    </div>
  );
}
