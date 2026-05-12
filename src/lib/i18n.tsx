import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "fr" | "en" | "ar";

type Dict = Record<string, string | string[] | Record<string, string>>;

const translations: Record<Lang, Dict> = {
  fr: {
    nav_story: "Story",
    nav_now: "Now",
    nav_stack: "Stack",
    nav_work: "Travaux",
    nav_contact: "Contact",
    nav_cv: "CV",
    cursor_top: "top",
    cursor_read: "lire",
    cursor_now: "now",
    cursor_tools: "outils",
    cursor_see: "voir",
    cursor_hi: "dire bonjour",
    cursor_download: "télécharger",
    cursor_contact: "contact",
    cursor_email: "email",
    cursor_call: "appeler",
    cursor_copy: "copier",
    cursor_details: "détails",
    cursor_cv: "CV.pdf",
    hero_status: "Disponible · Stage PFA · 2026",
    hero_intro:
      "Élève ingénieur en {0}. Je dessine, programme et fiabilise des systèmes — du vérin hydraulique à la chaîne automatisée — avec un faible pour les chiffres qui racontent une histoire.",
    hero_intro_field: "Génie Industriel",
    hero_cta_cv: "Télécharger mon CV",
    hero_cta_contact: "Me contacter",
    hero_loc: "Tanger, MA",
    hero_school: "FSTT — Cycle Ingénieur",
    hero_langs: "AR · FR · EN",
    hero_img: "IMG_2026 · Tanger",
    hero_hello: "hello.",
    badge_text: "OPEN TO WORK · STAGE PFA · 2026 · ",
    marquee: [
      "Génie Industriel",
      "Automatisation",
      "Lean Manufacturing",
      "CAO / FAO",
      "Amélioration Continue",
    ],
    stats: [
      "années en école d'ingénieur",
      "projets techniques livrés",
      "à la centrale Noor 1",
      "langues parlées couramment",
    ],
    stats_suffix_months: " mois",
    story_kicker: "01 — Story",
    story_title_a: "Entre",
    story_title_b: "l'atelier",
    story_title_c: "et le",
    story_title_d: "tableau de bord",
    story_p1_strong: "Tout a commencé à Ouarzazate",
    story_p1: ", un Bac Sciences et Techniques Mécaniques en poche et la conviction que comprendre comment les choses bougent, c'est déjà commencer à les améliorer.",
    story_p2: "À la {0} de Tanger, j'ai d'abord touché à tout — électrique, mécanique — avant de plonger dans le Génie Industriel. Mes terrains de jeu favoris : l'{1}, la {2} et ces moments où une donnée brute devient une décision.",
    story_p2_a: "FSTT",
    story_p2_b: "automatisation",
    story_p2_c: "conception 3D",
    story_p3: "L'été 2024, sous le soleil de la centrale solaire {0}, j'ai fiabilisé les camions DRAKO-15 qui nettoient des kilomètres de miroirs. Plan de maintenance préventive, analyse Excel, observation patiente du système thermo-solaire — l'industrie pour de vrai, avec ses contraintes et ses petites victoires.",
    story_p3_a: "Noor 1",
    story_p4: "Aujourd'hui, je cherche un stage PFA où je pourrai construire, mesurer, recommencer.",
    timeline_kicker: "Parcours",
    timeline_title_a: "Une",
    timeline_title_b: "ligne du temps",
    timeline_title_c: ", pas une liste.",
    now_kicker: "02 — Now",
    now_title: "En ce moment, je…",
    now_items: [
      "prépare mon Projet de Fin d'Année en cycle ingénieur à la FSTT.",
      "approfondis TIA Portal & SCADA sur des chaînes de triage virtuelles.",
      "coordonne le Club Inosphere en tant que chef d'organisation.",
      "lis sur le Lean japonais — Toyota Way, en bonus pédagogique.",
    ],
    contact_kicker: "Pingable",
    contact_mobile: "Permis B · mobile",
    lang_ar_label: "AR",
    lang_ar_value: "Native",
    lang_fren_label: "FR · EN",
    lang_fren_value: "Courant",
    stack_kicker: "03 — Stack",
    stack_title_a: "Mes",
    stack_title_b: "outils",
    stack_title_c: "de tous les jours.",
    stack_blurb:
      "Du capteur à l'indicateur. Une boîte à outils qui couvre la conception, la programmation et la décision.",
    methods_kicker: "Méthodes",
    work_kicker: "04 — Travaux sélectionnés",
    work_title_a: "Quelques projets qui m'ont fait",
    work_title_b: "grandir",
    manifesto_kicker: "Manifeste",
    manifesto:
      "J'aime les systèmes qu'on peut démonter, comprendre, et remonter en mieux. La rigueur d'un schéma Grafcet, la patience d'un PDCA, la satisfaction d'une donnée qui éclaire enfin une décision — c'est ça, mon métier.",
    manifesto_signature: "Rachid, en quelques mots",
    contact_kicker_2: "05 — Disons bonjour",
    contact_title_a: "On",
    contact_title_b: "construit",
    contact_title_c: "quelque chose",
    contact_email: "Écrire un email",
    contact_cv: "Télécharger le CV",
    contact_note: "Réponse rapide en français, anglais ou arabe.",
    footer_left: "© 2026 — Rachid Ait Madi",
    footer_right: "Designed with care · Tanger ↔ partout",
  },
  en: {
    nav_story: "Story",
    nav_now: "Now",
    nav_stack: "Stack",
    nav_work: "Work",
    nav_contact: "Contact",
    nav_cv: "CV",
    cursor_top: "top",
    cursor_read: "read",
    cursor_now: "now",
    cursor_tools: "tools",
    cursor_see: "view",
    cursor_hi: "say hi",
    cursor_download: "download",
    cursor_contact: "contact",
    cursor_email: "email",
    cursor_call: "call",
    cursor_copy: "copy",
    cursor_details: "details",
    cursor_cv: "CV.pdf",
    hero_status: "Available · Final-year internship · 2026",
    hero_intro:
      "Engineering student in {0}. I design, program and stabilize systems — from hydraulic cylinders to automated lines — with a soft spot for numbers that tell a story.",
    hero_intro_field: "Industrial Engineering",
    hero_cta_cv: "Download my CV",
    hero_cta_contact: "Get in touch",
    hero_loc: "Tangier, MA",
    hero_school: "FSTT — Engineering Cycle",
    hero_langs: "AR · FR · EN",
    hero_img: "IMG_2026 · Tangier",
    hero_hello: "hello.",
    badge_text: "OPEN TO WORK · INTERNSHIP · 2026 · ",
    marquee: [
      "Industrial Engineering",
      "Automation",
      "Lean Manufacturing",
      "CAD / CAM",
      "Continuous Improvement",
    ],
    stats: [
      "years at engineering school",
      "technical projects shipped",
      "at the Noor 1 power plant",
      "languages spoken fluently",
    ],
    stats_suffix_months: " months",
    story_kicker: "01 — Story",
    story_title_a: "Between",
    story_title_b: "the workshop",
    story_title_c: "and the",
    story_title_d: "dashboard",
    story_p1_strong: "It all started in Ouarzazate",
    story_p1: ", with a Mechanical Sciences high-school diploma and the belief that understanding how things move is already the first step toward making them better.",
    story_p2: "At {0} in Tangier, I first touched everything — electrical, mechanical — before diving into Industrial Engineering. My favorite playgrounds: {1}, {2}, and those moments when raw data becomes a decision.",
    story_p2_a: "FSTT",
    story_p2_b: "automation",
    story_p2_c: "3D design",
    story_p3: "Summer 2024, under the sun of the {0} solar plant, I improved reliability of the DRAKO-15 trucks that clean kilometres of mirrors. Preventive maintenance plan, Excel analysis, patient observation of the thermo-solar system — industry for real, with its constraints and small wins.",
    story_p3_a: "Noor 1",
    story_p4: "Today, I'm looking for a final-year internship where I can build, measure, and iterate.",
    timeline_kicker: "Journey",
    timeline_title_a: "A",
    timeline_title_b: "timeline",
    timeline_title_c: ", not a list.",
    now_kicker: "02 — Now",
    now_title: "Right now, I'm…",
    now_items: [
      "preparing my final-year project at FSTT engineering school.",
      "going deeper into TIA Portal & SCADA on virtual sorting lines.",
      "coordinating the Inosphere Club as head of organisation.",
      "reading about Japanese Lean — Toyota Way, as a learning bonus.",
    ],
    contact_kicker: "Pingable",
    contact_mobile: "Driving licence · mobile",
    lang_ar_label: "AR",
    lang_ar_value: "Native",
    lang_fren_label: "FR · EN",
    lang_fren_value: "Fluent",
    stack_kicker: "03 — Stack",
    stack_title_a: "My everyday",
    stack_title_b: "tools",
    stack_title_c: ".",
    stack_blurb:
      "From sensor to KPI. A toolbox that covers design, programming and decision-making.",
    methods_kicker: "Methods",
    work_kicker: "04 — Selected work",
    work_title_a: "A few projects that helped me",
    work_title_b: "grow",
    manifesto_kicker: "Manifesto",
    manifesto:
      "I love systems you can take apart, understand, and put back together better. The rigor of a Grafcet diagram, the patience of a PDCA, the joy of a piece of data that finally lights up a decision — that's my craft.",
    manifesto_signature: "Rachid, in a few words",
    contact_kicker_2: "05 — Let's say hi",
    contact_title_a: "Shall we",
    contact_title_b: "build",
    contact_title_c: "something",
    contact_email: "Send an email",
    contact_cv: "Download the CV",
    contact_note: "Quick reply in French, English or Arabic.",
    footer_left: "© 2026 — Rachid Ait Madi",
    footer_right: "Designed with care · Tangier ↔ everywhere",
  },
  ar: {
    nav_story: "القصة",
    nav_now: "الآن",
    nav_stack: "الأدوات",
    nav_work: "الأعمال",
    nav_contact: "تواصل",
    nav_cv: "السيرة",
    cursor_top: "أعلى",
    cursor_read: "اقرأ",
    cursor_now: "الآن",
    cursor_tools: "أدوات",
    cursor_see: "شاهد",
    cursor_hi: "مرحباً",
    cursor_download: "تحميل",
    cursor_contact: "تواصل",
    cursor_email: "بريد",
    cursor_call: "اتصال",
    cursor_copy: "نسخ",
    cursor_details: "تفاصيل",
    cursor_cv: "CV.pdf",
    hero_status: "متاح · تدريب نهاية السنة · 2026",
    hero_intro:
      "طالب مهندس في {0}. أصمّم وأبرمج وأرفع موثوقية الأنظمة — من المكبس الهيدروليكي إلى السلسلة الآلية — مع شغف بالأرقام التي تروي قصة.",
    hero_intro_field: "الهندسة الصناعية",
    hero_cta_cv: "حمّل سيرتي الذاتية",
    hero_cta_contact: "تواصل معي",
    hero_loc: "طنجة، المغرب",
    hero_school: "FSTT — السلك المهندسي",
    hero_langs: "AR · FR · EN",
    hero_img: "IMG_2026 · طنجة",
    hero_hello: "مرحباً.",
    badge_text: "OPEN TO WORK · تدريب · 2026 · ",
    marquee: [
      "الهندسة الصناعية",
      "الأتمتة",
      "Lean Manufacturing",
      "CAO / FAO",
      "التحسين المستمر",
    ],
    stats: [
      "سنوات في مدرسة الهندسة",
      "مشاريع تقنية منجزة",
      "في محطة نور 1",
      "لغات أتحدثها بطلاقة",
    ],
    stats_suffix_months: " أشهر",
    story_kicker: "01 — القصة",
    story_title_a: "بين",
    story_title_b: "الورشة",
    story_title_c: "و",
    story_title_d: "لوحة القيادة",
    story_p1_strong: "كل شيء بدأ في ورزازات",
    story_p1: "، بشهادة باكالوريا في العلوم والتقنيات الميكانيكية وقناعة بأن فهم كيفية حركة الأشياء هو أول خطوة لتحسينها.",
    story_p2: "في {0} بطنجة، جربت كل شيء — كهرباء وميكانيك — قبل الغوص في الهندسة الصناعية. ميادين اللعب المفضلة لدي: {1}، و{2}، وتلك اللحظات حين يتحوّل المعطى الخام إلى قرار.",
    story_p2_a: "FSTT",
    story_p2_b: "الأتمتة",
    story_p2_c: "التصميم ثلاثي الأبعاد",
    story_p3: "صيف 2024، تحت شمس محطة {0} للطاقة الشمسية، رفعت موثوقية شاحنات DRAKO-15 التي تنظف كيلومترات من المرايا. خطة صيانة وقائية، تحليل Excel، ومراقبة صبورة للنظام الحراري الشمسي — الصناعة الحقيقية بقيودها وانتصاراتها الصغيرة.",
    story_p3_a: "نور 1",
    story_p4: "اليوم، أبحث عن تدريب نهاية السنة حيث يمكنني أن أبني وأقيس وأعيد الكرّة.",
    timeline_kicker: "المسار",
    timeline_title_a: "خط",
    timeline_title_b: "زمني",
    timeline_title_c: "، لا قائمة.",
    now_kicker: "02 — الآن",
    now_title: "في هذه اللحظة، أنا…",
    now_items: [
      "أحضّر مشروع نهاية السنة في السلك المهندسي بـ FSTT.",
      "أتعمّق في TIA Portal و SCADA على سلاسل فرز افتراضية.",
      "أنسّق نادي Inosphere بصفتي رئيس التنظيم.",
      "أقرأ عن الـ Lean الياباني — Toyota Way، بونص تعليمي.",
    ],
    contact_kicker: "متاح للتواصل",
    contact_mobile: "رخصة B · متنقّل",
    lang_ar_label: "AR",
    lang_ar_value: "أصلية",
    lang_fren_label: "FR · EN",
    lang_fren_value: "بطلاقة",
    stack_kicker: "03 — الأدوات",
    stack_title_a: "أدواتي",
    stack_title_b: "اليومية",
    stack_title_c: ".",
    stack_blurb:
      "من الحساس إلى المؤشر. صندوق أدوات يغطي التصميم والبرمجة واتخاذ القرار.",
    methods_kicker: "المنهجيات",
    work_kicker: "04 — أعمال مختارة",
    work_title_a: "بعض المشاريع التي ساعدتني على",
    work_title_b: "النمو",
    manifesto_kicker: "البيان",
    manifesto:
      "أحبّ الأنظمة التي يمكن تفكيكها، فهمها، وإعادة تركيبها أفضل. صرامة مخطط Grafcet، صبر دورة PDCA، ومتعة معطى يضيء أخيراً قراراً — هذه هي مهنتي.",
    manifesto_signature: "رشيد، باختصار",
    contact_kicker_2: "05 — لنتعارف",
    contact_title_a: "هل",
    contact_title_b: "نبني",
    contact_title_c: "شيئاً",
    contact_email: "أرسل بريداً",
    contact_cv: "حمّل السيرة",
    contact_note: "ردّ سريع بالفرنسية أو الإنجليزية أو العربية.",
    footer_left: "© 2026 — Rachid Ait Madi",
    footer_right: "صُمّم بعناية · طنجة ↔ في كل مكان",
  },
};

