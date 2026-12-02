import { useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { EditorialShell } from "@/components/editorial/EditorialLayout";
import { submitForm } from "@/lib/submit-form";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Radar, MapPin, EyeOff, Plane, Anchor, Zap, ShieldCheck, Calendar, Send, CheckCircle } from "lucide-react";

const INK = "#081426";
const BONE = "#F7F5F0";
const GOLD = "#B08D57";

const mono = "font-mono text-[11px] uppercase tracking-[0.18em]";
const display = "font-['IBM_Plex_Sans',_sans-serif] font-[600] tracking-[-0.01em]";
const body = "font-['Inter',_sans-serif]";

const BOOKING_URL = "https://calendar.app.google/TMvKbuCVZc2hkSn7A";

const GAPS = [
  { icon: Radar, t: "Drones are everywhere", d: "Capable, easy to fly, and anyone can buy one for a few hundred euros." },
  { icon: EyeOff, t: "Easy to misuse", d: "Scouting a site, filming where they shouldn't, disrupting operations or closing an airport." },
  { icon: ShieldCheck, t: "A gap in security", d: "Cameras, alarms and guards cover the ground. Almost nobody is watching the airspace." },
];

const SECTORS = [
  { icon: Plane, t: "Airports & airfields" },
  { icon: Anchor, t: "Ports & harbours" },
  { icon: Zap, t: "Energy & critical infrastructure" },
  { icon: MapPin, t: "Events, venues & estates" },
];

const SITE_TYPES = ["Airport / airfield", "Port / harbour", "Energy / utilities", "Critical infrastructure", "Event / venue", "Estate / private", "Other"];

const FAQS = [
  {
    q: "How are drones detected?",
    a: "Passively, through radio frequency. The system transmits nothing of its own, and it can detect a drone and locate its operator in real time.",
  },
  {
    q: "Can you locate the drone's operator, not just the drone?",
    a: "Yes. The system locates both the drone and the person flying it in real time, which is what lets a security team actually respond.",
  },
  {
    q: "Does the system jam or take down drones?",
    a: "No. It is detection, monitoring and location only — situational awareness for your own security team. It works alongside existing radar and cameras.",
  },
  {
    q: "What sites is it for?",
    a: "Airports and airfields, ports and harbours, energy and critical infrastructure, large events and private estates — anywhere the airspace is a blind spot.",
  },
  {
    q: "How do I get airspace protection through Ravolution?",
    a: "Register your interest at ravolution.se/en/airspace or book a meeting. Ravolution represents the system and will arrange an assessment for your site.",
  },
];

