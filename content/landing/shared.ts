/** Links, people, partners and figures that read the same in both languages. */
import type { TeamRole } from "./types";

export const WHATSAPP = "https://wa.me/255743464912?text=Hi";
export const GITHUB = "https://github.com/Tanzania-AI-Community/twiga";
export const SITE = "https://twiga.ai.or.tz";
export const COMMUNITY = "https://ai.or.tz/";
export const GUIDE = "/guide/teachers";
export const SUPPORT_TO = "edgar@ai.or.tz";

export const SOURCES = {
  worldBank:
    "https://documents1.worldbank.org/curated/en/099092523030514417/pdf/P1796070183df100c082d702966387de2ed.pdf",
  tif: "https://www.nbs.go.tz/uploads/statistics/documents/en-1751295876-2024_Tanzania_in_Figure_Engl.pdf",
  nbs: "https://www.nbs.go.tz/uploads/statistics/documents/en-1790933026-Statistical%20Abstract%202025.pdf",
};

/**
 * Where each conditions figure comes from. Shown in the source "i" after the
 * World Bank link, in the order of the five conditions.
 */
export const CONDITION_SOURCES = [
  "figure 8, page 13: government primary schools, 2022, from BEST 2022",
  "page 20: lower secondary pupil-textbook ratios, from BEMIS 2021; budget used in FY2021/22",
  "pages 15\u201316 and 22; the training figure is from the Controller and Auditor General, 2021",
  "pages 22\u201323: the switch from Kiswahili to English, its effect on results, and Standard 7 and Form 2 as exam years; Form 2 results, page 6",
  "page 11: Form 4 national examination (CSEE), 2022",
];
export const MAP_SOURCE =
  "table 12.15, page 115: average students per school, government and non-government secondary schools, from BEST 2025. Pupils per teacher: World Bank, 2023, figure 8, page 13: government primary schools, from BEST 2022";
export const STUDY_SOURCE =
  "Oldensand, <i>Developing a RAG system for automatic question generation: a case study in the Tanzanian education sector</i>, KTH, 2024, chapter 5, pages 38\u201342: three secondary schools in Dar es Salaam, one public and two private";

/** Pupils per teacher in government schools, 2022 (World Bank, 2023, figure 8). */
export const PUPILS_PER_TEACHER: Record<string, number> = {
  Katavi: 94,
  Geita: 82,
  Shinyanga: 78,
  Kigoma: 77,
  Simiyu: 75,
  Arusha: 51,
  Iringa: 50,
  Njombe: 43,
  Kilimanjaro: 37,
};

/**
 * PLACEHOLDER teacher testimonials for layout review only: invented quotes, no names.
 * When the real quotes arrive, replace `voices.quotes` in en.ts and sw.ts and set this to false.
 */
export const PLACEHOLDER_TEACHER_QUOTES = true;
/** Card photos, in the order of `voices.quotes`, with the crop of each. */
export const TEACHER_PHOTOS = [
  { photo: "tv-lab", pos: "55% 80%", w: 1200, h: 937 },
  { photo: "tv-civics", pos: "55% 35%", w: 1074, h: 1200 },
  { photo: "tv-board", pos: "28% 48%", w: 1001, h: 1200 },
];

/** Partners in display order: TIE, Meta and Neon first. */
export const PARTNERS = [
  { file: "tie.png", w: 451, h: 553, alt: "Tanzania Institute of Education", url: "https://www.tie.go.tz/", name: "Tanzania Institute of Education", line: "Tanzania\u2019s national curriculum body.", role: "Curriculum partner, MOU signed" },
  { file: "meta-color.png", w: 230, h: 178, alt: "Meta", url: "https://www.meta.com/", name: "Meta", line: "Llama Impact Grant Innovation Award, 2024.", role: "Grant award winner" },
  { file: "neon-color.png", w: 466, h: 244, alt: "Neon", url: "https://neon.com/", name: "Neon", line: "Database sponsor powering Twiga\u2019s data.", role: "Infrastructure partner" },
  { file: "taic-color.png", w: 720, h: 182, alt: "Tanzania AI Community", url: "https://ai.or.tz/", name: "Tanzania AI Community", line: "The open-source community leading Twiga.", role: "Community partner" },
  { file: "kthais-ink.png", w: 720, h: 143, alt: "KTH AI Society", url: "https://kthais.com/", name: "KTH AI Society", line: "AI society at KTH Royal Institute of Technology.", role: "Development partner" },
  { file: "aaltoai-ink.png", w: 760, h: 170, alt: "Aalto AI Society", url: "https://www.aaltoai.com/", name: "Aalto AI Society", line: "Student-led AI society at Aalto University.", role: "Development partner" },
];

