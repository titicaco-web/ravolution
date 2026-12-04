import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

// Header entry for the ClassOfUnicorns beta, styled as a pair with the TheCreator login.
const copy = {
  en: { label: "ClassOfUnicorns", sub: "Startup school · Apply by 15 Jan", aria: "ClassOfUnicorns, the startup school that builds your startup. Apply by 15 January 2027" },
  sv: { label: "ClassOfUnicorns", sub: "Startupskola · Ansök senast 15 jan", aria: "ClassOfUnicorns, startupskolan som bygger din startup. Ansök senast 15 januari 2027" },
} as const;

const useCou = () => {
  const { language } = useLanguage();
  const lang = language === "sv" ? "sv" : "en";
  return { c: copy[lang], href: `/${lang}/classofunicorns` };
};

const Mark = ({ size }: { size: "sm" | "lg" }) => (
  <span
    aria-hidden
    className={`grid shrink-0 place-items-center border border-[hsl(var(--accent-edit))]/70 font-display font-bold text-[hsl(var(--accent-edit))] transition-colors duration-300 group-hover:bg-[hsl(var(--accent-edit))] group-hover:text-black ${
      size === "lg" ? "h-8 w-8 text-[11px] tracking-[0.08em]" : "h-[16px] w-[16px] text-[9px] tracking-[0.02em]"
    }`}
  >
    CU
  </span>
);

/** Desktop: full button from xl; a square mark between md and xl, where the header is tighter. */
export const ClassOfUnicornsHeaderLink = () => {
  const { c, href } = useCou();
  return (
    <a
      href={href}
      aria-label={c.aria}
      title={c.label}
      className="group relative flex shrink-0 items-center gap-3 whitespace-nowrap border border-white/25 bg-white/[0.03] p-1.5 xl:pl-2 xl:pr-4 text-white backdrop-blur-sm transition-all duration-300 hover:border-[hsl(var(--accent-edit))] hover:bg-white/[0.06] focus-visible:border-[hsl(var(--accent-edit))] focus-visible:outline-none"
    >
      <Mark size="lg" />
      <span className="hidden flex-col leading-none py-0.5 xl:flex">
        <span className="edit-label text-white">{c.label}</span>
        <span className="mt-[7px] font-mono text-[9px] uppercase tracking-[0.28em] text-[hsl(var(--accent-edit))]/80 transition-colors duration-300 group-hover:text-[hsl(var(--accent-edit))]">
          {c.sub}
        </span>
      </span>
      <ArrowUpRight aria-hidden className="hidden xl:block h-3.5 w-3.5 text-white/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
      <span aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-[hsl(var(--accent-edit))] transition-transform duration-500 group-hover:scale-x-100" />
    </a>
  );
};

/** Mobile: a square mark the height of the TheCreator chip beside it. */
export const ClassOfUnicornsHeaderChip = () => {
  const { c, href } = useCou();
  return (
    <a
      href={href}
      aria-label={c.aria}
      title={c.label}
      className="group grid h-[34px] w-[34px] shrink-0 place-items-center max-[374px]:hidden border border-white/30 text-white transition-colors hover:border-[hsl(var(--accent-edit))] focus-visible:border-[hsl(var(--accent-edit))] focus-visible:outline-none md:hidden"
    >
      <Mark size="sm" />
    </a>
  );
};