// Timeline entries (translated separately because they're objects)
export const timelineData: Record<Lang, { y: string; t: string; p: string; d: string }[]> = {
  fr: [
    { y: "2021", t: "Bac STM", p: "Ouarzazate", d: "Sciences et Techniques Mécaniques — premiers schémas, premiers vérins." },
    { y: "2021", t: "DEUST GE-GM", p: "FSTT, Tanger", d: "Génie Électrique & Mécanique : la double culture qui change tout." },
    { y: "2024", t: "Stage NOMAC · Noor 1", p: "Ouarzazate", d: "Maintenance préventive sur DRAKO-15. L'industrie à l'échelle du désert." },
    { y: "2024", t: "Cycle Ingénieur GI", p: "FSTT, Tanger", d: "Génie Industriel — Lean, automatisation, supply chain." },
    { y: "2026", t: "Stage PFA", p: "À écrire ensemble", d: "En recherche active. Curieux, dispo, prêt à apprendre." },
  ],
  en: [
    { y: "2021", t: "Mechanical Sciences Diploma", p: "Ouarzazate", d: "First diagrams, first cylinders — the love at first sight." },
    { y: "2021", t: "DEUST EE-ME", p: "FSTT, Tangier", d: "Electrical & Mechanical Engineering: the dual culture that changes everything." },
    { y: "2024", t: "NOMAC Internship · Noor 1", p: "Ouarzazate", d: "Preventive maintenance on DRAKO-15. Industry at the scale of the desert." },
    { y: "2024", t: "Engineering Cycle (Industrial)", p: "FSTT, Tangier", d: "Industrial Engineering — Lean, automation, supply chain." },
    { y: "2026", t: "Final-Year Internship", p: "To be written together", d: "Actively looking. Curious, available, ready to learn." },
  ],
  ar: [
    { y: "2021", t: "باكالوريا STM", p: "ورزازات", d: "العلوم والتقنيات الميكانيكية — أولى الرسوم، أولى المكابس." },
    { y: "2021", t: "DEUST GE-GM", p: "FSTT، طنجة", d: "هندسة كهربائية وميكانيكية: الثقافة المزدوجة التي تغيّر كل شيء." },
    { y: "2024", t: "تدريب NOMAC · نور 1", p: "ورزازات", d: "صيانة وقائية على DRAKO-15. الصناعة على مقاس الصحراء." },
    { y: "2024", t: "السلك المهندسي — هندسة صناعية", p: "FSTT، طنجة", d: "هندسة صناعية — Lean، أتمتة، سلسلة التوريد." },
    { y: "2026", t: "تدريب نهاية السنة", p: "نكتبه معاً", d: "بحث نشط. فضولي، متاح، مستعد للتعلم." },
  ],
};