/**
 * The team: GitHub user, name, role and LinkedIn. The first nine drift past as a
 * marquee; Show more opens everyone. Photos are public/landing/team/team-<user lowercased>.jpg.
 */
export const TEAM: { user: string; name: string; role: TeamRole; linkedin: string }[] = [
  { user: "jurmy24", name: "Victor Oldensand", role: "lead", linkedin: "https://www.linkedin.com/in/victor-oldensand/" },
  { user: "EssaMohamedali", name: "Essa Mohamedali", role: "fund", linkedin: "https://www.linkedin.com/in/essa-mohamedali/" },
  { user: "Annagrace1704", name: "Annagrace Malamsha", role: "comms", linkedin: "https://www.linkedin.com/in/annagracem/" },
  { user: "eddiegulay", name: "Eddie Gulay", role: "web", linkedin: "https://www.linkedin.com/in/edgargulay/" },
  { user: "alvaro-mazcu", name: "\u00c1lvaro Mazcu\u00f1\u00e1n Herreros", role: "eng", linkedin: "https://www.linkedin.com/in/alvaro-mazcu-herreros/" },
  { user: "Ben-Temming", name: "Ben Temming", role: "eng", linkedin: "https://www.linkedin.com/in/ben-temming/" },
  { user: "adricalm", name: "Adri\u00e0 Calm", role: "eng", linkedin: "https://www.linkedin.com/in/adria-calm/" },
  { user: "Nuh0804", name: "Nuh Buhero", role: "backend", linkedin: "https://www.linkedin.com/in/nuh-saidi-buhero-3690a2281/" },
  { user: "fredygerman", name: "Fredy Mgimba", role: "fullstack", linkedin: "https://www.linkedin.com/in/fredy-german-mgimba-174081146/" },
  { user: "JohanL01", name: "Johan Liu", role: "engd", linkedin: "https://www.linkedin.com/in/johan-liu-5b8991245/" },
  { user: "Bhargavvvvvv", name: "Bhargav Joshi", role: "eng", linkedin: "https://www.linkedin.com/in/bhargavvjoshii/" },
  { user: "SimonProjekt", name: "Simon", role: "engdata", linkedin: "" },
  { user: "Erikbou", name: "Erik Boustedt", role: "engdata", linkedin: "https://www.linkedin.com/in/erik-boustedt-985625194/" },
  { user: "iamrobzy", name: "Robert Skoglund", role: "techlead", linkedin: "https://www.linkedin.com/in/robert-skoglund-4420a3171/" },
  { user: "MommeAbbas", name: "Mohammed Abbas", role: "eng", linkedin: "https://www.linkedin.com/in/mohammedabbas1/" },
  { user: "wjunwei2001", name: "Wang Junwei", role: "eng", linkedin: "https://www.linkedin.com/in/wang-junwei/" },
  { user: "Silvia-00", name: "Silvia Mosca", role: "engaudio", linkedin: "https://www.linkedin.com/in/silvia-mosca-0920112a0/" },
];
export const TEAM_LEAD_COUNT = 9;

/** Story cards: photo, its widths and the link to the write-up (empty when there is none). */
export const STORIES = [
  { photo: "v-panel", widths: [1600, 2400], size: [2400, 1350], url: "" },
  { photo: "st-indabax", widths: [800, 1280], size: [1280, 720], url: "https://www.linkedin.com/pulse/twiga-ai-largest-event-tanzania-inside-deep-learning-indabax-n1qne/" },
];