const AirspacePage = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [consent, setConsent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", siteType: "", message: "" });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent || !form.name || !form.email) return;
    setSubmitting(true);
    try {
      const { error } = await submitForm("send-airspace-inquiry", form);
      if (error) throw error;
      setSubmitted(true);
    } catch {
      toast({ title: "Something went wrong", description: "Please try again or book a meeting below.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Airspace security & drone detection",
    serviceType: "Passive RF drone detection and operator location (counter-UAS) for airports, ports, energy and critical infrastructure",
    provider: { "@type": "Organization", name: "Ravolution AB", url: "https://ravolution.se" },
    areaServed: "Europe",
    description:
      "Ravolution represents a passive radio-frequency system that detects drones and locates their operators in real time, so organisations can monitor and secure their airspace against unwanted UAV activity. Detection and situational awareness only.",
    url: "https://ravolution.se/en/airspace",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <Helmet>
        <title>Drone Detection &amp; Airspace Security — Ravolution AB</title>
        <meta
          name="description"
          content="Monitor, analyse and secure your airspace against drones and other UAVs. A passive system that detects the drone and locates its operator in real time, for airports, ports and critical infrastructure. Represented by Ravolution AB."
        />
        <link rel="canonical" href="https://ravolution.se/en/airspace" />
        <link rel="alternate" hrefLang="en" href="https://ravolution.se/en/airspace" />
        <link rel="alternate" hrefLang="sv" href="https://ravolution.se/sv/airspace" />
        <link rel="alternate" hrefLang="es" href="https://ravolution.se/es/airspace" />
        <link rel="alternate" hrefLang="x-default" href="https://ravolution.se/en/airspace" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ravolution.se/en/airspace" />
        <meta property="og:title" content="Drone Detection & Airspace Security — Ravolution AB" />
        <meta property="og:description" content="Detect the drone. Locate the operator. Secure your airspace against unwanted UAV activity." />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Drone Detection & Airspace Security" />
        <meta name="twitter:description" content="A passive system that detects drones and locates their operators in real time, for airports, ports and critical infrastructure." />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <EditorialShell>
        <main className={body} style={{ background: BONE, color: INK }}>
          {/* HERO */}
          <section className="pt-32 pb-20 px-6 md:px-12" style={{ background: INK, color: BONE }}>
            <div className="max-w-6xl mx-auto">
              <p className={`${mono} mb-8`} style={{ color: GOLD }}>
                <span className="inline-block w-10 h-px align-middle mr-3" style={{ background: GOLD }} />
                Airspace security
              </p>
              <h1 className={`${display} text-4xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl`}>
                Discover the drone. Secure your airspace.
              </h1>
              <p className="mt-8 text-lg md:text-xl max-w-[660px] leading-relaxed" style={{ color: `${BONE}CC` }}>
                Monitor, analyse and secure your airspace against drones and other unwanted UAV activity —
                with a passive system that detects the drone and locates its operator in real time.
              </p>
              <div className="mt-10 flex flex-wrap gap-6 items-center">
                <a href="#register" className="inline-block px-8 py-4 text-sm md:text-base transition-colors" style={{ background: GOLD, color: INK }}>
                  Register your interest
                </a>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`${mono} inline-flex items-center gap-2 border-b`} style={{ color: GOLD, borderColor: GOLD }}>
                  <Calendar className="w-4 h-4" /> Book a meeting
                </a>
              </div>
            </div>
          </section>

          {/* THE GAP */}
          <section className="py-24 px-6 md:px-12">
            <div className="max-w-6xl mx-auto">
              <h2 className={`${display} text-3xl md:text-5xl max-w-3xl`} style={{ color: INK }}>
                Nobody is watching the sky.
              </h2>
              <p className="mt-6 max-w-[680px] text-lg leading-relaxed" style={{ color: `${INK}CC` }}>
                Ground security is well covered. The airspace above your site is not — and that is exactly
                where the new risk arrives.
              </p>
              <div className="grid md:grid-cols-3 gap-8 mt-14">
                {GAPS.map((g) => (
                  <div key={g.t} className="border-t pt-6" style={{ borderColor: `${INK}22` }}>
                    <g.icon className="w-6 h-6 mb-4" style={{ color: GOLD }} />
                    <h3 className={`${display} text-xl mb-3`} style={{ color: INK }}>{g.t}</h3>
                    <p className="text-base leading-relaxed" style={{ color: `${INK}B0` }}>{g.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* THE CAPABILITY */}
          <section className="py-24 px-6 md:px-12" style={{ background: INK, color: BONE }}>
            <div className="max-w-6xl mx-auto">
              <p className={`${mono} mb-6`} style={{ color: GOLD }}>The capability</p>
              <h2 className={`${display} text-3xl md:text-5xl max-w-3xl`}>
                Detect the drone. Locate the operator.
              </h2>
              <p className="mt-6 max-w-[680px] text-lg leading-relaxed" style={{ color: `${BONE}CC` }}>
                Ravolution represents a proven passive radio-frequency system that finds a drone — and the
                person flying it — in real time, at a fraction of the cost of a military-grade solution.
              </p>
              <div className="grid md:grid-cols-3 gap-10 mt-14">
                <div>
                  <h3 className={`${display} text-xl mb-3`} style={{ color: GOLD }}>Passive</h3>
                  <p style={{ color: `${BONE}B0` }}>Transmits nothing of its own. It listens, detects and locates — it does not jam or interfere.</p>
                </div>
                <div>
                  <h3 className={`${display} text-xl mb-3`} style={{ color: GOLD }}>Built for your team</h3>
                  <p style={{ color: `${BONE}B0` }}>No specialist training. Mobile units are up and running in about a minute; fixed units give long-range, always-on coverage.</p>
                </div>
                <div>
                  <h3 className={`${display} text-xl mb-3`} style={{ color: GOLD }}>Works with what you have</h3>
                  <p style={{ color: `${BONE}B0` }}>Adds a layer of situational awareness in the air, alongside your existing radar and cameras.</p>
                </div>
              </div>
            </div>
          </section>

          {/* WHO IT PROTECTS */}
          <section className="py-24 px-6 md:px-12">
            <div className="max-w-6xl mx-auto">
              <h2 className={`${display} text-3xl md:text-5xl max-w-3xl`} style={{ color: INK }}>
                Who it protects.
              </h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mt-14">
                {SECTORS.map((s) => (
                  <div key={s.t} className="border-t pt-6" style={{ borderColor: `${INK}22` }}>
                    <s.icon className="w-6 h-6 mb-4" style={{ color: GOLD }} />
                    <h3 className={`${display} text-lg`} style={{ color: INK }}>{s.t}</h3>
                  </div>
                ))}
              </div>
              <p className="mt-14 text-lg leading-relaxed max-w-[680px]" style={{ color: `${INK}B0` }}>
                Proven in the field — deployed at 40+ sites across the Nordics and Baltics, where a high share
                of pilots go on to become long-term customers.
              </p>
            </div>
          </section>

          {/* REGISTER */}
          <section id="register" className="py-24 px-6 md:px-12" style={{ background: INK, color: BONE }}>
            <div className="max-w-2xl mx-auto">
              <p className={`${mono} mb-6`} style={{ color: GOLD }}>Register your interest</p>
              <h2 className={`${display} text-3xl md:text-5xl`}>Secure your airspace.</h2>
              <p className="mt-6 text-lg leading-relaxed" style={{ color: `${BONE}CC` }}>
                Tell us about your site and we'll be in touch to arrange an assessment — or book a meeting
                straight into the calendar.
              </p>

              {submitted ? (
                <div className="mt-10 border p-8 flex items-start gap-4" style={{ borderColor: `${GOLD}66`, background: `${GOLD}14` }}>
                  <CheckCircle className="w-6 h-6 flex-shrink-0" style={{ color: GOLD }} />
                  <div>
                    <h3 className={`${display} text-xl`}>Request received</h3>
                    <p className="mt-2" style={{ color: `${BONE}B0` }}>Thanks, {form.name.split(" ")[0] || "there"}. We'll review your site and reply shortly.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="mt-10 space-y-4">
                  <Input required placeholder="Name" value={form.name} onChange={(e) => set("name", e.target.value)} className="bg-white/5 border-white/20 text-white placeholder:text-white/40" />
                  <Input required type="email" placeholder="Email" value={form.email} onChange={(e) => set("email", e.target.value)} className="bg-white/5 border-white/20 text-white placeholder:text-white/40" />
                  <Input placeholder="Organisation" value={form.company} onChange={(e) => set("company", e.target.value)} className="bg-white/5 border-white/20 text-white placeholder:text-white/40" />
                  <Select value={form.siteType} onValueChange={(v) => set("siteType", v)}>
                    <SelectTrigger className="bg-white/5 border-white/20 text-white"><SelectValue placeholder="Type of site" /></SelectTrigger>
                    <SelectContent>
                      {SITE_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <Textarea placeholder="Anything we should know about your site or concern (optional)" value={form.message} onChange={(e) => set("message", e.target.value)} rows={4} className="bg-white/5 border-white/20 text-white placeholder:text-white/40" />
                  <label className="flex items-start gap-3 text-sm" style={{ color: `${BONE}B0` }}>
                    <Checkbox checked={consent} onCheckedChange={(v) => setConsent(Boolean(v))} className="mt-0.5 border-white/40" />
                    <span>I agree that Ravolution AB may store my details and contact me about airspace security.</span>
                  </label>
                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <button type="submit" disabled={submitting || !consent} className="inline-flex items-center gap-2 px-8 py-4 text-sm disabled:opacity-50" style={{ background: GOLD, color: INK }}>
                      <Send className="w-4 h-4" /> {submitting ? "Sending…" : "Send"}
                    </button>
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`${mono} inline-flex items-center gap-2 border-b`} style={{ color: GOLD, borderColor: GOLD }}>
                      <Calendar className="w-4 h-4" /> Book a meeting
                    </a>
                  </div>
                </form>
              )}

              <p className="mt-10 text-xs leading-relaxed" style={{ color: `${BONE}66` }}>
                Ravolution AB represents this system as a sales partner. It provides detection, monitoring and
                operator location only — it is not a jamming or interception system.
              </p>
            </div>
          </section>
        </main>
      </EditorialShell>
    </>
  );
};

export default AirspacePage;
