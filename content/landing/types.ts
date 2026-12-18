/**
 * The words of the landing page, one block per section. `en.ts` and `sw.ts` both
 * fill this shape, so a field added here must be written in both languages.
 * Fields marked "HTML" may hold inline links or <br>; every other field is plain text.
 */
export type Lang = "en" | "sw";

export type LandingCopy = {
  lang: Lang;
  meta: { title: string; description: string };
  /** The other language: its URL, its code and its name, for the footer link. */
  other: { href: string; lang: Lang; name: string };
  sendHi: string;
  source: string;
  header: {
    community: string;
    /** The guide link, beside the community link. */
    guide: string;
    joinWhatsApp: string;
    brandAria: string;
    /** The mark's label when it leads to the home page from another page. */
    homeAria: string;
    /** Labels of the left and right link groups. */
    navAria: { left: string; right: string };
  };
  rail: { aria: string; chapter: string; chapters: string[] };
  hero: {
    lines: string[];
    aria: string;
    watch: string;
    videoAlt: string;
    belief: string;
  };
  conditions: {
    title: string;
    lede: string;
    /** Label of the five-step tracker beside the charts. */
    trackerAria: string;
    /** The five conditions, in order; each has a chart in `charts`. */
    items: string[];
    /** What Twiga itself has seen, under the chart of the same index. */
    twiga: Partial<Record<number, string>>;
    twigaSource: string;
    tip: { students: string; pupils: string; none: string };
    mapAria: string;
    mapCall: string;
    mapCaption: string;
    chartTitles: string[];
    standard: string;
    oneEach: string;
    subjects: string[];
    timeline: string[];
    trainingTitle: string;
    trainingSplit: [string, string][];
    years: string[];
    resultsSplit: string[];
    captions: string[];
  };
  film: {
    kicker: string;
    title: string;
    lede: string;
    aria: string;
    play: string;
    playAria: string;
    controls: {
      play: string;
      pause: string;
      seek: string;
      speed: string;
      mute: string;
      unmute: string;
      fs: string;
      resume: string;
      ccon: string;
      ccoff: string;
    };
  };
  offers: {
    title: string;
    slides: { slug: string; poster: number; name: string; title: string }[];
    facts: string[];
    prev: string;
    next: string;
    play: string;
    pause: string;
    seek: string;
  };
  voices: {
    kicker: string;
    title: string;
    quotes: { quote: string; role: string; alt: string }[];
  };
  partners: { title: string };
  team: {
    title: string;
    roles: Record<TeamRole, string>;
    github: string;
    linkedin: string;
    more: string;
    less: string;
  };
  stories: {
    title: string;
    items: {
      kicker: string;
      when: string;
      title: string;
      line: string;
      alt: string;
      more?: string;
    }[];
  };
  faq: {
    kicker: string;
    title: string;
    /** Answers are HTML. */
    items: { q: string; a: string }[];
  };
  quote: { lines: string[]; aria: string };
  support: {
    kind: string;
    kinds: { name: string; line: string }[];
    schoolMessage: string;
    email: string;
    emailExample: string;
    messageExample: string;
    message: string;
    send: string;
    note: string;
    subject: string;
    chooseOne: string;
  };
  /** The conditions page at /gaps: each condition with its photo and source, then the national figures. */
  gaps: {
    pageTitle: string;
    title: string;
    /** Label, fact, what Twiga does about it, photo description; in the order of the photos in Gaps.tsx. */
    rows: [string, string, string, string][];
    factsTitle: string;
    /** Figure (HTML, may hold <small>) and what it counts. */
    facts: [string, string][];
    /** HTML. */
    factsSource: string;
  };
  footer: {
    title: string;
    lede: string;
    qrAlt: string;
    /** HTML. */
    qrText: string;
    joins: { who: string; link: string; href: string; line: string }[];
    copyright: string;
    /** Footer link to the developer guide. */
    devGuide: string;
    top: string;
  };
};

export type TeamRole =
  | "lead"
  | "fund"
  | "comms"
  | "eng"
  | "engd"
  | "engdata"
  | "techlead"
  | "backend"
  | "fullstack"
  | "engaudio"
  | "web";