// Work projects
export const workData: Record<Lang, { t: string; k: string; y: string; d: string }[]> = {
  fr: [
    { t: "Stage PFA — NOMAC · Centrale Noor 1", k: "Maintenance · Excel · Thermo-solaire", y: "2024", d: "Plan de maintenance préventive pour les camions de nettoyage des miroirs DRAKO-15. Analyse de pannes et observation du système CSP." },
    { t: "Chaîne de triage + Carrefour intelligent", k: "TIA Portal · Ladder · SCADA", y: "2024", d: "Conception et programmation Ladder avec interface SCADA et simulation temps réel." },
    { t: "Vérin hydraulique — Échelle de pompier", k: "FluidSIM · Dimensionnement", y: "2023", d: "Modélisation, dimensionnement et simulation d'un système hydraulique pour l'élévation d'une échelle." },
    { t: "Suivi RH dynamique", k: "Excel · VBA · Power Query", y: "2023", d: "Outil d'enregistrement quotidien des heures et salaires avec tableau de bord et macros VBA." },
    { t: "Ascenseur multi-étages", k: "C++ · Logique d'appel", y: "2022", d: "Programmation console d'un ascenseur avec gestion intelligente des appels et déplacements." },
    { t: "Horloge numérique séquentielle", k: "Multisim · Circuits", y: "2022", d: "Horloge digitale stable affichant heures, minutes, secondes à base de circuits séquentiels." },
  ],
  en: [
    { t: "Internship — NOMAC · Noor 1 Plant", k: "Maintenance · Excel · Thermo-solar", y: "2024", d: "Preventive maintenance plan for DRAKO-15 mirror-cleaning trucks. Failure analysis and observation of the CSP system." },
    { t: "Sorting line + Smart intersection", k: "TIA Portal · Ladder · SCADA", y: "2024", d: "Design and Ladder programming with SCADA interface and real-time simulation." },
    { t: "Hydraulic cylinder — Fire ladder", k: "FluidSIM · Sizing", y: "2023", d: "Modelling, sizing and simulation of a hydraulic system to raise a ladder." },
    { t: "Dynamic HR tracker", k: "Excel · VBA · Power Query", y: "2023", d: "Daily hours and salary tracking tool with dashboard and VBA macros." },
    { t: "Multi-floor elevator", k: "C++ · Call logic", y: "2022", d: "Console program of an elevator with smart call and movement handling." },
    { t: "Sequential digital clock", k: "Multisim · Circuits", y: "2022", d: "Stable digital clock showing hours, minutes, seconds using sequential circuits." },
  ],
  ar: [
    { t: "تدريب — NOMAC · محطة نور 1", k: "صيانة · Excel · حراري شمسي", y: "2024", d: "خطة صيانة وقائية لشاحنات تنظيف المرايا DRAKO-15. تحليل الأعطال ومتابعة نظام CSP." },
    { t: "سلسلة فرز + تقاطع ذكي", k: "TIA Portal · Ladder · SCADA", y: "2024", d: "تصميم وبرمجة Ladder مع واجهة SCADA ومحاكاة في الزمن الحقيقي." },
    { t: "مكبس هيدروليكي — سلّم إطفاء", k: "FluidSIM · أبعاد", y: "2023", d: "نمذجة وحساب أبعاد ومحاكاة نظام هيدروليكي لرفع سلّم." },
    { t: "تتبع موارد بشرية ديناميكي", k: "Excel · VBA · Power Query", y: "2023", d: "أداة تسجيل يومي للساعات والأجور مع لوحة قيادة وماكروهات VBA." },
    { t: "مصعد متعدد الطوابق", k: "C++ · منطق النداء", y: "2022", d: "برنامج كونسول لمصعد بإدارة ذكية للنداءات والتنقلات." },
    { t: "ساعة رقمية تسلسلية", k: "Multisim · دوائر", y: "2022", d: "ساعة رقمية مستقرة تعرض الساعات والدقائق والثواني بدوائر تسلسلية." },
  ],
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (key: string) => any; dir: "ltr" | "rtl" };
const LangContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    const stored = (typeof window !== "undefined" && localStorage.getItem("lang")) as Lang | null;
    if (stored && ["fr", "en", "ar"].includes(stored)) setLangState(stored);
  }, []);

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch {}
  };

  const t = (key: string) => translations[lang][key] ?? translations.fr[key] ?? key;
  const dir = lang === "ar" ? "rtl" : "ltr";

  return <LangContext.Provider value={{ lang, setLang, t, dir }}>{children}</LangContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}

export function format(template: string, ...args: string[]) {
  return template.replace(/\{(\d+)\}/g, (_, i) => args[Number(i)] ?? "");
}
