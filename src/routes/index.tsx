import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Mail, Phone, MapPin, ArrowUpRight, Cog, Cpu, Wrench, BarChart3,
  Boxes, Sparkles, GraduationCap, Languages, Sun, Hammer, Download,
} from "lucide-react";
import portrait from "@/assets/rachid-portrait.jpeg";
import { CustomCursor } from "@/components/CustomCursor";
import { Reveal } from "@/components/Reveal";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CountUp } from "@/components/CountUp";
import { Magnetic } from "@/components/Magnetic";
import { LanguageToggle } from "@/components/LanguageToggle";
import { EngineeringBackground } from "@/components/EngineeringBackground";
import { useI18n, format, timelineData, workData } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  component: Index,
});

const stack = [
  { name: "TIA Portal", icon: Cpu },
  { name: "SolidWorks", icon: Boxes },
  { name: "Catia V5", icon: Cog },
  { name: "Ladder / Grafcet", icon: Wrench },
  { name: "SCADA / HMI", icon: BarChart3 },
  { name: "Arduino", icon: Sparkles },
  { name: "C / C++ / R", icon: Hammer },
  { name: "Lean & 6σ", icon: Sun },
];

function Index() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const { t, lang } = useI18n();

  const tArr = (k: string) => t(k) as string[];
  const marquee = tArr("marquee");
  const statsLabels = tArr("stats");
  const nowItems = tArr("now_items");
  const timeline = timelineData[lang];
  const works = workData[lang];

  return (
    <div className="min-h-screen text-foreground antialiased relative">
      <EngineeringBackground />
      <CustomCursor />
      <ScrollProgress />

      {/* NAV */}
      <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-background/60 border-b border-border/60">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-3">
          <a href="#top" className="font-display text-xl font-medium tracking-tight" data-cursor={t("cursor_top") as string}>
            R<span className="text-accent">.</span>AM
          </a>
          <nav className="flex items-center gap-3 md:gap-5 text-sm">
            <a href="#story" data-cursor={t("cursor_read") as string} className="hidden md:inline">{t("nav_story") as string}</a>
            <a href="#now" data-cursor={t("cursor_now") as string} className="hidden md:inline">{t("nav_now") as string}</a>
            <a href="#stack" data-cursor={t("cursor_tools") as string} className="hidden md:inline">{t("nav_stack") as string}</a>
            <a href="#work" data-cursor={t("cursor_see") as string} className="hidden md:inline">{t("nav_work") as string}</a>
            <LanguageToggle />
            <a
              href="/Rachid_AIT_MADI_CV.pdf"
              download
              data-cursor={t("cursor_cv") as string}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border hover:bg-muted transition-colors"
            >
              <Download className="w-3.5 h-3.5" /> {t("nav_cv") as string}
            </a>
            <ThemeToggle />
            <a href="#contact" data-cursor={t("cursor_hi") as string} className="px-4 py-1.5 rounded-full bg-foreground text-background">{t("nav_contact") as string}</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="top" ref={heroRef} className="pt-32 pb-20 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-7 flex flex-col justify-between min-h-[70vh]">
            <div className="font-mono-x text-xs uppercase tracking-[0.25em] text-muted-foreground flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              {t("hero_status") as string}
            </div>

            <div>
              <Reveal>
                <h1 className="font-display font-light leading-[0.92] tracking-[-0.04em] text-[clamp(3.2rem,11vw,11rem)]">
                  Rachid
                  <br />
                  <span className="italic">Ait</span> Madi<span className="text-accent">.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-8 max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed">
                  {(() => {
                    const parts = (t("hero_intro") as string).split("{0}");
                    return (
                      <>
                        {parts[0]}
                        <span className="text-foreground">{t("hero_intro_field") as string}</span>
                        {parts[1]}
                      </>
                    );
                  })()}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.25}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href="/Rachid_AIT_MADI_CV.pdf"
                  download
                  data-cursor={t("cursor_download") as string}
                  className="group inline-flex items-center gap-3 px-6 py-4 rounded-full bg-foreground text-background hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <Download className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                  <span className="font-medium">{t("hero_cta_cv") as string}</span>
                  <span className="font-mono-x text-[10px] uppercase tracking-widest opacity-70">.pdf</span>
                </a>
                <a
                  href="#contact"
                  data-cursor={t("cursor_contact") as string}
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-border hover:bg-muted transition-colors"
                >
                  <span className="font-medium">{t("hero_cta_contact") as string}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.35}>
              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-mono-x">
                <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {t("hero_loc") as string}</span>
                <span className="flex items-center gap-2"><GraduationCap className="w-4 h-4" /> {t("hero_school") as string}</span>
                <span className="flex items-center gap-2"><Languages className="w-4 h-4" /> {t("hero_langs") as string}</span>
              </div>
            </Reveal>
          </div>

          <div className="col-span-12 md:col-span-5 relative">
            <motion.div
              style={{ y: portraitY }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden grain bg-muted"
            >
              <motion.img
                src={portrait}
                alt="Portrait de Rachid Ait Madi"
                style={{ scale: portraitScale }}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-cream">
                <div className="font-mono-x text-[10px] uppercase tracking-widest opacity-80">
                  {t("hero_img") as string}
                </div>
                <div className="font-display italic text-2xl">{t("hero_hello") as string}</div>
              </div>
            </motion.div>

            {/* Floating rotating badge */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="hidden md:block absolute -bottom-10 -left-10 z-10"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="w-32 h-32 rounded-full bg-accent text-accent-foreground drop-shadow-lg"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <path id="circle" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
                  </defs>
                  <text fontSize="9" letterSpacing="2.5" fill="currentColor" style={{ fontFamily: "var(--font-mono)" }}>
                    <textPath href="#circle">{t("badge_text") as string}</textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-display text-3xl">✦</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="py-6 border-y border-border overflow-hidden bg-foreground text-background">
        <div className="flex marquee-track whitespace-nowrap font-display text-5xl md:text-7xl font-light italic">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center gap-10 pr-10 shrink-0">
              {marquee.map((m, i) => (
                <span key={i} className="flex items-center gap-10">
                  <span>{m}</span><span className="text-accent">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-3xl overflow-hidden">
          {[
            { v: 5, s: "+", l: statsLabels[0] },
            { v: 6, s: "", l: statsLabels[1] },
            { v: 2, s: t("stats_suffix_months") as string, l: statsLabels[2] },
            { v: 3, s: "", l: statsLabels[3] },
          ].map((it, i) => (
            <Reveal key={i} delay={i * 0.06} className="bg-background p-8 md:p-10">
              <div className="font-display text-6xl md:text-7xl font-light tracking-tight">
                <CountUp to={it.v} suffix={it.s} />
              </div>
              <div className="mt-3 text-sm text-muted-foreground max-w-[16ch] leading-snug">{it.l}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="py-28 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-6">
          <Reveal className="col-span-12 md:col-span-4">
            <div className="font-mono-x text-xs uppercase tracking-[0.25em] text-muted-foreground">{t("story_kicker") as string}</div>
            <h2 className="mt-4 font-display text-5xl md:text-6xl tracking-tight leading-[1] font-light">
              {t("story_title_a") as string} <span className="italic">{t("story_title_b") as string}</span> {t("story_title_c") as string} <span className="italic">{t("story_title_d") as string}</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 md:col-span-7 md:col-start-6 space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              <span className="text-foreground">{t("story_p1_strong") as string}</span>
              {t("story_p1") as string}
            </p>
            <p>
              {(() => {
                const tpl = t("story_p2") as string;
                const a = t("story_p2_a") as string;
                const b = t("story_p2_b") as string;
                const c = t("story_p2_c") as string;
                const re = /\{(\d+)\}/g;
                const parts: (string | { v: string })[] = [];
                let last = 0; let m: RegExpExecArray | null;
                const subs = [a, b, c];
                while ((m = re.exec(tpl)) !== null) {
                  if (m.index > last) parts.push(tpl.slice(last, m.index));
                  parts.push({ v: subs[Number(m[1])] });
                  last = m.index + m[0].length;
                }
                if (last < tpl.length) parts.push(tpl.slice(last));
                return parts.map((p, i) =>
                  typeof p === "string" ? <span key={i}>{p}</span> : <span key={i} className="text-foreground">{p.v}</span>
                );
              })()}
            </p>
            <p>
              {(() => {
                const tpl = t("story_p3") as string;
                const a = t("story_p3_a") as string;
                const parts = tpl.split("{0}");
                return (
                  <>
                    {parts[0]}
                    <span className="text-foreground">{a}</span>
                    {parts[1]}
                  </>
                );
              })()}
            </p>
            <p className="text-foreground">{t("story_p4") as string}</p>
          </Reveal>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-20 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto">
          <Reveal>
            <div className="font-mono-x text-xs uppercase tracking-[0.25em] text-muted-foreground">{t("timeline_kicker") as string}</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-light tracking-tight">
              {t("timeline_title_a") as string} <span className="italic">{t("timeline_title_b") as string}</span>{t("timeline_title_c") as string}
            </h2>
          </Reveal>
          <div className="mt-14 relative" dir="ltr">
            {/* central line */}
            <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
            {timeline.map((e, i) => {
              const flipped = i % 2 === 1;
              return (
                <Reveal
                  key={i}
                  delay={i * 0.05}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 mb-10 md:mb-14"
                >
                  {/* Year column */}
                  <div className={`pl-10 md:pl-0 ${flipped ? "md:order-2 md:pl-12 md:text-left" : "md:text-right md:pr-12"}`}>
                    <div className="font-display text-5xl md:text-6xl font-light text-accent">{e.y}</div>
                  </div>
                  {/* Content column with circle */}
                  <div className={`pl-10 md:pl-0 relative ${flipped ? "md:order-1 md:pr-12 md:text-right" : "md:pl-12"}`}>
                    {/* Mobile circle on the left line */}
                    <div className="absolute top-2 left-0 w-6 h-6 rounded-full bg-background border-2 border-accent md:hidden" />
                    {/* Desktop circle, perfectly centered on the central line */}
                    <div
                      className={`hidden md:block absolute top-2 w-6 h-6 rounded-full bg-background border-2 border-accent ${
                        flipped ? "right-0 translate-x-[calc(50%+1.5rem)]" : "left-0 -translate-x-[calc(50%+1.5rem)]"
                      }`}
                    />
                    <div className="font-display text-2xl md:text-3xl">{e.t}</div>
                    <div className="font-mono-x text-xs uppercase tracking-widest text-muted-foreground mt-1">{e.p}</div>
                    <p className="mt-3 text-muted-foreground max-w-md md:inline-block">{e.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENTO: NOW + STACK + LANGUAGES + EDU */}
      <section id="now" className="px-6 md:px-10 pb-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-12 grid-rows-[auto] gap-4 md:gap-5">
          {/* NOW */}
          <Reveal className="col-span-12 md:col-span-7 row-span-2 rounded-3xl bg-foreground text-background p-8 md:p-12 grain relative overflow-hidden">
            <div className="font-mono-x text-xs uppercase tracking-[0.25em] opacity-60">{t("now_kicker") as string}</div>
            <h3 className="mt-3 font-display text-4xl md:text-5xl font-light leading-tight">
              {t("now_title") as string}
            </h3>
            <ul className="mt-8 space-y-5 text-lg">
              {nowItems.map((item, i) => (
                <li key={i} className="flex gap-4">
                  <span className="text-accent font-display text-2xl shrink-0">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="absolute -right-10 -bottom-10 text-[14rem] font-display font-light opacity-[0.06] leading-none">2026</div>
          </Reveal>

          {/* CONTACT QUICK */}
          <Reveal delay={0.05} className="col-span-12 md:col-span-5 rounded-3xl bg-secondary p-8 grain">
            <div className="font-mono-x text-xs uppercase tracking-[0.25em] text-foreground/60">{t("contact_kicker") as string}</div>
            <a href="mailto:rachidaitmadi011@gmail.com" data-cursor={t("cursor_copy") as string} className="mt-4 group flex items-center justify-between">
              <span className="font-display text-2xl md:text-3xl break-all">rachidaitmadi011@gmail.com</span>
              <ArrowUpRight className="w-6 h-6 shrink-0 transition-transform group-hover:rotate-45" />
            </a>
            <div className="mt-6 flex flex-col gap-2 text-sm font-mono-x">
              <span className="flex items-center gap-2"><Phone className="w-4 h-4" /> +212 601 737 525</span>
              <span className="flex items-center gap-2"><Mail className="w-4 h-4" /> {t("contact_mobile") as string}</span>
            </div>
          </Reveal>

          {/* LANG */}
          <Reveal delay={0.1} className="col-span-6 md:col-span-2 rounded-3xl bg-card border border-border p-6">
            <div className="font-mono-x text-xs uppercase tracking-widest text-muted-foreground">{t("lang_ar_label") as string}</div>
            <div className="mt-4 font-display text-3xl">{t("lang_ar_value") as string}</div>
          </Reveal>
          <Reveal delay={0.15} className="col-span-6 md:col-span-3 rounded-3xl bg-accent text-accent-foreground p-6">
            <div className="font-mono-x text-xs uppercase tracking-widest opacity-70">{t("lang_fren_label") as string}</div>
            <div className="mt-4 font-display text-3xl">{t("lang_fren_value") as string}</div>
          </Reveal>
        </div>
      </section>

      {/* STACK */}
      <section id="stack" className="py-28 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto">
          <Reveal className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <div className="font-mono-x text-xs uppercase tracking-[0.25em] text-muted-foreground">{t("stack_kicker") as string}</div>
              <h2 className="mt-4 font-display text-5xl md:text-6xl font-light tracking-tight">
                {t("stack_title_a") as string} <span className="italic">{t("stack_title_b") as string}</span> {t("stack_title_c") as string}
              </h2>
            </div>
            <p className="max-w-sm text-muted-foreground">{t("stack_blurb") as string}</p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stack.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.04}>
                <motion.div
                  whileHover={{ y: -6 }}
                  data-cursor={s.name}
                  className="group rounded-2xl border border-border bg-card p-6 h-44 flex flex-col justify-between transition-colors hover:bg-foreground hover:text-background"
                >
                  <s.icon className="w-8 h-8 transition-transform group-hover:scale-110 group-hover:text-accent" strokeWidth={1.4} />
                  <div>
                    <div className="font-display text-xl">{s.name}</div>
                    <div className="font-mono-x text-[10px] uppercase tracking-widest mt-1 opacity-60">
                      0{i + 1}
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-10 rounded-3xl bg-muted p-8 md:p-10">
            <div className="font-mono-x text-xs uppercase tracking-widest text-muted-foreground mb-4">{t("methods_kicker") as string}</div>
            <p className="font-display text-2xl md:text-3xl font-light leading-snug">
              <span className="italic">PDCA</span> · SMED · Kanban · 5S · Ishikawa · QQQOCP ·
              DMAIC · <span className="italic">Cpk</span> · Cp · DPMO
            </p>
          </Reveal>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="py-28 px-6 md:px-10 bg-foreground text-background">
        <div className="max-w-[1400px] mx-auto">
          <Reveal>
            <div className="font-mono-x text-xs uppercase tracking-[0.25em] opacity-60">{t("work_kicker") as string}</div>
            <h2 className="mt-4 font-display text-5xl md:text-7xl font-light tracking-tight max-w-3xl">
              {t("work_title_a") as string} <span className="italic text-accent">{t("work_title_b") as string}</span>.
            </h2>
          </Reveal>

          <div className="mt-16 divide-y divide-background/15 border-y border-background/15">
            {works.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.04}>
                <motion.a
                  href="#contact"
                  data-cursor={t("cursor_details") as string}
                  whileHover="h"
                  initial="r"
                  className="group grid grid-cols-12 gap-4 py-8 items-baseline relative"
                >
                  <div className="col-span-12 md:col-span-1 font-mono-x text-xs opacity-60">0{i + 1}</div>
                  <div className="col-span-12 md:col-span-6">
                    <motion.h3
                      variants={{ r: { x: 0 }, h: { x: 16 } }}
                      transition={{ type: "spring", stiffness: 200, damping: 20 }}
                      className="font-display text-2xl md:text-4xl font-light"
                    >
                      {p.t}
                    </motion.h3>
                    <motion.p
                      variants={{ r: { opacity: 0, height: 0, marginTop: 0 }, h: { opacity: 0.7, height: "auto", marginTop: 12 } }}
                      transition={{ duration: 0.4 }}
                      className="overflow-hidden text-sm md:text-base max-w-xl"
                    >
                      {p.d}
                    </motion.p>
                  </div>
                  <div className="col-span-8 md:col-span-3 font-mono-x text-xs uppercase tracking-widest opacity-70">{p.k}</div>
                  <div className="col-span-4 md:col-span-2 text-right font-display text-xl">{p.y}</div>
                </motion.a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="py-28 px-6 md:px-10 border-y border-border">
        <div className="max-w-[1200px] mx-auto">
          <Reveal>
            <div className="font-mono-x text-xs uppercase tracking-[0.25em] text-muted-foreground">{t("manifesto_kicker") as string}</div>
            <p className="mt-8 font-display text-3xl md:text-5xl font-light leading-[1.15] tracking-tight">
              <span className="text-accent">«</span> {t("manifesto") as string} <span className="text-accent">»</span>
            </p>
            <div className="mt-10 flex items-center gap-4 font-mono-x text-xs uppercase tracking-widest text-muted-foreground">
              <span className="w-12 h-px bg-accent" /> {t("manifesto_signature") as string}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-32 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-6 items-end">
          <Reveal className="col-span-12 md:col-span-8">
            <div className="font-mono-x text-xs uppercase tracking-[0.25em] text-muted-foreground">{t("contact_kicker_2") as string}</div>
            <h2 className="mt-6 font-display text-6xl md:text-[10rem] leading-[0.9] tracking-[-0.04em] font-light">
              {t("contact_title_a") as string} <span className="italic">{t("contact_title_b") as string}</span>
              <br />{t("contact_title_c") as string}<span className="text-accent">?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 md:col-span-4 space-y-4">
            <Magnetic>
              <a
                href="mailto:rachidaitmadi011@gmail.com"
                data-cursor={t("cursor_email") as string}
                className="group flex items-center justify-between rounded-2xl bg-foreground text-background px-6 py-5"
              >
                <span className="font-display text-lg">{t("contact_email") as string}</span>
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:rotate-45" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="/Rachid_AIT_MADI_CV.pdf"
                download
                data-cursor={t("cursor_cv") as string}
                className="group flex items-center justify-between rounded-2xl bg-accent text-accent-foreground px-6 py-5"
              >
                <span className="font-display text-lg">{t("contact_cv") as string}</span>
                <Download className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="tel:+212601737525"
                data-cursor={t("cursor_call") as string}
                className="group flex items-center justify-between rounded-2xl border border-border px-6 py-5"
              >
                <span className="font-display text-lg">+212 601 737 525</span>
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:rotate-45" />
              </a>
            </Magnetic>
            <p className="text-sm text-muted-foreground pt-2">{t("contact_note") as string}</p>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-border px-6 md:px-10 py-8 text-xs font-mono-x uppercase tracking-widest text-muted-foreground flex justify-between flex-wrap gap-3">
        <span>{t("footer_left") as string}</span>
        <span>{t("footer_right") as string}</span>
      </footer>
    </div>
  );
}
