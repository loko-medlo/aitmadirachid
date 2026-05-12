import { motion, AnimatePresence } from "framer-motion";
import { useI18n, type Lang } from "@/lib/i18n";

const langs: Lang[] = ["fr", "en", "ar"];

export function LanguageToggle() {
  const { lang, setLang } = useI18n();

  return (
    <div className="relative inline-flex items-center rounded-full border border-border bg-background/60 backdrop-blur-sm p-0.5 font-mono-x text-[11px] uppercase tracking-widest">
      {langs.map((l) => {
        const active = l === lang;
        return (
          <button
            key={l}
            onClick={() => setLang(l)}
            data-cursor={l}
            className="relative px-2.5 py-1 rounded-full transition-colors"
            aria-label={`Switch to ${l.toUpperCase()}`}
          >
            <AnimatePresence>
              {active && (
                <motion.span
                  layoutId="lang-pill"
                  className="absolute inset-0 rounded-full bg-foreground"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </AnimatePresence>
            <span className={`relative z-10 ${active ? "text-background" : "text-foreground/70"}`}>
              {l}
            </span>
          </button>
        );
      })}
    </div>
  );
}
