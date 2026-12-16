// Shared by the sales page (index.html), the online reader (read.html) and the admin panel (admin.html).
// ===== Settings Adeel Sir can change =====
const PHONE = "9953821875";
const WHATSAPP = "919953821875";
// Shown on the policies page and in footers. Leave address empty to hide that line.
const BUSINESS = {
  owner: "Mohd Adeel Khan",
  supportedBy: "Olife Gold Olive Oil (book sponsor) and M A Products India (content funding)",
  email: "chemhabibs@gmail.com",
  address: "M A Products India, 1310B, Near Bada Chaman Wada, Tilak Bazar, Delhi 110006",
  freeResetsPerYear: 5,   // device resets a year for every student; the admin panel can change it (catalog site.freeResets)
  teacherFreeDays: 30,   // free access a verified teacher gets (admin can change it per request)
  pagesPerDay: 150,     // new book pages one student may open in a day (catalog site.pagesPerDay; 0 = no limit)
  trialPages: 5,        // first pages of every chapter any signed-up student may read (catalog site.trialPages; 0 = none)
  dayPages: 10,         // today's target: pages (catalog site.dayPages)
  dayQs: 5,             // today's target: questions answered (catalog site.dayQs)
  topicCheck: true      // 3 quick questions before the next topic opens (catalog site.topicCheck = false turns it off)
};
// The brand and the lines every footer and booklet shows (all in English).
const BRAND = "Chemophile By Adeel Sir";
const SPONSOR_LINE = "Book sponsored by Olife Gold Olive Oil";
const FUNDED_LINE = "Content funded by M A Products India";
const AUTHOR_LINE = "Mohd Adeel Khan, MSc BEd (JMI) | Ph. 9953821875 | chemophile.in";
const COPYRIGHT_LINE = "© 2026 Mohd Adeel Khan. All rights reserved. Copying or sharing without permission is prohibited.";
// Default price of each chapter in rupees. Key = "class-chapter", e.g. "11-1" is Class 11 Chapter 1.
// Paperback delivery charges are extra. The admin panel (Prices page) can change all of this; its catalog wins.
const PRICES = {
  "11-1": { online: 205, colour: 492, bw: null },
  "11-2": { online: 203, colour: 486, bw: null },
  "11-3": { online: 145, colour: 348, bw: null },
  "11-4": { online: 155, colour: 372, bw: null },
  "11-5": { online: 170, colour: 408, bw: null },
  "11-6": { online: 183, colour: 438, bw: null },
  "11-7": { online: 130, colour: 312, bw: null },
  "11-8": { online: 220, colour: 528, bw: null },
  "11-9": { online: 218, colour: 522, bw: null },
  "12-1": { online: 165, colour: 396, bw: null },
  "12-2": { online: 148, colour: 354, bw: null },
  "12-3": { online: 133, colour: 318, bw: null },
  "12-4": { online: 145, colour: 348, bw: null },
  "12-5": { online: 138, colour: 330, bw: null },
  "12-6": { online: 150, colour: 360, bw: null },
  "12-7": { online: 138, colour: 330, bw: null },
  "12-8": { online: 160, colour: 384, bw: null },
  "12-9": { online: 130, colour: 312, bw: null },
  "12-10": { online: 133, colour: 318, bw: null }
};
// MRP (the crossed-out price) of each chapter, same keys. Empty until the admin sets one.
const MRP = {};
const priceOf = (c, format) => { const v = (PRICES[`${c.cls}-${c.n}`] || {})[format]; return v > 0 ? v : null; };
const mrpOf = (c, format) => { const v = (MRP[`${c.cls}-${c.n}`] || {})[format], p = priceOf(c, format); return v > 0 && p && v > p ? v : null; };
// Ways to buy. "on" decides whether the website offers it.
const FORMATS = {
  online: { on: true, label: "Online book", note: "Log in and read on your phone", days: 365 },
  monthly: { on: false, label: "Monthly (online)", note: "Read online, pay every month", days: 30 },
  colour: { on: true, label: "Paperback (colour)", note: "Printed in colour, delivery extra" },
  bw: { on: false, label: "Paperback (B/W)", note: "Black and white print, delivery extra" },
  single: { on: false, label: "Paperback (Single Colour)", note: "Printed in one ink colour, delivery extra" }
};
const FORMAT_IDS = ["online", "monthly", "colour", "bw", "single"];
const PAPER_IDS = ["colour", "bw", "single"];
// The three editions of every booklet. The cover is the same in all three; only its badge changes.
// Single Colour prints in one ink: Class 9 purple, 10 green, 11 navy, 12 maroon.
const EDITIONS = [
  { id: "colour", name: "Colour Edition", badge: "Colour Edition", note: "The default, made for reading on screens" },
  { id: "bw", name: "B/W Edition", badge: "B/W Edition", note: "Black and white, for printing" },
  { id: "single", name: "Single Colour Edition", badge: "Single Colour", note: "Printed in one ink colour" }
];
const EDITION_INK = { 9: ["purple", "#5b1f78"], 10: ["green", "#0d6b5f"], 11: ["navy", "#22215f"], 12: ["maroon", "#7a1f33"] };
const editionNote = (e, cls) => e.id === "single" && EDITION_INK[cls] ? `Printed in ${EDITION_INK[cls][0]} ink` : e.note;
// "Monthly" is a subscription: its price is for this many days of online reading.
const monthDays = () => +(FORMATS.monthly && FORMATS.monthly.days) || 30;
// A bought online book opens for this many days from the day the ID is made.
const onlineDays = () => +(FORMATS.online && FORMATS.online.days) || 365;
const COMBOS = [];       // { id, name, text, chapters: [keys], price: { online, colour, bw }, mrp: {...}, on }
let OFFER = null;        // { on, text, until: "YYYY-MM-DD" }: a banner on top of the website
const SOON_CHAPTERS = []; // chapters set to "Coming soon" in the catalog, in the same shape as CHAPTERS
let SITE = { videos: [], reviews: [] }; // from the admin panel: YouTube videos and approved student reviews
let REFERRAL = { on: false, days: 30 }; // "refer a friend": a student whose code a new buyer gives gets this many days free
// How to pay, shown on the order form: UPI ID, the name shown while paying, and an optional card/net banking link.
// The admin panel (Books & prices → Payment) can change it.
const DEFAULT_PAY = { upi: "9953821875@ptaxis", payee: "Mohd Adeel Khan", link: "" };
let PAY = DEFAULT_PAY;
// What a class is called. School classes are numbered 1 to 12 ("Class 11"). A university or college book gets
// a number above 100 and its own label from the catalog, e.g. "B.Sc 1st Year".
const CLASS_LABEL = {};
const isUni = cls => +cls > 100;
// Every chapter of a class has a number n, and the number says what kind of chapter it is, so keys stay
// "class-n" (11-1, 11-101…) everywhere: Firebase, links, rules.
//   1–99     the class's Chemistry chapters            "Chapter 1"          (prompt key 11-1)
//   101–199  JEE / NEET special chapters               "JEE/NEET Special 1" (11-S1)
//   201–299  Physics chapters (Class 9 and 10)         "Physics Ch 1"       (9-P1)
//   301–399  Biology chapters (Class 9 and 10)         "Biology Ch 1"       (9-Bio1)
//   401–499  Maths chapters                            "Maths Ch 1"         (11-M1)
//   501–539  Science (one book: Class 9 and 10)        "Science Ch 1"       (9-Sc1)
//   541–579  Social Science (Class 9, new NCERT)       "Social Science Ch 1" (9-SS1)
//   581–599  History, 601–619 Geography, 621–639 Political Science, 641–659 Economics (Class 10 Social Science)
//   701–759  Accountancy, 761–819 Business Studies, 821–879 Economics (Class 11 and 12 Commerce)
//   881–999  subjects the admin adds (catalog.subjects), 40 numbers each, e.g. English "English Ch 1" (9-E1)
//   1000+n   the JEE / NEET extra topics of chapter n, its own PDF   "Chapter 1 · JEE/NEET extra" (11-1X)
const BONUS_FROM = 100, PART_FROM = 1000;
// Each kind: its number range (from), names, prompt key letters, icon, and the heading and line of its shelf.
const KINDS = { chem: { from: 0, label: "Chapter", short: "Ch", key: "", subject: "Chemistry", icon: "🧪", head: "🧪 Chemistry" },
  special: { from: 100, label: "Chemistry Plus", short: "Plus", key: "S", subject: "Chemistry", icon: "🏆", head: "🏆 Chemistry Plus (JEE/NEET special)",
    note: "For JEE Main, JEE Advanced and NEET: advanced concepts, tricks, past-year questions and extra practice. Study them along with this class." },
  phy: { from: 200, label: "Physics Ch", short: "Phy", key: "P", subject: "Physics", icon: "⚡", head: "⚡ Physics", note: "Physics explained in Hinglish with everyday things, with exam answers in English." },
  bio: { from: 300, label: "Biology Ch", short: "Bio", key: "Bio", subject: "Biology", icon: "🧬", head: "🧬 Biology", note: "Biology in simple words, with clear labelled diagrams." },
  maths: { from: 400, label: "Maths Ch", short: "Maths", key: "M", subject: "Maths", icon: "📐", head: "📐 Maths", note: "Maths with every step explained, and solved examples." },
  sci: { from: 500, label: "Science Ch", short: "Sci", key: "Sc", subject: "Science", icon: "🔬", head: "🔬 Science", note: "Science in easy Hinglish: everyday examples, clear diagrams and board answers in English." },
  sst: { from: 540, label: "Social Science Ch", short: "SSt", key: "SS", subject: "Social Science", icon: "🌏", head: "🌏 Social Science", note: "Understanding Society: India and Beyond (new NCERT, Part 1 and Part 2) in easy Hinglish, with maps, timelines and board answers." },
  hist: { from: 580, label: "History Ch", short: "Hist", key: "H", subject: "History", group: "sst", icon: "📜", head: "📜 History", note: "Social Science: History, with timelines, maps and board answers." },
  geo: { from: 600, label: "Geography Ch", short: "Geo", key: "G", subject: "Geography", group: "sst", icon: "🗺️", head: "🗺️ Geography", note: "Social Science: Geography, with map work and board answers." },
  pol: { from: 620, label: "Political Science Ch", short: "Pol Sc", key: "PS", subject: "Political Science", group: "sst", icon: "🏛️", head: "🏛️ Political Science", note: "Social Science: Political Science, explained with simple examples." },
  sstEco: { from: 640, label: "Economics Ch", short: "Eco", key: "SE", subject: "Economics", group: "sst", icon: "📊", head: "📊 Economics", note: "Social Science: Economics, with everyday examples and board answers." },
  acc: { from: 700, label: "Accountancy Ch", short: "Acc", key: "A", subject: "Accountancy", group: "com", icon: "🧾", head: "🧾 Accountancy", note: "Every chapter through real Indian business stories and our running student startup, ZK Chai & Co. Extra CUET and CA Foundation questions." },
  bst: { from: 760, label: "Business Studies Ch", short: "BSt", key: "BS", subject: "Business Studies", group: "com", icon: "💼", head: "💼 Business Studies", note: "Every chapter through real Indian business stories and our running student startup, ZK Chai & Co. Extra CUET and CA Foundation questions." },
  eco: { from: 820, label: "Economics Ch", short: "Eco", key: "E", subject: "Economics", group: "com", icon: "📈", head: "📈 Economics", note: "Every chapter through real Indian business stories and our running student startup, ZK Chai & Co. Extra CUET and CA Foundation questions." } };
// Where the admin's own subjects start (catalog.subjects[].from): 40 numbers each.
const SUBJECT_FROMS = [880, 920, 960];
const BUILT_IN_KINDS = Object.keys(KINDS);
// How many chapter numbers a kind has: up to the next kind's start (Chemistry and the extra booklets: 99).
const kindMax = k => { const f = KINDS[k].from, next = [...Object.values(KINDS).map(K => K.from), ...SUBJECT_FROMS, PART_FROM].filter(x => x > f); return Math.min(f < 100 ? 99 : 999, Math.min(...next) - f - 1); };
// Subjects added by the admin (catalog.subjects: [{ id, name, key, icon, from }]) become kinds too.
function setSubjects(list) {
  Object.keys(KINDS).forEach(k => { if (!BUILT_IN_KINDS.includes(k)) delete KINDS[k]; });
  (list || []).forEach(x => {
    if (!x || !x.id || !SUBJECT_FROMS.includes(+x.from) || KINDS[x.id]) return;
    const name = String(x.name || x.id), icon = x.icon || "📘";
    KINDS[x.id] = { from: +x.from, label: `${name} Ch`, short: name.length > 8 ? String(x.key || name.slice(0, 4)) : name, key: String(x.key || ""), subject: name, icon, head: `${icon} ${name}`, note: `${name} in simple words, the Chemophile way.`, custom: true };
  });
}
const isPart = c => +(c && c.n) >= PART_FROM;
const baseN = n => +n % PART_FROM;
const kindOf = c => { const n = baseN(c && c.n); let best = "chem", from = -1; for (const [k, K] of Object.entries(KINDS)) if (n > K.from && K.from > from) { best = k; from = K.from; } return best; };
const isBonus = c => kindOf(c) === "special";
const numIn = c => baseN(c.n) - KINDS[kindOf(c)].from;
// Only Class 11 and 12 have JEE / NEET. In every other class (9, 10, a university book) the same
// 101–199 chapters are that class's "Bonus" booklets: a bonus chapter, a mock test, a revision sheet.
const isJeeCls = cls => +cls === 11 || +cls === 12;
const isExtraBook = c => kindOf(c) === "special" && c.cls != null && !isJeeCls(c.cls);
// What kind of booklet it is: a chapter booklet, or one of the class's extra booklets. The catalog's "type" wins;
// otherwise it comes from the title. Extra booklets of Class 11 and 12 (101–199) are Chemistry Plus.
const TYPES = {
  chapter: { label: "Chapter booklet", head: "📘 Chapter booklets" },
  qbank: { label: "Question Bank", head: "📝 Question Banks", note: "Chapter-wise questions, with the full solution of every question." },
  oneshot: { label: "One-shot Revision", head: "⚡ One-shot Revision", note: "A whole chapter in one sitting: the night before the exam, or for a quick recap." },
  plus: { label: "Chemistry Plus", head: "🏆 Chemistry Plus (JEE/NEET special)", note: "For JEE Main, JEE Advanced and NEET: advanced concepts, tricks, past-year questions and extra practice. Study them along with this class." },
  volume: { label: "Complete Volume", head: "📚 Complete Volume", note: "Every chapter of the class in one book." },
  mock: { label: "Mock Test Paper", head: "🧪 Mock Test Papers", note: "Full papers in the board pattern, with answers and the marking scheme." },
  quick: { label: "Quick Revision Sheet", head: "🗒️ Quick Revision Sheets", note: "Formulas, facts and key diagrams of a chapter on a page or two." },
  bonus: { label: "Bonus", head: "🎁 Bonus booklets", note: "Extra booklets for this class." }
};
const TYPE_ORDER = ["chapter", "qbank", "oneshot", "plus", "volume", "mock", "quick", "bonus"];
function typeOf(c) {
  if (c && c.type && TYPES[c.type]) return c.type;
  if (isPart(c)) return "chapter";
  const t = String((c && c.title) || "").toLowerCase(), sp = kindOf(c) === "special";
  if (/question[\s-]*bank|\bqb\b|\d+\s*mcqs?\b/.test(t)) return "qbank";
  if (/one[\s-]*shot/.test(t)) return "oneshot";
  if (/\bmock\b/.test(t)) return "mock";
  if (/quick\s*revision|revision\s*sheet/.test(t)) return "quick";
  if (/complete\s*volume/.test(t)) return "volume";
  if (!sp) return "chapter";
  return isJeeCls(c.cls) ? "plus" : "bonus";
}
// Skill Series books name their booklets C1, P2, M3, B1 (Chemistry, Physics, Maths, Biology).
const SKILL_LETTER = { chem: "C", phy: "P", maths: "M", bio: "B" };
const skillNo = c => isSkill(c.cls) && SKILL_LETTER[kindOf(c)] ? `${SKILL_LETTER[kindOf(c)]}${numIn(c)}` : "";
// An extra booklet: the 101–199 ones, or one in a subject's numbers whose type is not a chapter (a question bank at 11-10).
const extraLike = c => !isPart(c) && (kindOf(c) === "special" || typeOf(c) !== "chapter");
const kindLabel = (c, short) => extraLike(c) ? TYPES[typeOf(c)].label : KINDS[kindOf(c)][short ? "short" : "label"];
// The number shown after the label. Chemistry Plus keeps its own number (11-S3 is Chemistry Plus 3); the other
// extra booklets count within their type (Mock Test Paper 1, 2 …), and one of a kind has no number.
function noIn(c) {
  if (!extraLike(c) || typeOf(c) === "plus") return String(numIn(c));
  const ty = typeOf(c), same = [...CHAPTERS, ...SOON_CHAPTERS].filter(x => +x.cls === +c.cls && extraLike(x) && typeOf(x) === ty).map(x => +x.n).sort((a, b) => a - b);
  const i = same.indexOf(+c.n);
  return i < 0 ? String(numIn(c)) : same.length > 1 ? String(i + 1) : "";
}
const chNo = c => skillNo(c) ? `Skill ${skillNo(c)}` : `${kindLabel(c)}${noIn(c) ? " " + noIn(c) : ""}${isPart(c) ? " · JEE/NEET extra" : ""}`;
const chShort = c => skillNo(c) || `${kindLabel(c, true)}${noIn(c) ? " " + noIn(c) : ""}${isPart(c) ? " extra" : ""}`;
// The subject of a booklet and the brand line it carries: Chemistry booklets say only "Chemophile By Adeel Sir";
// every other subject says "Physics (By Adeel Sir's Team)" and so on. An extra booklet's subject comes from its title.
// An extra booklet's subject (question bank, one-shot, mock test …): the one the admin chose (c.subject), else read
// from its name. Several science subjects → "Science" (every science stream sees it); several Commerce subjects →
// "Commerce" (both Commerce streams); Biology without Maths → "PCB", Maths without Biology → "PCM". No subject in the name → Chemistry.
const EXTRA_SUBJECTS = ["Chemistry", "Physics", "Biology", "Maths", "Science", "PCB", "PCM", "Accountancy", "Business Studies", "Economics", "Commerce", "Social Science", "English"];
function subjFromText(text, cls) {
  const t = String(text || "").toLowerCase();
  let hit = [[/chem/, "Chemistry"], [/physi|\bphy\b/, "Physics"], [/\bbio/, "Biology"], [/\bmath/, "Maths"], [/accountan|\bacc\b/, "Accountancy"],
    [/business\s*stud|\bbst\b/, "Business Studies"], [/econom/, "Economics"], [/histor|geograph|politic|social\s*sci|\bsst\b/, "Social Science"],
    [/english/, "English"], [/commerce/, "Commerce"]].filter(([r]) => r.test(t)).map(([, x]) => x);
  if (+cls <= 10) hit = hit.map(x => x === "Economics" ? "Social Science" : x);
  hit = [...new Set(hit)];
  if (!hit.length && /\bpcb\b|\bneet\b/.test(t)) return "PCB";
  if (!hit.length && /\bpcm\b|\bjee\b/.test(t)) return "PCM";
  if (!hit.length) return /science/.test(t.replace(/social\s*science/g, "")) ? "Science" : "";
  if (hit.length === 1) return hit[0];
  if (hit.every(x => ["Chemistry", "Physics", "Biology", "Maths"].includes(x))) return hit.includes("Biology") === hit.includes("Maths") ? "Science" : hit.includes("Biology") ? "PCB" : "PCM";
  if (hit.every(x => ["Accountancy", "Business Studies", "Economics", "Commerce"].includes(x))) return "Commerce";
  return hit[0];
}
function subjectOf(c) {
  const k = kindOf(c), K = KINDS[k];
  if (k === "special") return EXTRA_SUBJECTS.includes(c && c.subject) ? c.subject : subjFromText(c && c.title, c && c.cls) || "Chemistry";
  return K.group === "sst" ? "Social Science" : K.subject;
}
const brandLine = c => subjectOf(c) === "Chemistry" ? BRAND : `${subjectOf(c)} (By Adeel Sir's Team)`;
// Maths, Social Science and Commerce pages never mention JEE or NEET.
// Class 11 and 12 streams. A student of Class 11 or 12 sees only the booklets of their stream's subjects
// (and of the skill books); Class 9 and 10, teachers and parents see everything.
const STREAMS = {
  pcm: { label: "Science: PCM", short: "PCM", note: "Physics, Chemistry, Maths", sci: true, subjects: ["Chemistry", "Physics", "Maths", "Science", "PCM", "English"] },
  pcb: { label: "Science: PCB", short: "PCB", note: "Physics, Chemistry, Biology", sci: true, subjects: ["Chemistry", "Physics", "Biology", "Science", "PCB", "English"] },
  pcmb: { label: "Science: PCMB", short: "PCMB", note: "Physics, Chemistry, Maths, Biology", sci: true, subjects: ["Chemistry", "Physics", "Maths", "Biology", "Science", "PCB", "PCM", "English"] },
  "com-m": { label: "Commerce with Maths", short: "Commerce + Maths", note: "Accountancy, Business Studies, Economics, Maths", subjects: ["Accountancy", "Business Studies", "Economics", "Maths", "Commerce", "English"] },
  com: { label: "Commerce without Maths", short: "Commerce", note: "Accountancy, Business Studies, Economics", subjects: ["Accountancy", "Business Studies", "Economics", "Commerce", "English"] }
};
// Classes and subjects the admin hid from the website (catalog.hide: "11" hides Class 11, "12:Physics" hides
// Class 12 Physics). Hidden booklets are not shown or sold; a student who already bought one still reads it.
const HIDE = new Set();
const hideKey = (cls, subject) => subject ? `${+cls}:${subject}` : String(+cls);
const isHiddenCls = cls => HIDE.has(hideKey(cls));
const isHidden = c => !!c && (isHiddenCls(c.cls) || HIDE.has(hideKey(c.cls, subjectOf(c))));
const hasStream = cls => +cls === 11 || +cls === 12;
const inStream = (c, s) => !STREAMS[s] || !c || !(hasStream(c.cls) || isSkill(c.cls)) || STREAMS[s].subjects.includes(subjectOf(c));
// Social Science and Commerce booklets are made by Adeel Sir's team.
const TEAM_NOTE = "By Adeel Sir's Team";
const isTeamKind = k => !!KINDS[k] && (k === "sst" || KINDS[k].group === "sst" || KINDS[k].group === "com");
// Final edition booklets (catalog chapter.final): the syllabus they follow and what every one of them has.
const SYLLABUS_LABEL = "CBSE 2026-27 + NCERT reprint 2026-27";
function finalFeatures(c) {
  if (!c || !c.final) return [];
  const sb = subjectOf(c), sst = ["Social Science", "History", "Geography", "Political Science"].includes(sb) || (sb === "Economics" && +c.cls <= 10);
  return ["🧠 Memory tricks", "📱 Gen Z examples", "🔗 Logic chains", "⚖️ Confusion tables", "❌ Myth vs ✅ fact",
    sst ? "📝 CBSE 2026-27 pattern questions (80 marks = 4 sections × 20)" : "📝 CBSE 2026-27 board-pattern questions",
    "🗺️ Mind map", "🌙 \"Raat ko 5 minute\" card", ...(sb === "Geography" ? ["📍 CBSE map items on the Survey of India outline map"] : [])];
}
const finalBadge = c => c && c.final && subjectOf(c) === "Accountancy" ? "Every NCERT exercise solved with full working" : "";
// "(not in CBSE 2026-27)" written after a topic or question: shown as a small grey label. Takes HTML, gives HTML.
const sylTag = html => String(html == null ? "" : html).replace(/\(\s*not\s+in\s+CBSE\s+2026-27\s*\)/gi,
  '<span class="syl-out" style="display:inline-block;font-size:.72em;font-weight:600;line-height:1.5;color:#7d7f8f;background:rgba(125,127,143,.14);border-radius:6px;padding:0 6px;white-space:nowrap;vertical-align:middle">not in CBSE 2026-27</span>');
const noJeeNeet = c => ["Maths", "Social Science", "Accountancy", "Business Studies", "Economics", "History", "Geography", "Political Science"].includes(subjectOf(c));
// "Chemophile Part 1 (for 11th Class)": the book's name, with "Chemophile" in front exactly once.
// A university book keeps its own name ("Organic Chemistry Inspired by Clayden").
const bookName = cls => { const b = String(PART[cls] || clsName(cls)); return isUni(cls) || /^chemophile\b/i.test(b) ? b : `Chemophile ${b}`; };
const bookPart = cls => String(PART[cls] || clsName(cls)).replace(/^chemophile\s+/i, "");
// Chapters in reading order: by kind and number, with a chapter's extra topics right after it.
const orderN = c => baseN(c.n) * 2 + (isPart(c) ? 1 : 0);
const parentKey = k => { const [c, n] = String(k).split("-"); return +n >= PART_FROM ? `${c}-${+n % PART_FROM}` : null; };
// "11-1", "11-S1" (or the older 11-B1), "9-P2", "9-Bio3", "11-M1", "11-1X" → the chapter key; and back again.
// The letters are each kind's key (B and J also mean the special chapters).
function parseKey(text) {
  const m = String(text).match(/(\d+)\s*[-–.:]\s*([a-z]{1,6})?\s*(\d+)\s*(x|extra)?(?![a-z0-9])/i);
  if (!m) return null;
  const letters = (m[2] || "").toLowerCase(), alias = { b: "s", j: "s" };
  const K = letters ? Object.values(KINDS).find(x => x.key && x.key.toLowerCase() === (alias[letters] || letters)) : KINDS.chem;
  if (!K) return null;
  const from = K.from, n = +m[3] < 100 || from ? from + +m[3] : +m[3];
  return `${+m[1]}-${n + (m[4] ? PART_FROM : 0)}`;
}
const keyText = k => { const [cl, n] = String(k).split("-"), c = { cls: +cl, n: +n }, K = KINDS[kindOf(c)]; return `${cl}-${isExtraBook(c) ? "B" : K.key}${numIn(c)}${isPart(c) ? "X" : ""}`; };
const clsName = cls => CLASS_LABEL[cls] || (isUni(cls) ? "University book" : `Class ${cls}`);
// Skill books: one book for students of many classes (catalog books[].for = [9, 10, 11, 12]), numbered from 101
// like a university book. A Class 10 student sees the skill books made for Class 10 next to their own chapters.
const SKILL = {};
const isSkill = cls => !!SKILL[+cls];
const skillsFor = k => Object.keys(SKILL).map(Number).filter(s => SKILL[s].includes(+k));
const withSkills = list => [...new Set([...list.map(Number), ...list.flatMap(skillsFor)])];
// "Class 9 to 12" for a run of classes, "Class 9, 11 and 12" otherwise.
const forText = s => { const f = [...(SKILL[+s] || [])].sort((a, b) => a - b); if (!f.length) return "";
  return f.length > 2 && f[f.length - 1] - f[0] === f.length - 1 ? `Class ${f[0]} to ${f[f.length - 1]}` : `Class ${f.slice(0, -1).join(", ")}${f.length > 1 ? " and " + f[f.length - 1] : f[0]}`; };

// Chapters still being written. Each shows as "Coming soon" with { cls, n, title, tag, f } (f = formula drawn on its cover).
const UPCOMING = [];
const PART = { 11: "Part 1 (for 11th Class)", 12: "Part 2 (for 12th Class)" };

// Available chapters (all Class 11 for now). Topic sub-lists are "name page · name page", as on each booklet's contents page.
const CHAPTERS = [
  { n: 1, title: "Some Basic Concepts of Chemistry", tag: "Ek chammach cheeni mein kitne molecules? Hinglish mein seekho",
    pages: 82, fig: 41, solved: 94, practice: "90+", qr: "5 QR simulations",
    topics: [
      ["Chemistry aur matter", "Section 1.1, 1.2", 4, "Chemistry kyun zaroori hai 5 · Matter ki teen states 6 · Mixture, element aur compound 7 · Practice: pehchaano aur classify karo 8"],
      ["Properties aur measurement", "Section 1.3", 10, "Physical/chemical properties aur SI units 11 · SI prefixes + Exercises 1.14, 1.15 12 · Mass, weight aur volume 13 · Density aur temperature 14 · Practice: units + Exercise 1.13 15"],
      ["Uncertainty in measurement", "Section 1.4", 17, "Scientific notation + Exercise 1.18 18 · Precision aur accuracy 19 · Significant figures + Exercises 1.16, 1.19 20 · Calculations aur rounding + Exercises 1.20, 1.31 21 · Dimensional analysis + Exercises 1.21(b), 1.22, 1.27 22"],
      ["Laws of chemical combination", "Section 1.5", 24, "Conservation of mass aur definite proportions 25 · Multiple proportions + Exercise 1.21(a) 26 · Gay Lussac aur Avogadro + Exercise 1.26 27 · Practice: laws ke numericals 28"],
      ["Dalton theory aur atomic masses", "Section 1.6, 1.7", 30, "Dalton's atomic theory 31 · Atomic mass aur amu 32 · Average atomic mass + Exercises 1.9, 1.32 33 · Molecular mass, formula mass + Problem 1.1, Exercise 1.1 34 · Practice: masses ke numericals 35"],
      ["Mole concept", "Section 1.8", 37, "Mole aur Avogadro constant 38 · Molar mass aur mole ka bridge 39 · Mole ke numericals + Exercise 1.30 40 · Exercises 1.10, 1.28, 1.33 41 · Practice: mole bridge 42"],
      ["Percentage composition aur formulas", "Section 1.9", 44, "Mass percent + Exercise 1.2 45 · Empirical aur molecular formula 46 · Problem 1.2 + Exercises 1.3, 1.8 47 · Combustion data se formula + Exercise 1.34 48 · Practice + Exercise 1.7 49"],
      ["Stoichiometry", "Section 1.10", 51, "Balanced equation ka matlab 52 · Equation balance karna 53 · Mass-mass calculations + Problems 1.3, 1.4 54 · Exercises 1.4(i), 1.36 + mass-volume 55 · Practice: stoichiometry 56"],
      ["Limiting reagent", "Section 1.10.1", 58, "Limiting reagent kya hai + Exercise 1.23 59 · NCERT Problem 1.5 60 · Exercises 1.4(ii), (iii) aur 1.24 61 · Practice: limiting reagent 62"],
      ["Reactions in solutions", "Section 1.10.2", 64, "Solution aur concentration ke 4 tareeke 65 · Mass per cent aur ppm 66 · Mole fraction 67 · Molarity (Problem 1.7, Exercise 1.5) 68 · Dilution aur Exercises 1.12, 1.25 69 · Molality (Problem 1.8) + temperature effect 70 · Exercises 1.6, 1.11, 1.29, 1.35 71 · Practice: solutions 72"],
      ["Revision", "Complete chapter", 74, "Mole map: ek nazar mein 75 · Formula sheet + rules 76 · Fact sheet: poora chapter ek page par 77 · Top 12 mistakes + exam ke favourite questions 78 · Final test, Part A: 16 MCQs 79 · Final test, Part B aur C + scorecard 80 · Answer key + tumhara certificate 81"]
    ] },
  { n: 2, title: "Structure of Atom", tag: "Atom ki complete story: Hinglish mein, visuals ke saath",
    pages: 81, fig: 88, solved: 27, practice: "130+", qr: "5 QR simulations",
    topics: [
      ["Atom ke andar kya hai?", "Section 2.1", 4, "Kya atom sach mein indivisible hai? 5 · Cathode rays: electron ki discovery 6 · Thomson ne e/m measure kiya 7 · Oil drop experiment: electron ka charge 8 · Proton aur neutron 9 · Ek nazar mein + quick check 10"],
      ["Thomson se Rutherford tak", "Section 2.2", 11, "Thomson ka watermelon model 12 · Gold foil experiment: setup 13 · Observations aur conclusions 14 · Atom kitna empty hai? 15 · Rutherford ka nuclear model 16 · Atom ki ID: Z aur A 17 · Isotopes aur isobars 18 · Rutherford model ke drawbacks 19 · Ek nazar mein + quick check 20"],
      ["Light ka double role", "Section 2.3.1, 2.3.2", 21, "Light ek wave hai 22 · Wavelength, frequency aur speed 23 · Electromagnetic spectrum 24 · c = νλ ke numericals 25 · Black-body radiation 26 · Planck ka quantum: energy ke packets 27 · Photoelectric effect: observations 28 · Einstein ka explanation: photon 29 · Photon ke numericals 30 · Dual behaviour + quick check 31"],
      ["Atom ka fingerprint", "Section 2.3.3", 32, "White light aur continuous spectrum 33 · Emission aur absorption spectra 34 · Har element ka apna fingerprint 35 · Hydrogen ka spectrum: 5 series 36 · Rydberg formula ke numericals 37 · Ek nazar mein + quick check 38"],
      ["Bohr model", "Section 2.4", 39, "Bohr ke 4 postulates 40 · Orbit ka radius aur energy 41 · Hydrogen jaise ions: He<sup>+</sup>, Li<sup>2+</sup> 42 · Hydrogen line spectrum ka explanation 43 · Transition ke numericals 44 · Bohr model ki limitations 45 · Ek nazar mein + quick check 46"],
      ["Quantum ki taraf", "Section 2.5", 47, "de Broglie: electron bhi wave hai 48 · de Broglie ke numericals 49 · Heisenberg ka uncertainty principle 50 · Uncertainty numericals; Bohr model kyun fail hua 51 · Ek nazar mein + quick check 52"],
      ["Orbitals aur quantum numbers", "Section 2.6.1, 2.6.2", 53, "Quantum mechanics: path nahi, probability 54 · Orbit aur orbital mein difference 55 · Electron ka address: n aur l 56 · Room aur bed: m<sub>l</sub> aur m<sub>s</sub> 57 · Quantum numbers ki practice 58 · s orbitals: spherical 59 · p orbitals: dumbbell 60 · d orbitals: cloverleaf 61 · Nodes ka hisaab 62 · Ek nazar mein + quick check 63"],
      ["Electron filling", "Section 2.6.3 to 2.6.6", 64, "Orbitals ki energy: hydrogen vs multi-electron atoms 65 · Shielding aur effective nuclear charge 66 · (n + l) rule aur Aufbau principle 67 · Pauli aur Hund: filling ke rules 68 · Configuration likhna: H se Ar tak 69 · K se Zn tak; Cr aur Cu ka twist 70 · Configuration ki practice 71 · Ek nazar mein + quick check 72"],
      ["Revision", "Complete chapter", 73, "Paanch models, ek table mein 74 · Formula sheet aur constants 75 · Kisne kya kiya 76 · Top 12 mistakes + exam ke favourite questions 77 · Final test, Part A: 16 MCQs 78 · Final test, Part B aur C + scorecard 79 · Answer key + tumhara certificate 80"]
    ] },
  { n: 3, title: "Classification of Elements and Periodicity in Properties", short: "Classification of Elements", tag: "Periodic table ki complete story: Hinglish mein, visuals ke saath",
    pages: 58, fig: 39, solved: 15, practice: "100+", qr: "2 QR links",
    topics: [
      ["Classify kyun? Early attempts", "Section 3.1, 3.2", 4, "Classify kyun karna pada? 5 · Dobereiner ke triads aur Chancourtois 6 · Newlands ka law of octaves; Lothar Meyer 7 · Ek nazar mein + quick check 8"],
      ["Mendeleev ki periodic table", "Section 3.2", 9, "Mendeleev ka periodic law 10 · Gaps aur predictions 11 · Merits aur limitations 12 · Ek nazar mein + quick check 13"],
      ["Modern periodic table", "Section 3.3, 3.4", 14, "Moseley aur modern periodic law 15 · Long form periodic table 16 · Periods aur groups 17 · 100 se upar wale elements ke naam 18 · Ek nazar mein + quick check 19"],
      ["Configuration aur s, p, d, f blocks", "Section 3.5, 3.6", 20, "Configuration se period aur group 21 · s, p, d aur f blocks 22 · Z se period, group aur block nikaalo 23 · Metals, non-metals aur metalloids 24 · Ek nazar mein + quick check 25"],
      ["Atomic aur ionic radius", "Section 3.7.1 (a, b)", 26, "Radius kaise measure karte hain? 27 · Period aur group mein radius 28 · Cation aur anion ka size 29 · Isoelectronic species 30 · Ek nazar mein + quick check 31"],
      ["Ionization enthalpy", "Section 3.7.1 (c)", 32, "Definition aur successive ionization 33 · Δ<sub>i</sub>H ka graph: peaks aur minima 34 · Period aur group mein trend; affecting factors 35 · Be > B aur N > O: do irregularities 36 · Ek nazar mein + quick check 37"],
      ["Electron gain enthalpy aur electronegativity", "Section 3.7.1 (d, e)", 38, "Electron gain enthalpy: definition aur sign 39 · Δ<sub>eg</sub>H trend; Cl kyun F se aage 40 · Electronegativity 41 · Teeno mein difference + trends ka map 42 · Ek nazar mein + quick check 43"],
      ["Chemical properties ke trends", "Section 3.7.2, 3.7.3", 44, "Valence ka periodic trend 45 · Formula predict karo; oxidation state 46 · Second period ka anomalous behaviour; diagonal relationship 47 · Reactivity aur oxides ka nature 48 · Ek nazar mein + quick check 49"],
      ["Revision", "Complete chapter", 50, "Saare trends ek table mein 51 · Fact sheet: poora chapter ek page par 52 · Kisne kya kiya + element riddles 53 · Top 12 mistakes + exam ke favourite questions 54 · Final test, Part A: 16 MCQs 55 · Final test, Part B aur C + scorecard 56 · Answer key + tumhara certificate 57"]
    ] },
  { n: 4, title: "Chemical Bonding and Molecular Structure", short: "Chemical Bonding", tag: "Atoms dosti kyun karte hain? Hinglish mein, 3D visuals ke saath",
    pages: 62, fig: 55, solved: 16, practice: "110+", qr: "2 QR simulations",
    topics: [
      ["Bond kyun banta hai? Lewis approach", "Section 4.1", 4, "Kössel-Lewis approach aur Lewis symbols 5 · Covalent bond: electrons ki sharing 6 · Lewis structure banane ke steps 7 · Formal charge 8 · Octet rule ki limitations 9 · Ek nazar mein + quick check 10"],
      ["Ionic bond aur lattice enthalpy", "Section 4.2", 11, "Ionic bond kaise banta hai 12 · Ionic bond kab banta hai: energy ka hisaab 13 · Lattice enthalpy aur NaCl crystal 14 · Ek nazar mein + quick check 15"],
      ["Bond parameters aur resonance", "Section 4.3.1 to 4.3.5", 16, "Bond length, covalent aur van der Waals radius 17 · Bond angle aur bond enthalpy 18 · Bond order aur uska relation 19 · Resonance: O<sub>3</sub> ka case 20 · CO<sub>3</sub><sup>2−</sup> aur CO<sub>2</sub> ki resonance 21 · Ek nazar mein + quick check 22"],
      ["Polarity aur dipole moment", "Section 4.3.6", 23, "Polar bond aur dipole moment 24 · Shape aur net dipole: vector sum 25 · Ionic bond ka covalent character: Fajans' rules 26 · Ek nazar mein + quick check 27"],
      ["VSEPR theory: molecules ki shape", "Section 4.4", 28, "VSEPR ke postulates aur repulsion order 29 · Shapes bina lone pair ke (AB<sub>2</sub> se AB<sub>6</sub>) 30 · Shapes jab lone pairs bhi hon 31 · Bond angle distortion aur lone pair ki position 32 · Shape predict karne ke steps + practice 33 · Ek nazar mein + quick check 34"],
      ["Valence bond theory aur hybridisation", "Section 4.5, 4.6", 35, "VBT: H<sub>2</sub> molecule kaise banta hai 36 · Orbital overlap; σ aur π bonds 37 · Hybridisation kyun aur kya 38 · sp, sp<sup>2</sup>, sp<sup>3</sup>: BeCl<sub>2</sub>, BCl<sub>3</sub>, CH<sub>4</sub> 39 · NH<sub>3</sub>, H<sub>2</sub>O aur C<sub>2</sub>H<sub>6</sub> mein sp<sup>3</sup> 40 · C<sub>2</sub>H<sub>4</sub> (sp<sup>2</sup>) aur C<sub>2</sub>H<sub>2</sub> (sp): π bonds 41 · d orbitals ke saath: sp<sup>3</sup>d, sp<sup>3</sup>d<sup>2</sup> 42 · Ek nazar mein + quick check 43"],
      ["Molecular orbital theory", "Section 4.7, 4.8", 44, "MOT ke features aur LCAO 45 · Combination ki conditions aur σ, π MOs 46 · Bond order, stability aur magnetism 47 · C<sub>2</sub>, N<sub>2</sub>, O<sub>2</sub>: configuration aur O<sub>2</sub> ka magnetism 48 · Ek nazar mein + quick check 49"],
      ["Hydrogen bonding", "Section 4.9", 50, "Hydrogen bond kya hai aur kyun banta hai 51 · Intermolecular aur intramolecular H-bond 52 · Effects: boiling point aur barf ka tairna 53 · Ek nazar mein + quick check 54"],
      ["Revision", "Complete chapter", 55, "Chaar theories + shapes ka master chart 56 · Fact sheet: poora chapter ek page par 57 · Top 12 mistakes + exam ke favourite questions 58 · Final test, Part A: 16 MCQs 59 · Final test, Part B aur C + scorecard 60 · Answer key + tumhara certificate 61"]
    ] },
  { n: 5, title: "Thermodynamics", extra: "+ Gas laws (bonus)", tag: "Energy ka hisaab-kitaab: heat, work aur spontaneity, Hinglish mein",
    pages: 68, fig: 47, solved: 43, practice: "140+", qr: "2 QR simulations",
    topics: [
      ["Gases: pV = nRT (bonus)", "Bonus: gaseous state", 4, "Gas ke 4 variables aur units 5 · Boyle's law: p aur V 6 · Charles' aur Gay-Lussac's law 7 · Avogadro's law aur ideal gas equation 8 · pV = nRT ke uses: combined law, density 9 · Dalton's law of partial pressures 10 · Kinetic theory aur real gases (JEE) 11 · Ek nazar mein + quick check 12"],
      ["Thermodynamics ki language", "Section 5.1.1 to 5.1.3", 13, "System, surroundings aur system ke types 14 · State of system aur state functions 15 · Thermodynamic processes 16 · Extensive aur intensive properties 17 · Ek nazar mein + quick check 18"],
      ["Internal energy aur first law", "Section 5.1.4", 19, "Internal energy kya hai 20 · Work aur heat se ΔU: U state function kyun 21 · First law aur sign convention 22 · NCERT Problem 5.1 + sign practice 23 · Ek nazar mein + quick check 24"],
      ["Work: pressure-volume work", "Section 5.2.1", 25, "w = −p<sub>ex</sub>ΔV: derivation aur sign 26 · Reversible aur irreversible process 27 · Free expansion, isothermal work: NCERT 5.2 to 5.4 28 · Kaun sa path zyada work deta hai? 29 · Ek nazar mein + quick check 30"],
      ["Enthalpy, heat capacity aur calorimetry", "Section 5.2.2, 5.3", 31, "Enthalpy: H = U + pV aur ΔH = q<sub>p</sub> 32 · ΔH = ΔU + Δn<sub>g</sub>RT 33 · Heat capacity aur specific heat 34 · C<sub>p</sub>, C<sub>V</sub> aur C<sub>p</sub> − C<sub>V</sub> = R 35 · Bomb calorimeter se ΔU 36 · Coffee-cup calorimeter se ΔH 37 · Ek nazar mein + quick check 38"],
      ["Reaction enthalpy aur Hess's law", "Section 5.4", 39, "Reaction enthalpy aur standard state 40 · Phase transformations: fusion, vaporisation, sublimation 41 · Standard enthalpy of formation 42 · Thermochemical equations 43 · Hess's law of constant heat summation 44 · Hess's law practice: benzene ka Δ<sub>f</sub>H 45 · Ek nazar mein + quick check 46"],
      ["Enthalpy ke alag-alag types", "Section 5.5", 47, "Standard enthalpy of combustion 48 · Atomization aur bond enthalpy 49 · Bond enthalpies se Δ<sub>r</sub>H 50 · Lattice enthalpy: Born-Haber cycle 51 · Enthalpy of solution aur dilution 52 · Ek nazar mein + quick check 53"],
      ["Spontaneity: entropy aur Gibbs energy", "Section 5.6, 5.7", 54, "Spontaneous process: kya ΔH kaafi hai? 55 · Entropy aur ΔS = q<sub>rev</sub>/T 56 · Second law, third law aur ΔS<sub>total</sub> 57 · Gibbs energy: ΔG = ΔH − TΔS 58 · Gibbs energy aur equilibrium: ΔG° aur K 59 · Ek nazar mein + quick check 60"],
      ["Revision", "Complete chapter", 61, "Formula sheet + sign convention chart 62 · Fact sheet: poora chapter ek page par 63 · Top 12 mistakes + exam ke favourite questions 64 · Final test, Part A: 16 MCQs 65 · Final test, Part B aur C + scorecard 66 · Answer key + tumhara certificate 67"]
    ] },
  { n: 6, title: "Equilibrium", tag: "Aage bhi, peeche bhi, phir bhi balanced: K, pH aur Ksp, Hinglish mein",
    pages: 73, fig: 42, solved: 36, practice: "130+", qr: "4 QR simulations",
    topics: [
      ["Physical equilibrium", "Section 6.1", 4, "Dynamic equilibrium ka matlab 5 · Solid ⇌ liquid: normal melting point 6 · Liquid ⇌ vapour: vapour pressure 7 · Solid ⇌ vapour aur saturated solution 8 · Gases in liquids: Henry's law + Table 6.1 9 · Ek nazar mein + quick check 10"],
      ["Chemical equilibrium aur K<sub>c</sub> ka law", "Section 6.2, 6.3", 11, "Chemical equilibrium: rate graph aur D<sub>2</sub> proof 12 · Dono taraf se same equilibrium + student activity 13 · Law of chemical equilibrium: K<sub>c</sub> 14 · K<sub>c</sub> likhna + reverse/multiply rules 15 · Ek nazar mein + quick check 16"],
      ["Homogeneous, heterogeneous aur K<sub>p</sub>", "Section 6.4, 6.5", 17, "Homogeneous equilibria + Problem 6.3 18 · K<sub>p</sub> aur K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup> 19 · K ki units + K<sub>c</sub> ↔ K<sub>p</sub> practice 20 · Heterogeneous equilibria + Problem 6.6 21 · Ek nazar mein + quick check 22"],
      ["K ka use: Q, ICE table aur ΔG", "Section 6.6, 6.7", 23, "K se extent of reaction 24 · Reaction quotient Q: direction 25 · ICE table method + Problem 6.4 26 · ICE table: Problems 6.8 aur 6.9 27 · K, Q aur Gibbs energy: ΔG° = −RT ln K 28 · Ek nazar mein + quick check 29"],
      ["Le Chatelier's principle", "Section 6.8", 30, "Principle + concentration ka effect 31 · Pressure aur inert gas ka effect 32 · Temperature: sirf yahi K badalta hai 33 · Catalyst + Haber aur contact process 34 · Le Chatelier master table + practice 35 · Ek nazar mein + quick check 36"],
      ["Ionic equilibrium: acids aur bases", "Section 6.9, 6.10", 37, "Strong aur weak electrolytes 38 · Acids, bases aur Arrhenius concept 39 · Brønsted–Lowry: conjugate pairs 40 · Lewis acids aur bases 41 · Ek nazar mein + quick check 42"],
      ["Water, pH, K<sub>a</sub> aur K<sub>b</sub>", "Section 6.11.1 to 6.11.7", 43, "Strong/weak acids aur K<sub>w</sub> 44 · pH scale + ghar ka indicator 45 · pH problems: 6.16, 6.17 + strong bases 46 · Weak acids: K<sub>a</sub>, pK<sub>a</sub> aur Table 6.6 47 · Weak acid problems: 6.18 to 6.20 48 · Weak bases: K<sub>b</sub> + Problem 6.21 49 · K<sub>a</sub> × K<sub>b</sub> = K<sub>w</sub> + Problem 6.23 50 · Polybasic acids + acid strength factors 51 · Ek nazar mein + quick check 52"],
      ["Common ion, hydrolysis aur buffer", "Section 6.11.8, 6.11.9, 6.12", 53, "Common ion effect 54 · Salt hydrolysis: acidic, basic ya neutral 55 · Hydrolysis: pH calculation + Problem 6.25 56 · Buffer solutions: kya aur kaise 57 · Henderson equation + Problems 6.22, 6.24 58 · Ek nazar mein + quick check 59"],
      ["Solubility product (K<sub>sp</sub>)", "Section 6.13", 60, "Solubility categories aur K<sub>sp</sub> expression 61 · K<sub>sp</sub> ↔ solubility: Problems 6.26, 6.27 62 · Precipitate kab banega: Q vs K<sub>sp</sub> 63 · Common ion + pH ka solubility par effect 64 · Ek nazar mein + quick check 65"],
      ["Revision", "Complete chapter", 66, "Formula sheet + Le Chatelier chart 67 · Fact sheet: poora chapter ek page par 68 · Top 12 mistakes + exam ke favourite questions 69 · Final test, Part A: 16 MCQs 70 · Final test, Part B aur C + scorecard 71 · Answer key + tumhara certificate 72"]
    ] },
  { n: 7, title: "Redox Reactions", tag: "Electrons ka len-den: oxidation number, balancing aur cells, Hinglish mein",
    pages: 52, fig: 38, solved: 18, practice: "90+", qr: "1 QR simulation",
    topics: [
      ["Redox ka classical idea", "Section 7.1", 4, "Oxidation: oxygen jodna, hydrogen hatana 5 · Reduction aur redox: dono saath 6 · Oxidising aur reducing agent + Problem 7.1 7 · Redox hamari zindagi mein + ghar ki activity 8 · Ek nazar mein + quick check 9"],
      ["Electron transfer aur metal competition", "Section 7.2, 7.2.1", 10, "Electron transfer + Problem 7.2 11 · Zn strip in Cu<sup>2+</sup> solution (Fig. 7.1) 12 · Cu + Ag<sup>+</sup> (Fig. 7.2) aur Zn > Cu > Ag 13 · Ek nazar mein + quick check 14"],
      ["Oxidation number", "Section 7.3", 15, "Partial transfer aur ON ki definition 16 · ON ke 6 rules 17 · ON calculate karna: solved + practice 18 · Highest ON aur Stock notation (Problem 7.3) 19 · ON se redox pehchaano (Problem 7.4) 20 · Fractional ON: average ka khel 21 · Ek nazar mein + quick check 22"],
      ["Redox reactions ke types", "Section 7.3.1", 23, "Combination aur decomposition 24 · Metal displacement + activity series 25 · Hydrogen aur halogen displacement 26 · Disproportionation + Problem 7.5 27 · Problems 7.6, 7.7 + mixed practice 28 · Ek nazar mein + quick check 29"],
      ["Redox equations balance karna", "Section 7.3.2", 30, "Balance kya-kya karna hai + medium 31 · ON method + Problem 7.8 (acidic) 32 · ON method: basic medium (Problem 7.9) + Cu + HNO<sub>3</sub> 33 · Half reaction method: 7 steps 34 · Half method in basic medium (Problem 7.10) 35 · Aur practice + QR simulation 36 · Ek nazar mein + quick check 37"],
      ["Titrations aur electrode processes", "Section 7.3.3, 7.3.4, 7.4", 38, "Redox titrations: KMnO<sub>4</sub>, dichromate, iodometry 39 · ON ki limitations + ghar par iodine test 40 · Daniell cell (Fig. 7.3) aur salt bridge 41 · Electrode potential aur SHE 42 · Table 7.1: oxidising/reducing power + feasibility 43 · Ek nazar mein + quick check 44"],
      ["Revision", "Complete chapter", 45, "Rules sheet + oxidants aur reductants 46 · Fact sheet: poora chapter ek page par 47 · Top 12 mistakes + exam ke favourite questions 48 · Final test, Part A: 16 MCQs 49 · Final test, Part B aur C + scorecard 50 · Answer key + tumhara certificate 51"]
    ] },
  { n: 8, title: "Organic Chemistry: Some Basic Principles and Techniques", short: "Organic Chemistry: Basic Principles", tag: "Structures, naming, mechanism aur lab techniques: Hinglish mein",
    pages: 88, fig: 78, solved: 31, practice: "120+", qr: "2 QR simulations",
    topics: [
      ["Organic chemistry aur carbon ki tetravalence", "Section 8.1, 8.2", 4, "Organic chemistry aur vital force theory 5 · Tetravalence aur hybridisation: sp<sup>3</sup>, sp<sup>2</sup>, sp 6 · s-character ka asar + Problem 8.3 7 · σ aur π bonds + Problem 8.1 8 · Practice: Problem 8.2 + balloons wali activity 9"],
      ["Structure likhne ke tarike", "Section 8.3", 11, "Complete aur condensed formula 12 · Bond-line formula: padhna aur banana 13 · Practice: Problems 8.4, 8.5 + formula badlo 14 · 3D: wedge-dash aur molecular models 15"],
      ["Classification aur functional groups", "Section 8.4", 17, "Classification: chain, ring aur heterocyclic 18 · Aromatic aur heterocyclic compounds 19 · Functional groups: 15 groups ki table 20 · Functional groups hamari zindagi mein 21 · Homologous series 22"],
      ["IUPAC naming: alkanes", "Section 8.5.1, 8.5.2", 24, "Common naam vs IUPAC + word roots 25 · Alkyl groups: iso, sec, tert, neo 26 · Rules 1-3: chain, numbering, alphabetical 27 · Rules 4-7: di/tri, tie, complex groups 28 · Problem 8.7 + naam banane ke 4 steps 29 · Cycloalkanes ke naam 30"],
      ["IUPAC naming: functional groups aur benzene", "Section 8.5.3, 8.5.4", 32, "Suffix aur prefix: functional groups ke naam 33 · Priority order: principal functional group 34 · Problem 8.8: structure se naam 35 · Problem 8.9: naam se structure 36 · Benzene derivatives: o, m, p aur numbering 37 · Problem 8.10 + practice 38"],
      ["Isomerism", "Section 8.6", 40, "Isomerism ke types + chain isomers 41 · Position, functional isomers aur metamerism 42 · Stereoisomerism: cis-trans aur optical 43 · Practice: isomers count karo + pehchaano 44"],
      ["Reaction mechanism ki basics", "Section 8.7.1 to 8.7.3", 46, "Substrate, reagent aur mechanism 47 · Bond fission: homolytic vs heterolytic + Problem 8.11 48 · Carbocation, carbanion, free radical: stability 49 · Nucleophile aur electrophile + Problems 8.12, 8.13 50 · Curved arrows: electron movement 51"],
      ["Electronic effects aur reaction types", "Section 8.7.4 to 8.7.10", 53, "Inductive effect + Problems 8.14, 8.15 54 · Inductive effect ka use: acidity aur stability 55 · Resonance structures + Problem 8.16 56 · Resonance structures ki stability + Problems 8.17, 8.18 57 · Resonance effect: +R aur −R 58 · Electromeric effect: +E aur −E 59 · Hyperconjugation + Problem 8.19 60 · Organic reactions ke chaar types 61"],
      ["Purification ke methods", "Section 8.8", 63, "Sublimation aur crystallisation 64 · Distillation: simple 65 · Fractional aur reduced pressure distillation 66 · Steam distillation aur differential extraction 67 · Chromatography: column, TLC, paper 68 · Colourless spots, R<sub>f</sub> numerical + ghar par chromatography 69 · Kaunsa method kab? + NCERT exercises 70"],
      ["Qualitative aur quantitative analysis", "Section 8.9, 8.10", 72, "C, H detection + Lassaigne fusion 73 · Lassaigne: N aur S ke tests 74 · Halogens aur phosphorus ke tests 75 · Liebig method: % C, % H + Problem 8.20 76 · Dumas method: % N + Problem 8.21 77 · Kjeldahl method + Problem 8.22 78 · Carius: halogen aur S + Problems 8.23, 8.24; P aur O 79"],
      ["Revision", "Complete chapter", 81, "Rules sheet: har topic ka formula 82 · Fact sheet: poora chapter ek page par 83 · Top 12 mistakes + exam ke favourite questions 84 · Final test, Part A: 16 MCQs 85 · Final test, Part B aur C + scorecard 86 · Answer key + tumhara certificate 87"]
    ] },
  { n: 9, title: "Hydrocarbons", tag: "Petrol se polythene tak: carbon aur hydrogen ki poori family, Hinglish mein",
    pages: 87, fig: 71, solved: 53, practice: "100+", qr: "2 QR simulations",
    topics: [
      ["Hydrocarbons ka parivaar", "Section 9.1", 4, "Classification aur general formulas 5 · Fuels, uses aur pollution 6 · Practice: formula se family pehchaano 7"],
      ["Alkanes: naam, isomers aur banana", "Section 9.2.1, 9.2.2", 9, "Structure, isomers aur 1°/2°/3°/4° carbon 10 · Problem 9.1: C<sub>6</sub>H<sub>14</sub> ke isomers 11 · Problem 9.2: C<sub>5</sub>H<sub>11</sub> groups aur alcohols 12 · Problems 9.3, 9.4, 9.5: naam ↔ structure 13 · Banana: hydrogenation, Zn/HCl, Wurtz reaction 14 · Banana: decarboxylation, Kolbe + Problem 9.6 15"],
      ["Alkanes ki properties", "Section 9.2.3", 17, "Physical properties: b.p., branching, solubility 18 · Substitution: halogenation 19 · Free radical mechanism + Exercise 9.1 20 · Combustion aur controlled oxidation 21 · Isomerisation, aromatisation, steam, pyrolysis 22 · Practice: properties ke questions 23"],
      ["Conformations", "Section 9.2.4", 25, "Conformations kya hain: eclipsed, staggered 26 · Sawhorse aur Newman projections 27 · Stability, torsional strain, energy graph 28 · Practice: projections draw karo 29"],
      ["Alkenes: structure, naam, isomerism", "Section 9.3.1 to 9.3.3", 31, "Double bond ki structure 32 · IUPAC naam + Problem 9.7 33 · σ aur π bonds ginna + Problem 9.8 34 · Structural isomers + Problem 9.9 35 · Geometrical (cis-trans) isomerism 36 · Problems 9.10, 9.11 + Exercise 9.9 37"],
      ["Alkenes banana", "Section 9.3.4", 39, "Alkynes se: Lindlar aur Na/liquid NH<sub>3</sub> 40 · Alkyl halides se: dehydrohalogenation 41 · Vicinal dihalides aur alcohols se 42 · Practice: kaunsa reagent + Exercise 9.21 43"],
      ["Alkenes ki reactions", "Section 9.3.5", 45, "Physical properties, H<sub>2</sub> aur halogens ka addition 46 · HX ka addition: Markovnikov rule 47 · Peroxide effect + Problem 9.12, Exercise 9.16 48 · H<sub>2</sub>SO<sub>4</sub> aur paani ka addition 49 · Oxidation: Baeyer reagent, acidic KMnO<sub>4</sub> 50 · Ozonolysis: double bond ki jagah 51 · Ozonolysis puzzles: Exercises 9.4 to 9.7 52 · Polymerisation 53"],
      ["Alkynes", "Section 9.4", 55, "Naam, isomers + Problem 9.13 56 · Triple bond ki structure 57 · Banana: calcium carbide, vicinal dihalides 58 · Acidic character + Exercise 9.18 59 · Addition: H<sub>2</sub>, halogens, HX 60 · Water addition, polymerisation, summary 61"],
      ["Benzene: structure aur aromaticity", "Section 9.5.1 to 9.5.4", 63, "Arenes: naam aur isomers 64 · Benzene ki structure + Exercise 9.17 65 · Aromaticity: Hückel rule + Exercises 9.10 to 9.12 66 · Benzene banana + Problem 9.14, Exercise 9.20 67 · Physical properties, combustion + Exercise 9.8 68"],
      ["Benzene ki reactions", "Section 9.5.5, 9.5.6, 9.6", 70, "Electrophilic substitution: mechanism + Exercise 9.19 71 · Nitration aur halogenation 72 · Sulphonation aur Friedel-Crafts + Exercise 9.24 73 · Addition reactions aur combustion 74 · Directive influence: o/p aur m 75 · Conversions: Exercises 9.13, 9.22, 9.23 76 · Carcinogenicity aur toxicity 77"],
      ["Revision", "Complete chapter", 79, "Conversions map: ek nazar mein 80 · Reagent sheet + rules 81 · Fact sheet: poora chapter ek page par 82 · Top 12 mistakes + exam ke favourite questions 83 · Final test, Part A: 16 MCQs 84 · Final test, Part B aur C + scorecard 85 · Answer key + tumhara certificate 86"]
    ] }
];
CHAPTERS.forEach(c => { c.cls = 11; });

// Class 12 (Part 2), from each booklet's contents page.
const CLASS_12 = [
  { n: 1, title: "Solutions", tag: "Solute ke particles, poore solution ka khel", pages: 66, fig: 26, solved: 74, practice: "90+", qr: "1 QR simulation",
    topics: [
      ["Solutions aur concentration", "Section 1.1, 1.2", 4, "Solution kya hai + 9 types 5 · Mass %, volume %, mass by volume % aur ppm 6 · Mole fraction, molarity, molality + Examples 1.1 se 1.3 7 · Intext Questions 1.1 se 1.5 8 · Exercises 1.4, 1.5, 1.7, 1.8 9 · Exercises 1.6, 1.9, 1.26, 1.28, 1.29, 1.30 10 · Practice: concentration 11"],
      ["Solubility aur Henry's law", "Section 1.3", 13, "Solid ki solubility, like dissolves like 14 · Gas ki solubility aur Henry's law 15 · Henry's law numericals: Example 1.4, Intext 1.6, 1.7, Exercise 1.13 16 · Henry's law ke applications + temperature ka asar 17 · Exercises 1.23, 1.24, 1.25, 1.27, 1.35, 1.39 18"],
      ["Vapour pressure aur Raoult's law", "Section 1.4.1, 1.4.2", 20, "Vapour pressure aur Raoult's law (liquid + liquid) 21 · Example 1.5 aur Intext 1.8 22 · Raoult = Henry ka special case; solid wale solutions 23 · Exercises 1.16, 1.36, 1.38 24"],
      ["Ideal aur non-ideal solutions", "Section 1.5", 26, "Ideal vs non-ideal solutions 27 · Positive aur negative deviation (Exercise 1.14) 28 · Azeotropes + Exercise 1.10 29 · Exercises 1.37 (graph) aur 1.10 30"],
      ["Colligative properties: vapour pressure ka lowering", "Section 1.4.3, 1.6.1", 32, "Colligative properties + RLVP ka formula 33 · Example 1.6, Intext 1.9, Exercise 1.34 34 · Exercises 1.15, 1.17, 1.18, 1.19 35"],
      ["Elevation of boiling point", "Section 1.6.2", 37, "ΔTb = Kb m, graph aur Table 1.3 38 · Examples 1.7, 1.8 aur Intext 1.10 39 · Practice: boiling point elevation 40"],
      ["Depression of freezing point", "Section 1.6.3", 42, "ΔTf = Kf m aur graph (Fig. 1.8) 43 · Examples 1.9, 1.10 aur Intext 1.11 44 · Exercises 1.20, 1.21 + antifreeze 45"],
      ["Osmosis aur osmotic pressure", "Section 1.6.4, 1.6.5", 47, "Osmosis aur π = CRT 48 · Isotonic solutions aur reverse osmosis 49 · Example 1.11, Intext 1.12, Exercise 1.22 50"],
      ["Abnormal molar masses aur van't Hoff factor", "Section 1.7", 52, "Abnormal molar mass aur i (Table 1.4) 53 · Degree of dissociation/association + Examples 1.12, 1.13 54 · Exercises 1.31, 1.32, 1.33 55 · Exercises 1.40, 1.41 + practice 56"],
      ["Revision", "Complete chapter", 58, "Formula sheet: poora chapter 59 · Fact sheet: poora chapter ek page par 60 · Top 12 mistakes + exam ke favourite questions 61 · Board pattern test: Section A (MCQ + Assertion-Reason) 62 · Board pattern test: Sections B aur C 63 · Board pattern test: Sections D, E + scorecard 64 · Answer key + tumhara certificate 65"]
    ] },
  { n: 2, title: "Electrochemistry", tag: "Electrons ka safar: chemistry se bijli", pages: 59, fig: 35, solved: 39, practice: "100+", qr: "1 QR simulation",
    topics: [
      ["Electrochemical cells aur galvanic cell", "Section 2.1, 2.2", 4, "Electrochemistry aur do tarah ke cells 5 · Daniell cell aur salt bridge 6 · External potential: galvanic se electrolytic 7 · Cell potential aur cell notation (Exercise 2.3) 8"],
      ["Electrode potential, SHE aur electrochemical series", "Section 2.2.1", 10, "Standard hydrogen electrode (SHE) 11 · Table 2.1: electrochemical series 12 · Table 2.1 ke use (Intext 2.2, 2.3; Exercises 2.1, 2.2) 13 · Feasibility: Exercise 2.17 + JEE extra 14"],
      ["Nernst equation", "Section 2.3", 16, "Nernst equation: electrode aur cell 17 · Example 2.1, Intext 2.4, 2.5 18 · Exercise 2.5: chaar cells ka emf 19"],
      ["Cell potential, equilibrium constant aur Gibbs energy", "Section 2.3.1, 2.3.2", 21, "Equilibrium constant (Example 2.2) 22 · Gibbs energy (Example 2.3, Intext 2.6) 23 · Exercises 2.4, 2.6 24"],
      ["Conductance: conductivity aur molar conductivity", "Section 2.4, 2.4.1", 26, "R, ρ, G, κ aur do tarah ka conductance 27 · Conductivity cell, cell constant, Wheatstone bridge 28 · Molar conductivity (Examples 2.4, 2.5) 29 · Exercises 2.8, 2.9 + practice 30"],
      ["Concentration ka effect aur Kohlrausch's law", "Section 2.4.2", 32, "κ ghatta, Λm badhta (Intext 2.7, Exercise 2.7) 33 · Strong electrolytes (Example 2.6) 34 · Kohlrausch's law (Examples 2.7, 2.8; Intext 2.8) 35 · Weak electrolytes: α aur Ka (Example 2.9, Intext 2.9, Exercise 2.11) 36 · Exercise 2.10: NaCl ka graph 37"],
      ["Electrolysis aur Faraday's laws", "Section 2.5", 39, "Electrolytic cell aur Faraday's laws (Example 2.10) 40 · Kitne Faraday? (Intext 2.10, 2.12; Exercises 2.12–2.14) 41 · Exercises 2.15, 2.16 (cells in series) 42 · Products of electrolysis (Exercise 2.18, Intext 2.11) 43"],
      ["Batteries, fuel cells aur corrosion", "Section 2.6, 2.7, 2.8", 45, "Primary batteries: dry cell, mercury cell 46 · Secondary batteries: lead storage, Ni-Cd (Intext 2.13) 47 · Fuel cells aur hydrogen economy (Intext 2.14) 48 · Corrosion aur rusting (Intext 2.15) 49"],
      ["Revision", "Complete chapter", 51, "Formula sheet: poora chapter 52 · Fact sheet: poora chapter ek page par 53 · Top 12 mistakes + exam ke favourite questions 54 · Board pattern test: Section A (MCQ + Assertion-Reason) 55 · Board pattern test: Sections B aur C 56 · Board pattern test: Sections D, E + scorecard 57 · Answer key + tumhara certificate 58"]
    ] },
  { n: 3, title: "Chemical Kinetics", tag: "Reaction kitni tez? Kyun? Kaise tez karein?", pages: 53, fig: 23, solved: 48, practice: "80+", qr: "1 QR simulation",
    topics: [
      ["Rate of a chemical reaction", "Section 3.1", 4, "Average aur instantaneous rate 5 · Example 3.1 aur Intext 3.1 6 · Stoichiometry ke saath rate (Example 3.2, Intext 3.2) 7"],
      ["Rate law, rate constant aur order", "Section 3.2, 3.2.1 to 3.2.3", 9, "Factors, rate law aur rate constant 10 · Order aur k ki units (Examples 3.3, 3.4; Intext 3.3, 3.4) 11 · Exercises 3.1, 3.2, 3.4, 3.5 12 · Concentration badlo, rate kitna? (Exercises 3.6, 3.9) 13 · Initial rate method (Exercises 3.10 to 3.12) 14"],
      ["Molecularity aur reaction mechanism", "Section 3.2.4", 16, "Molecularity aur complex reactions 17 · Mechanism aur rate determining step 18 · Order vs molecularity 19"],
      ["Zero order reactions", "Section 3.3, 3.3.1", 21, "Zero order: derivation, graphs, examples 22 · Zero order: half-life aur numericals (Exercise 3.3) 23"],
      ["First order reactions aur half-life", "Section 3.3.2, 3.3.3", 25, "First order: derivation, graphs, examples 26 · First order numericals (Examples 3.5, 3.6; Intext 3.5) 27 · Half-life (Examples 3.7, 3.8; Intext 3.6; Exercises 3.13, 3.16, 3.18) 28 · Exercises 3.14, 3.17, 3.19, 3.24, 3.25 29 · Exercises 3.15, 3.20, 3.21 (data aur pressure) 30 · Pseudo first order (Example 3.9, Exercise 3.8) 31"],
      ["Temperature ka effect aur Arrhenius equation", "Section 3.4", 33, "Temperature, Arrhenius equation, activation energy 34 · Maxwell–Boltzmann aur ln k vs 1/T (Intext 3.7) 35 · Do temperatures ka formula (Examples 3.10, 3.11; Intext 3.8, 3.9; Exercise 3.30) 36 · Exercises 3.23, 3.26, 3.27, 3.28 37 · Exercises 3.22, 3.29 (graph aur two-temperature) 38"],
      ["Catalyst aur collision theory", "Section 3.4.1, 3.5", 40, "Effect of catalyst 41 · Catalyst roz ki zindagi mein + numerical 42 · Collision theory aur orientation 43"],
      ["Revision", "Complete chapter", 45, "Formula sheet: poora chapter 46 · Fact sheet: poora chapter ek page par 47 · Top 12 mistakes + exam ke favourite questions 48 · Board pattern test: Section A (MCQ + Assertion-Reason) 49 · Board pattern test: Sections B aur C 50 · Board pattern test: Sections D, E + scorecard 51 · Answer key + tumhara certificate 52"]
    ] },
  { n: 4, title: "The d- and f-Block Elements", short: "d- and f-Block Elements", tag: "Rang, chumbak aur catalyst: d-block ka jaadu", pages: 58, fig: 29, solved: 41, practice: "90+", qr: "",
    topics: [
      ["Position aur electronic configuration", "Section 4.1, 4.2", 4, "d-block ki position, transition element kise kehte hain 5 · Electronic configuration, Cr aur Cu exceptions, Example 4.1 6 · NCERT exercises: ions ke configuration (Exercise 4.1, 4.8, 4.9) 7"],
      ["Physical properties, size aur ionisation enthalpy", "Section 4.3.1 to 4.3.3", 9, "Physical properties, enthalpy of atomisation (Example 4.2, Intext 4.2) 10 · Atomic aur ionic size, lanthanoid contraction, density 11 · Ionisation enthalpy: IE1, IE2, IE3 ka pattern (Intext 4.5) 12"],
      ["Oxidation states aur electrode potentials", "Section 4.3.4 to 4.3.8", 14, "Oxidation states ka pattern (Example 4.3, Intext 4.3) 15 · E°(M²⁺/M): irregular trend, Cu ka positive E° 16 · E°(M³⁺/M²⁺): oxidising aur reducing ions 17 · Higher oxidation states, Cu⁺ disproportionation 18 · NCERT exercises 4.2 to 4.5 19 · NCERT Example 4.5, Exercises 4.6, 4.13, 4.17 20 · NCERT exercises 4.19, 4.21 to 4.23 21"],
      ["Magnetic, colour, catalyst, alloys", "Section 4.3.9 to 4.3.14", 23, "Magnetic properties, spin only formula (Example 4.8, Intext 4.8) 24 · μ ki table, t₂g/eg filling (Exercises 4.24, 4.36, 4.38) 25 · Coloured ions, d–d transition (Exercise 4.18) 26 · Complexes, catalysts, interstitial compounds, alloys 27 · NCERT reasons: Exercises 4.11, 4.12 28"],
      ["Potassium dichromate aur permanganate", "Section 4.4", 30, "Oxides aur oxoanions ka trend (Exercise 4.25) 31 · K₂Cr₂O₇: preparation, structure (Exercise 4.26) 32 · K₂Cr₂O₇ ka oxidising action (Exercises 4.14, 4.15) 33 · KMnO₄: preparation, structure, properties (Example 4.9) 34 · KMnO₄ ka oxidising action (Exercise 4.16) 35"],
      ["Lanthanoids", "Section 4.5", 37, "Electronic configuration (Exercises 4.28, 4.31) 38 · Lanthanoid contraction aur consequences (Exercise 4.7) 39 · Oxidation states (Example 4.10, Exercises 4.10, 4.32) 40 · General characteristics, reactions, uses (Exercise 4.27) 41"],
      ["Actinoids aur applications", "Section 4.6, 4.7", 43, "Actinoids: configuration aur contraction (Intext 4.10, Exercise 4.30) 44 · Oxidation states, general characteristics (Exercise 4.29) 45 · Lanthanoids vs actinoids (Exercises 4.20, 4.33, 4.34) 46 · Applications of d- and f-block elements 47 · 3d vs 4d, 5d series (Exercises 4.35, 4.37) 48"],
      ["Revision", "Complete chapter", 50, "Rule sheet: poora chapter 51 · Fact sheet: poora chapter ek page par 52 · Top 12 mistakes + exam ke favourite questions 53 · Board pattern test: Section A (MCQ + Assertion-Reason) 54 · Board pattern test: Sections B aur C 55 · Board pattern test: Sections D, E + scorecard 56 · Answer key + tumhara certificate 57"]
    ] },
  { n: 5, title: "Coordination Compounds", tag: "Ek metal, kai ligands: complexes ki duniya", pages: 55, fig: 36, solved: 38, practice: "80+", qr: "",
    topics: [
      ["Werner theory aur key terms", "Section 5.1, 5.2", 4, "Werner ki theory: primary aur secondary valence (Example 5.1) 5 · Double salt vs complex (Exercises 5.1, 5.2) 6 · Important terms: entity, central ion, CN, sphere, polyhedron, oxidation number 7 · Ligands: denticity, chelate, ambidentate 8 · NCERT exercises: terms, ligands, oxidation numbers (5.3 to 5.5) 9"],
      ["Nomenclature", "Section 5.3", 11, "Formula likhne ke rules (Example 5.2, Intext 5.1) 12 · Naming rules, ligands ke naam (Example 5.3, Intext 5.2) 13 · NCERT exercises: formulas aur names (5.6, 5.7) 14"],
      ["Isomerism", "Section 5.4", 16, "Types; geometrical isomerism: cis/trans, fac/mer (Examples 5.4, 5.5) 17 · Optical isomerism (Example 5.6) 18 · Structural isomerism: linkage, coordination, ionisation, solvate (Intext 5.4) 19 · NCERT: Intext 5.3, Exercises 5.8, 5.9 20 · NCERT: Exercises 5.10 to 5.12 (isomers draw karo) 21"],
      ["Valence bond theory aur magnetism", "Section 5.5.1 to 5.5.3", 23, "VBT: hybridisation, [Co(NH₃)₆]³⁺ vs [CoF₆]³⁻ 24 · Tetrahedral aur square planar: [NiCl₄]²⁻, [Ni(CN)₄]²⁻ (Example 5.7) 25 · Magnetic properties aur VBT ki limitations 26 · NCERT Intext 5.5 to 5.8 27 · NCERT: Intext 5.9, Exercises 5.15, 5.19, 5.29 28"],
      ["Crystal field theory", "Section 5.5.4", 30, "Octahedral field: t₂g aur eg splitting (Exercise 5.16) 31 · Spectrochemical series, Δₒ vs P, high/low spin (Intext 5.10) 32 · Tetrahedral field; Exercise 5.17 33 · NCERT exercises: CFSE, d occupancy (5.18, 5.23) 34"],
      ["Colour aur theories ki limits", "Section 5.5.5, 5.5.6", 36, "Colour ka reason, [Ti(H₂O)₆]³⁺ (Exercise 5.13) 37 · Ligand se rang badalna, gemstones, CFT ki limitations 38 · NCERT exercises: colour (5.20, 5.21, 5.25, 5.31) 39"],
      ["Metal carbonyls aur applications", "Section 5.6, 5.7", 41, "Metal carbonyls: structures, synergic bonding (Exercise 5.22) 42 · Importance aur applications 43 · NCERT: Exercises 5.26, 5.27, 5.28, 5.30 44 · NCERT: Exercises 5.24, 5.14 45"],
      ["Revision", "Complete chapter", 47, "Rule sheet: poora chapter 48 · Fact sheet: poora chapter ek page par 49 · Top 12 mistakes + exam ke favourite questions 50 · Board pattern test: Section A (MCQ + Assertion-Reason) 51 · Board pattern test: Sections B aur C 52 · Board pattern test: Sections D, E + scorecard 53 · Answer key + tumhara certificate 54"]
    ] },
  { n: 6, title: "Haloalkanes and Haloarenes", tag: "Ek halogen atom, poori reactivity badal de", pages: 60, fig: 42, solved: 22, practice: "110+", qr: "",
    topics: [
      ["Classification aur nomenclature", "Section 6.1, 6.2", 4, "Classification: number of halogens, sp³ aur sp² C–X 5 · Nomenclature: common aur IUPAC naam (Table 6.1, Example 6.2) 6 · C₅H₁₁Br ke 8 isomers (Example 6.1), Intext 6.1 7 · C₄H₉Br ke isomers (Exercise 6.6) aur naming practice 8 · NCERT Exercise 6.1: naam aur classification 9 · NCERT Exercises 6.2, 6.3: IUPAC naam aur structures 10"],
      ["C–X bond aur haloalkanes ki preparation", "Section 6.3, 6.4", 12, "Nature of C–X bond: length, enthalpy, dipole (Table 6.2) 13 · Alcohols se haloalkanes (Intext 6.2) 14 · Free radical halogenation (Example 6.3, Intext 6.4, Exercise 6.5) 15 · Alkenes se: HX aur X₂ addition (Example 6.4, Intext 6.3) 16 · Halogen exchange: Finkelstein, Swarts (Exercise 6.7) 17 · Major monohalo products (Intext 6.5) 18"],
      ["Haloarenes ki preparation aur physical properties", "Section 6.5, 6.6", 20, "Haloarenes: electrophilic substitution aur Sandmeyer 21 · Physical properties: b.p., density, solubility 22 · m.p. aur dipole ke questions (Exercises 6.4, 6.18, Intext 6.6) 23 · Dipole aur solubility ke kaaran, aniline se chlorobenzene (Exercises 6.12, 6.19) 24"],
      ["Nucleophilic substitution: S<sub>N</sub>2 aur S<sub>N</sub>1", "Section 6.7.1 (S<sub>N</sub>2, S<sub>N</sub>1)", 26, "Nucleophiles aur products (Table 6.4), ambident (Example 6.5, Exercise 6.8) 27 · S<sub>N</sub>2 mechanism: backside attack, inversion, steric hindrance (Example 6.6) 28 · S<sub>N</sub>1 mechanism: carbocation, stability order (Example 6.7) 29 · S<sub>N</sub>1 vs S<sub>N</sub>2 table, Intext 6.7, 6.8 30 · NCERT Exercises 6.9, 6.15, 6.16, 6.17 31"],
      ["Stereochemistry, elimination aur metals", "Section 6.7.1 (stereo, E, metals)", 33, "Optical activity, chirality, enantiomers (Example 6.8) 34 · Retention, inversion, racemisation 35 · Elimination: Saytzeff rule (Exercises 6.10, 6.20) 36 · Metals ke saath: Grignard, Wurtz (Intext 6.9, Exercise 6.12) 37 · Major products aur isobutyl bromide (Exercises 6.14, 6.21) 38"],
      ["Haloarenes ki reactions", "Section 6.7.2", 40, "Nucleophilic substitution kyun mushkil; –NO₂ ka asar 41 · Electrophilic substitution: o/p director (Example 6.9) 42 · Wurtz–Fittig, Fittig, Exercise 6.22 aur conversions 43"],
      ["Polyhalogen compounds aur conversions", "Section 6.8", 45, "CH₂Cl₂, CHCl₃, CHI₃, CCl₄ 46 · Freons, ozone, DDT (Exercise 6.13) 47 · Conversions: Exercise 6.11 48 · Conversions: Exercise 6.19 (i) to (x) 49 · Conversions: Exercise 6.19 (xi) to (xx) 50"],
      ["Revision", "Complete chapter", 52, "Rule sheet: poora chapter 53 · Fact sheet: poora chapter ek page par 54 · Top 12 mistakes + exam ke favourite questions 55 · Board pattern test: Section A (MCQ + Assertion-Reason) 56 · Board pattern test: Sections B aur C 57 · Board pattern test: Sections D, E + scorecard 58 · Answer key + tumhara certificate 59"]
    ] },
  { n: 7, title: "Alcohols, Phenols and Ethers", tag: "Ek –OH, ek –O–: teen families", pages: 55, fig: 33, solved: 16, practice: "100+", qr: "",
    topics: [
      ["Classification aur nomenclature", "Section 7.1 to 7.3", 4, "Classification: alcohols, phenols, ethers 5 · 1°, 2°, 3° aur allylic alcohols (Intext 7.1, 7.2) 6 · Nomenclature: common aur IUPAC naam (Example 7.1) 7 · Structure: bond angle aur bond length; Intext 7.3 8 · NCERT Exercises 7.1, 7.2: naam aur structures 9 · C₅H₁₂O ke isomers, cresols, ethers ke naam (Exercises 7.3, 7.7, 7.23) 10"],
      ["Alcohols ki preparation", "Section 7.4.1", 12, "Alkenes se: hydration aur hydroboration (Exercises 7.6, 7.11) 13 · Carbonyl compounds aur Grignard se (Example 7.2) 14 · Intext 7.4, 7.5; Exercise 7.13 15 · Conversions aur alkenes se alcohols (Exercises 7.20, 7.32) 16"],
      ["Phenols ki preparation aur physical properties", "Section 7.4.2, 7.4.3", 18, "Phenol banana: haloarene, sulphonic acid, diazonium, cumene (Exercises 7.9, 7.10, 7.12) 19 · Boiling point aur solubility: H-bonding (Example 7.3, Exercises 7.4, 7.5) 20 · o-Nitrophenol aur ethanol ka b.p. (Exercises 7.8, 7.22) 21"],
      ["Acidity aur O–H bond ki reactions", "Section 7.4.4 (a)", 23, "Metals aur NaOH ke saath; alcohols ki acidity 24 · Phenol zyada acidic kyun: phenoxide resonance, pKa (Table 7.3) 25 · Acid strength order, nitrophenoxide resonance (Example 7.4, Intext 7.8, Exercises 7.14, 7.15) 26 · Esterification aur acetylation: aspirin 27"],
      ["C–O bond ki reactions: HX, dehydration, oxidation", "Section 7.4.4 (b)", 29, "HX, Lucas test, PX₃ (Intext 7.6) 30 · Dehydration: conditions, mechanism (Exercise 7.19, Intext 7.7, Exercise 7.33) 31 · Oxidation: PCC, CrO₃, KMnO₄, Cu (Exercises 7.17 (i), 7.21) 32"],
      ["Phenols ki reactions aur important alcohols", "Section 7.4.4 (c), 7.5", 34, "Electrophilic substitution: nitration, bromination (Exercise 7.16) 35 · Nitration ke products, bromination (Example 7.5, Exercise 7.17) 36 · Kolbe, Reimer–Tiemann, Zn dust, oxidation (Intext 7.9, Exercises 7.17 (iv), 7.18) 37 · Methanol aur ethanol: banana, uses, denaturation 38"],
      ["Ethers", "Section 7.6", 40, "Ethers banana: dehydration aur Williamson (Example 7.6) 41 · Williamson practice (Intext 7.10, 7.11; Exercises 7.18, 7.24 to 7.27) 42 · Williamson ki limits, dehydration, physical properties (Exercises 7.25 to 7.27) 43 · Ethers ki reactions: HX se cleavage (Example 7.7, Intext 7.12) 44 · Anisole ki ring reactions; Exercises 7.28 to 7.31 45"],
      ["Revision", "Complete chapter", 47, "Rule sheet: poora chapter 48 · Fact sheet: poora chapter ek page par 49 · Top 12 mistakes + exam ke favourite questions 50 · Board pattern test: Section A (MCQ + Assertion-Reason) 51 · Board pattern test: Sections B aur C 52 · Board pattern test: Sections D, E + scorecard 53 · Answer key + tumhara certificate 54"]
    ] },
  { n: 8, title: "Aldehydes, Ketones and Carboxylic Acids", short: "Aldehydes, Ketones & Acids", tag: "Ek C=O group: teen families", pages: 64, fig: 31, solved: 7, practice: "130+", qr: "",
    topics: [
      ["Nomenclature aur carbonyl group", "Section 8.1", 4, "Families aur nomenclature: common aur IUPAC naam 5 · Structures from names (Intext 8.1) 6 · Carbonyl group ki structure aur polarity 7 · NCERT: IUPAC naam (Exercises 8.2, 8.4) 8 · NCERT: naam se structure (Exercise 8.3) 9"],
      ["Aldehydes aur ketones ki preparation", "Section 8.2", 11, "General methods: oxidation, dehydrogenation, ozonolysis, alkynes 12 · Sirf aldehydes: Rosenmund, Stephen, DIBAL-H 13 · Benzaldehyde: Etard, chromic oxide, benzal chloride, Gatterman–Koch 14 · Sirf ketones: R2Cd, nitrile + RMgX, Friedel– Crafts acylation 15 · Example 8.1, Intext 8.2 16"],
      ["Physical properties aur nucleophilic addition", "Section 8.3, 8.4.1", 18, "Physical properties (Example 8.2, Intext 8.3) 19 · Nucleophilic addition: mechanism aur reactivity (Example 8.3, Intext 8.4) 20 · HCN, NaHSO3, Grignard (Exercises 8.12 (i), 8.18 (i)) 21 · Alcohols se hemiacetal, acetal, ketal 22 · Ammonia derivatives: oxime, hydrazone, semicarbazone (Intext 8.5, Exercise 8.18 (ii)) 23 · NCERT: terms aur derivatives (Exercises 8.1, 8.5) 24"],
      ["Reduction, oxidation aur tests", "Section 8.4.2, 8.4.3", 26, "Reduction: alcohol, Clemmensen, Wolff–Kishner 27 · Oxidation: aldehyde aasaan, ketone mushkil; Tollens' aur Fehling's 28 · Haloform aur iodoform test 29 · Example 8.4, Exercises 8.6, 8.19 30 · Do compounds mein farq: chemical tests (Exercise 8.13) 31"],
      ["α-Hydrogen, Cannizzaro aur uses", "Section 8.4.4, 8.4.5, 8.5", 33, "α-H ki acidity aur aldol condensation 34 · Cross aldol aur Claisen–Schmidt (Exercises 8.9, 8.16 (iii), 8.17 (vii)) 35 · Cannizzaro, electrophilic substitution (Exercises 8.10, 8.16 (ii)) 36 · NCERT: aldol ya Cannizzaro? (Exercises 8.7, 8.8) 37 · Uses of aldehydes and ketones 38"],
      ["Carboxylic acids: naam, banana, properties", "Section 8.6 to 8.8", 40, "Nomenclature: common aur IUPAC (Intext 8.6) 41 · Carboxyl group ki structure aur physical properties 42 · Banana (1): alcohols, aldehydes, alkylbenzenes, nitriles, amides 43 · Banana (2): Grignard, acyl halides, anhydrides, esters 44 · Example 8.5, Intext 8.7 45"],
      ["Carboxylic acids ki reactions aur uses", "Section 8.9, 8.10", 47, "Acidity: metals, alkalies, NaHCO3; acids vs phenols (Exercise 8.20) 48 · Substituents ka asar (Intext 8.8, Exercise 8.12) 49 · C–OH ka toota: anhydride, esterification aur mechanism (Exercise 8.18 (iii)) 50 · Acid chlorides aur amides; reduction, decarboxylation (Exercise 8.16) 51 · HVZ, ring substitution, uses; Exercise 8.11 52 · NCERT conversions (Exercises 8.14, 8.15) 53 · NCERT: missing reagent ya product (Exercise 8.17) 54"],
      ["Revision", "Complete chapter", 56, "Rule sheet: poora chapter 57 · Fact sheet: poora chapter ek page par 58 · Top 12 mistakes + exam ke favourite questions 59 · Board pattern test: Section A (MCQ + Assertion-Reason) 60 · Board pattern test: Sections B aur C 61 · Board pattern test: Sections D, E + scorecard 62 · Answer key + tumhara certificate 63"]
    ] },
  { n: 9, title: "Amines", tag: "Ek N, ek lone pair: poori chemistry", pages: 52, fig: 24, solved: 8, practice: "110+", qr: "",
    topics: [
      ["Structure, classification aur naam", "Section 9.1 to 9.3", 4, "Structure aur classification 5 · Nomenclature: common aur IUPAC 6 · Classify karo, isomers likho (Intext 9.1, 9.2) 7 · NCERT: naam aur class (Exercise 9.1) 8"],
      ["Amines ki preparation", "Section 9.4", 10, "Nitro compounds ka reduction, ammonolysis (Example 9.1) 11 · Nitriles aur amides ka reduction (Example 9.2) 12 · Gabriel phthalimide synthesis (Exercises 9.3 (vii), 9.12) 13 · Hoffmann bromamide degradation (Example 9.3, Exercise 9.10) 14 · NCERT: conversions aur short notes (Intext 9.3, Exercise 9.7) 15"],
      ["Physical properties aur basicity", "Section 9.5, 9.6 (basic character)", 17, "Physical properties: smell, solubility, boiling point 18 · Basic character: salts, Kb aur pKb (Intext 9.5, Exercises 9.3 (iii), 9.14 (i)) 19 · Alkanamines vs ammonia: inductive, solvation, steric (Example 9.4) 20 · Arylamines vs ammonia: resonance (Exercises 9.3 (i), 9.14 (iii)) 21 · NCERT: basicity order (Intext 9.4, Exercise 9.4) 22"],
      ["Amino group ki reactions", "Section 9.6 (reactions of –NH₂)", 24, "Alkylation, acylation, benzoylation (Intext 9.6, 9.7) 25 · Carbylamine aur nitrous acid (Intext 9.8, Exercises 9.7 (i), 9.13) 26 · Hinsberg test aur farq karne wale tests (Exercises 9.2, 9.6) 27"],
      ["Aniline ki ring reactions", "Section 9.6 (ring substitution)", 29, "Activating –NH2, bromination, protection (Exercises 9.8 (vii), 9.11 (v)) 30 · Nitration aur sulphonation; Friedel–Crafts nahi (Exercises 9.3 (iv), (v), 9.11 (iii)) 31"],
      ["Diazonium salts", "Section 9.7 to 9.10", 33, "Diazotisation, stability, physical properties (Exercises 9.3 (vi), 9.7 (ii)) 34 · N2 ka displacement: Sandmeyer, Gatterman aur doosri (Exercise 9.11) 35 · Coupling reactions aur importance (Exercise 9.7 (iv)) 36 · Example 9.5, Intext 9.9 37"],
      ["Conversions aur pehchaan", "NCERT exercises", 39, "Exercise 9.5: carbon badhana, ghatana 40 · Exercise 9.8: aromatic conversions 41 · Exercise 9.9: A, B, C pehchano 42"],
      ["Revision", "Complete chapter", 44, "Rule sheet: poora chapter 45 · Fact sheet: poora chapter ek page par 46 · Top 12 mistakes + exam ke favourite questions 47 · Board pattern test: Section A (MCQ + Assertion-Reason) 48 · Board pattern test: Sections B aur C 49 · Board pattern test: Sections D, E + scorecard 50 · Answer key + tumhara certificate 51"]
    ] },
  { n: 10, title: "Biomolecules", tag: "Zindagi ki chemistry: sugar, protein, DNA", pages: 53, fig: 34, solved: 5, practice: "100+", qr: "",
    topics: [
      ["Carbohydrates aur glucose", "Section 10.1 to 10.1.2.1", 4, "Definition aur classification 5 · Monosaccharides aur glucose ki preparation 6 · Glucose ki open chain structure ke saboot 7 · Oxidation aur D/L configuration (Exercise 10.9) 8"],
      ["Cyclic structure aur disaccharides", "Section 10.1.2 to 10.1.3", 10, "Open chain ki kamiyan aur cyclic structure 11 · Haworth structure aur pyranose (Intext 10.3) 12 · Fructose ki structure 13 · Glycosidic linkage aur sucrose (Exercise 10.5) 14 · Maltose aur lactose (Intext 10.2, Exercise 10.7) 15"],
      ["Polysaccharides aur unki importance", "Section 10.1.4, 10.1.5", 17, "Starch aur glycogen (Exercise 10.6) 18 · Cellulose aur starch se fark (Exercise 10.8) 19 · Carbohydrates ki importance (Exercise 10.3) 20"],
      ["Amino acids aur peptide bond", "Section 10.2.1, 10.2.2", 22, "Amino acids aur classification (Exercise 10.11) 23 · Table 10.2: 20 natural amino acids 24 · Zwitterion aur optical activity (Intext 10.4, Exercise 10.16) 25 · Peptide bond aur polypeptides (Exercise 10.12 (i)) 26"],
      ["Proteins ki structure aur enzymes", "Section 10.2.3 to 10.3", 28, "Fibrous, globular aur secondary structure (Exercise 10.13 to 10.15) 29 · Tertiary aur quaternary structure (Exercise 10.12 (ii)) 30 · Denaturation (Exercise 10.12 (iii), 10.18, Intext 10.5) 31 · Enzymes aur unka action (Exercise 10.17) 32"],
      ["Vitamins aur hormones", "Section 10.4, 10.6", 34, "Vitamins aur classification (Exercise 10.19) 35 · Table 10.3: sources aur deficiency (Exercise 10.20, Intext 10.6) 36 · Hormones: types aur kaam 37"],
      ["Nucleic acids", "Section 10.5", 39, "Chemical composition: sugar aur bases 40 · Nucleoside, nucleotide, phosphodiester (Exercise 10.22, Intext 10.7) 41 · DNA double helix aur RNA (Exercise 10.23, 10.25, Intext 10.8) 42 · Kaam aur DNA vs RNA (Exercise 10.21, 10.24) 43"],
      ["Revision", "Complete chapter", 45, "Rule sheet: poora chapter 46 · Fact sheet: poora chapter ek page par 47 · Top 12 mistakes + exam ke favourite questions 48 · Board pattern test: Section A (MCQ + Assertion-Reason) 49 · Board pattern test: Sections B aur C 50 · Board pattern test: Sections D, E + scorecard 51 · Answer key + tumhara certificate 52"]
    ] }
];
CLASS_12.forEach(c => { c.cls = 12; CHAPTERS.push(c); });

// The site's word rules: "approx", "answer" and "question", never the Hindi words for them, and no Devanagari.
const cleanWords = s => String(s == null ? "" : s)
  .replace(/\blagbhag\b/gi, "approx")
  .replace(/\b(do|teen|chaar|char|paanch|\d+)\s+sawaa?l\b/gi, "$1 questions")
  .replace(/\bjawaa?b(on|o)?\b/gi, (m, pl) => (/^J/.test(m) ? "Answer" : "answer") + (pl ? "s" : ""))
  .replace(/\bsawaa?l(on|o)?\b/gi, (m, pl) => (/^S/.test(m) ? "Question" : "question") + (pl ? "s" : ""))
  .replace(/[\u0900-\u097F]+/g, "").replace(/ {2,}/g, " ");
// ===== Catalog from the admin panel =====
// The admin panel saves one catalog (books, chapters, prices, MRPs, formats, combos, offer) in Firestore.
// applyCatalog() lays it over the built-in data above, so every page shows the same, current list.
const STATIC_CHAPTERS = CHAPTERS.map(c => Object.assign({}, c));
const STATIC_PART = Object.assign({}, PART);
const keyOf = c => `${c.cls}-${c.n}`;
function defaultCatalog() {
  return {
    formats: JSON.parse(JSON.stringify(FORMATS)),
    books: Object.keys(STATIC_PART).map(cls => ({ cls: +cls, name: STATIC_PART[cls] })),
    chapters: STATIC_CHAPTERS.map(c => ({
      cls: c.cls, n: c.n, title: c.title, short: c.short || "", pages: c.pages, soon: false,
      price: Object.assign({}, PRICES[keyOf(c)]), mrp: {}
    })),
    combos: [], offer: { on: false, text: "", until: "" },
    referral: { on: false, days: 30 }, pay: Object.assign({}, DEFAULT_PAY), site: { videos: [], reviews: [] }
  };
}
function applyCatalog(cat) {
  if (!cat || !Array.isArray(cat.chapters)) return false;
  setSubjects(cat.subjects);
  HIDE.clear(); (Array.isArray(cat.hide) ? cat.hide : []).forEach(x => HIDE.add(String(x)));
  const base = new Map(STATIC_CHAPTERS.map(c => [keyOf(c), c]));
  Object.keys(PART).forEach(k => delete PART[k]);
  Object.keys(CLASS_LABEL).forEach(k => delete CLASS_LABEL[k]);
  Object.keys(SKILL).forEach(k => delete SKILL[k]);
  (cat.books || []).forEach(b => { PART[b.cls] = b.name; if (b.label) CLASS_LABEL[b.cls] = b.label; if (isUni(b.cls) && Array.isArray(b.for) && b.for.length) SKILL[b.cls] = b.for.map(Number); });
  Object.keys(PRICES).forEach(k => delete PRICES[k]);
  Object.keys(MRP).forEach(k => delete MRP[k]);
  const live = [], soon = [];
  cat.chapters.forEach(x => {
    const old = base.get(keyOf(x));
    const c = Object.assign({ tag: "", topics: [], pages: 0, fig: 0, solved: 0, practice: 0 }, old || { custom: true }, {
      cls: +x.cls, n: +x.n, title: cleanWords(x.title || (old && old.title) || chNo(x)), short: cleanWords(x.short || ""),
      pages: +x.pages || (old && old.pages) || 0
    });
    if (x.tag) c.tag = cleanWords(x.tag);
    if (x.type && TYPES[x.type]) c.type = x.type;
    if (EXTRA_SUBJECTS.includes(x.subject)) c.subject = x.subject;
    // A free sample of this booklet (its own pages, free for everyone) and its English edition (Easy English pages).
    if (+x.samplePages > 0) c.samplePages = +x.samplePages;
    if (+x.enPages > 0) c.enPages = +x.enPages;
    // Counts and highlights read from the booklet ("Chapter info" in the admin panel) replace the built-in ones.
    ["fig", "solved", "practice", "qr"].forEach(f => { if (x[f] != null && x[f] !== "") c[f] = x[f]; });
    if (Array.isArray(x.highlights)) c.highlights = x.highlights.filter(Boolean);
    if (Array.isArray(x.cards)) c.cards = x.cards.filter(y => Array.isArray(y) && y[0] && y[1]);
    c.free = !!x.free;
    if (x.final) c.final = true;
    if (isPart(c)) c.included = x.included !== false;
    if (x.qbank) c.qbank = +x.qbank;
    if (Array.isArray(x.topics) && x.topics.length) c.topics = x.topics.map(t => [cleanWords(t[0]), t[1] || "", +t[2] || 1, cleanWords(t[3] || "")]);
    if (c.highlights) c.highlights = c.highlights.map(cleanWords);
    // Maths, Social Science and Commerce never mention JEE or NEET ("Exercise + JEE" → "Exercise + Advanced").
    if (noJeeNeet(c)) {
      const nj = s => String(s || "").replace(/\b(?:JEE|NEET)(?:\s*(?:Main|Mains|Advanced))?(?:\s*(?:\/|,|&|and|aur|or)\s*(?:JEE|NEET)(?:\s*(?:Main|Mains|Advanced))?)*/g, "Advanced").replace(/\bAdvanced(\s+Advanced)+\b/g, "Advanced");
      c.title = nj(c.title); c.short = nj(c.short); c.tag = nj(c.tag);
      c.topics = c.topics.map(([a, b, s, d]) => [nj(a), nj(b), s, nj(d)]);
      if (c.highlights) c.highlights = c.highlights.map(nj);
    }
    PRICES[keyOf(c)] = Object.assign({}, x.price);
    MRP[keyOf(c)] = Object.assign({}, x.mrp);
    (x.soon ? soon : live).push(c);
  });
  const order = (a, b) => a.cls - b.cls || orderN(a) - orderN(b);
  // The website (index.html sets HIDE_PUBLIC) leaves out what the admin hid.
  if (typeof HIDE_PUBLIC !== "undefined" && HIDE_PUBLIC) [live, soon].forEach(l => { for (let i = l.length - 1; i >= 0; i--) if (isHidden(l[i])) l.splice(i, 1); });
  CHAPTERS.length = 0; live.sort(order).forEach(c => CHAPTERS.push(c));
  SOON_CHAPTERS.length = 0; soon.sort(order).forEach(c => SOON_CHAPTERS.push(c));
  UPCOMING.length = 0; SOON_CHAPTERS.forEach(c => UPCOMING.push({ cls: c.cls, n: c.n, title: c.title, tag: c.tag || "Coming soon", f: "" }));
  if (cat.formats) FORMAT_IDS.forEach(id => { if (cat.formats[id]) FORMATS[id] = Object.assign({}, FORMATS[id], cat.formats[id]); });
  COMBOS.length = 0; (cat.combos || []).filter(x => x.on !== false && x.chapters && x.chapters.length).forEach(x => COMBOS.push(x));
  OFFER = cat.offer || null;
  REFERRAL = Object.assign({ on: false, days: 30 }, cat.referral || {});
  SITE = Object.assign({ videos: [], reviews: [] }, cat.site || {});
  if (cat.site && cat.site.freeResets != null && Number.isInteger(+cat.site.freeResets) && +cat.site.freeResets >= 0) BUSINESS.freeResetsPerYear = +cat.site.freeResets;
  if (cat.site && cat.site.pagesPerDay != null && Number.isInteger(+cat.site.pagesPerDay) && +cat.site.pagesPerDay >= 0) BUSINESS.pagesPerDay = +cat.site.pagesPerDay;
  if (cat.site && cat.site.trialPages != null && Number.isInteger(+cat.site.trialPages) && +cat.site.trialPages >= 0) BUSINESS.trialPages = +cat.site.trialPages;
  ["dayPages", "dayQs"].forEach(f => { if (cat.site && +cat.site[f] >= 1 && +cat.site[f] <= 200) BUSINESS[f] = Math.round(+cat.site[f]); });
  if (cat.site && typeof cat.site.topicCheck === "boolean") BUSINESS.topicCheck = cat.site.topicCheck;
  COVERS_AT = +cat.coversAt || 0;
  COVER_DOCS = Math.max(1, +cat.coverDocs || 1);
  COVER_ATS = Array.isArray(cat.coverAts) && cat.coverAts.length === COVER_DOCS ? cat.coverAts.map(Number) : null;
  if (!COVERS_AT) Object.keys(COVERS).forEach(k => delete COVERS[k]);
  PAY = !cat.pay ? DEFAULT_PAY : cat.pay.upi || cat.pay.link ? cat.pay : null;
  return true;
}
// A YouTube link (watch, youtu.be, shorts or embed) → its 11-letter video id, or "" if it isn't one.
const youtubeId = u => { const m = String(u || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/); return m ? m[1] : ""; };
// A student's "refer a friend" code: the first 6 letters of their account number, in capitals.
const refCodeOf = uid => String(uid || "").slice(0, 6).toUpperCase();
// Classes that have a book, in order (school classes first, then university books).
// A class with only a free sample book (no chapters in the catalog yet) is a class too.
const classList = () => [...new Set([...Object.keys(PART), ...Object.keys(SAMPLE_BOOKS)].map(Number))].filter(n => n).sort((a, b) => a - b);
const offerLive = () => !!(OFFER && OFFER.on && OFFER.text && (!OFFER.until || new Date(OFFER.until + "T23:59:59") >= new Date()));

// Free sample books (whole PDFs, free to download). Their pages are also in assets/samples/<class>/NN.webp.
// "toc" lists the sample's own pages; without it, each chapter's topic is found at page 2n+2.
const SAMPLE_BOOKS = {
  9: { title: "Chemophile Foundation 1 (Class 9): free sample", book: "Foundation 1 (for 9th Class)", pdf: "samples/Chemophile-Class-9-Free-Sample.pdf", pages: 13, sizeMB: 2.1, chapters: 3,
    toc: [["Chemophile kya hai?", 2], ["Saare 3 chapters ek nazar mein", 3], ["Solution, suspension aur colloid", 4], ["Atom ke models", 6], ["Covalent bond", 8], ["Poora chapter ek page par", 10], ["Test: Section A", 11], ["Poori book chahiye?", 12]] },
  10: { title: "Chemophile Foundation 2 (Class 10): free sample", book: "Foundation 2 (for 10th Class)", pdf: "samples/Chemophile-Class-10-Free-Sample.pdf", pages: 15, sizeMB: 2.6, chapters: 4,
    toc: [["Chemophile kya hai?", 2], ["Saare 4 chapters ek nazar mein", 3], ["Displacement reactions", 4], ["pH scale aur rozana zindagi", 6], ["Acids, salts aur reactivity series", 8], ["Chemical properties", 10], ["Reaction map: poora chapter ek page par", 12], ["Board pattern test: Section A", 13], ["Poori book chahiye?", 14]] },
  11: { title: "Chemophile Part 1 (Class 11): free sample", pdf: "samples/Chemophile-Class-11-Free-Sample.pdf", pages: 25, sizeMB: 4.3 },
  12: { title: "Chemophile Part 2 (Class 12): free sample", pdf: "samples/Chemophile-Class-12-Free-Sample.pdf", pages: 27, sizeMB: 4.4 }
};
const pad2 = n => String(n).padStart(2, "0");
const sampleImg = (cls, p, thumb) => `assets/samples/${cls}/${thumb ? "t" : ""}${pad2(p)}.webp`;
const assetName = c => c.cls === 11 ? `ch${c.n}` : `c12-ch${c.n}`;
// A chapter's cover is the first page of its uploaded PDF (made by the admin panel on upload, kept in
// catalog/covers). Until a PDF is uploaded, the picture in assets/ is used; a chapter with neither has none (null).
const COVERS = {};
let COVERS_AT = 0, COVER_DOCS = 1;
// Each record's own time (catalog.coverAts) and what each record holds: a phone fetches again only the records
// that changed, and the admin panel adds a new cover to a record without moving the others.
let COVER_ATS = null, COVER_PARTS = [];
// One Firestore record holds at most about 1 MB, so the covers are spread over catalog/covers, catalog/covers-2,
// catalog/covers-3 … (catalog.coverDocs says how many).
const coverDocId = i => i ? `covers-${i + 1}` : "covers";
const coverOf = c => COVERS[`${c.cls}-${c.n}`] || (c.custom ? null : `assets/thumbs/${assetName(c)}-1.webp`);
// This device's copy of the covers, in IndexedDB (room for hundreds; localStorage holds only about 5 MB).
const coverStore = {
  db: null,
  open() { return this.db || (this.db = new Promise((ok, no) => { const r = indexedDB.open("chemophile-covers", 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); })); },
  async get(key = "covers") { try { const d = await this.open(); return await new Promise(ok => { const q = d.transaction("kv").objectStore("kv").get(key); q.onsuccess = () => ok(q.result || null); q.onerror = () => ok(null); }); } catch (e) { return null; } },
  async set(v, key = "covers") { try { const d = await this.open(); d.transaction("kv", "readwrite").objectStore("kv").put(v, key); } catch (e) {} }
};
// Brings the covers in: from this device's copy if it is the latest (catalog.coversAt says), else via
// get(record id) for each record of covers.
async function loadCovers(get) {
  if (!COVERS_AT) return;
  if (COVER_ATS) {
    // Record by record: only the records whose time changed are fetched again.
    const saved = await coverStore.get("covers2"), parts = [], ats = [];
    await Promise.all(COVER_ATS.map(async (at, i) => {
      const old = saved && saved.ats && saved.ats[i] === at && saved.parts && saved.parts[i];
      if (old) { parts[i] = old; ats[i] = at; return; }
      let p = null; try { p = await get(coverDocId(i)); } catch (e) {}
      parts[i] = p || (saved && saved.parts && saved.parts[i]) || {}; ats[i] = p ? at : 0;
    }));
    Object.keys(COVERS).forEach(k => delete COVERS[k]);
    parts.forEach(p => Object.assign(COVERS, p));
    COVER_PARTS = parts;
    await coverStore.set({ ats, parts }, "covers2");
    return;
  }
  let saved = await coverStore.get();
  if (!saved) { try { saved = JSON.parse(localStorage.getItem("chemophile-covers")); } catch (e) {} }
  if (saved && saved.at === COVERS_AT && saved.map) { Object.assign(COVERS, saved.map); return; }
  try {
    const parts = await Promise.all(Array.from({ length: COVER_DOCS }, (x, i) => get(coverDocId(i))));
    if (!parts[0]) return;
    if (parts.every(Boolean)) COVER_PARTS = parts;
    const map = Object.assign({}, ...parts.map(p => p || {}));
    Object.keys(COVERS).forEach(k => delete COVERS[k]);
    Object.assign(COVERS, map);
    await coverStore.set({ at: COVERS_AT, map });
    try { localStorage.removeItem("chemophile-covers"); } catch (e) {}
  } catch (e) { if (saved && saved.map) Object.assign(COVERS, saved.map); }
}
// Pages shown under "Free sample pages" for a chapter: [thumbnail, full image, label].
const samplePagesOf = c => c.custom ? [] : [[1, "Cover"], [3, "Contents"], [4, "Topic 1, first page"], [5, "Page 5"], [6, "Page 6"]]
  .map(([p, label]) => [`assets/thumbs/${assetName(c)}-${p}.webp`, `assets/pages/${assetName(c)}-${p}.webp`, label]);

// ---------- class colours ----------
// Each class's booklets have their own cover colour: Class 9 purple, Class 10 teal green, Class 11 indigo,
// Class 12 maroon (the yellow title is the same on all). The website and the reader take on the colour of the
// student's class: html[data-cls="9"] etc. in index.html and css/app.css. The <head> of each page sets it from
// the class saved on this phone before the page draws, so there is no flash of another colour.
const CLASS_COLORS = { 9: "#3d0c50", 10: "#0d4a45", 11: "#22215f", 12: "#5a1424" };
function applyClassTheme(cls) {
  const r = document.documentElement, k = +cls;
  if (CLASS_COLORS[k]) r.dataset.cls = k; else delete r.dataset.cls;
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", CLASS_COLORS[k] || m.dataset.base || m.getAttribute("content"));
}

// ---------- board exams (Class 10 and 12) ----------
// The date the board exams start, set in the admin panel (Website tab). Until then this default is used.
const BOARD_DEFAULT = "2027-02-17";
const hasBoards = cls => +cls === 10 || +cls === 12;
function boardDate(cls) {
  if (!hasBoards(cls)) return null;
  const d = (SITE.boards || {})[cls] || BOARD_DEFAULT, t = new Date(d + "T09:00");
  return isNaN(t) ? null : t;
}
// Whole days from today to the first paper (0 on the day itself); null when there is no date or it has passed.
function daysToBoards(cls) {
  const d = boardDate(cls);
  if (!d) return null;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const n = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - today) / 864e5);
  return n >= 0 ? n : null;
}

// ---------- schools ----------
// The admin merges spellings of one school ("KV Delhi", "K.V. Dehli" …) into one name. The merged spellings are
// kept in the catalog (site.schoolAliases: spelling key → name) so a later student who types one of them is put
// in the same school, and the names (site.schools) are offered while typing on the sign-up form.
const schoolKey = t => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
function cleanSchool(t) {
  const v = String(t || "").trim().replace(/\s+/g, " "), a = (SITE.schoolAliases || {})[schoolKey(v)];
  if (a) return a;
  const same = (SITE.schools || []).find(n => schoolKey(n) === schoolKey(v));
  return same || v;
}
function schoolOptions(id) {
  // A <datalist> of known school names for the input with this id (built once, filled from the catalog).
  const el = document.getElementById(id); if (!el) return;
  let dl = document.getElementById(id + "-list");
  if (!dl) { dl = document.createElement("datalist"); dl.id = id + "-list"; el.after(dl); el.setAttribute("list", dl.id); }
  dl.innerHTML = (SITE.schools || []).map(n => `<option value="${String(n).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]))}"></option>`).join("");
}

// ---------- study pages (one for each class and each chapter, for Google) ----------
// tools/build-pages.mjs writes /class-10/ and /class-10/chemical-reactions-and-equations/ etc. from the catalog.
// The website links to them with these same paths, so both always agree.
const slugify = t => String(t || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70).replace(/-+$/, "");
const classSlug = cls => isUni(cls) ? slugify(clsName(cls)) || "book-" + cls : "class-" + cls;
function studyPaths() {
  const map = new Map(), used = new Set();
  CHAPTERS.filter(c => !isPart(c)).sort((a, b) => a.cls - b.cls || orderN(a) - orderN(b)).forEach(c => {
    const k = kindOf(c), pre = k === "chem" ? "" : k === "special" ? (isJeeCls(c.cls) ? "jee-neet-" : "bonus-") : slugify(KINDS[k].subject) + "-";
    let s = pre + (slugify(c.title) || "chapter-" + c.n), path = `${classSlug(c.cls)}/${s}/`;
    if (used.has(path)) path = `${classSlug(c.cls)}/${s}-${c.n}/`;
    used.add(path); map.set(`${c.cls}-${c.n}`, path);
  });
  return map;
}

// ---------- WhatsApp numbers from any country ----------
// An Indian number is kept as its 10 digits ("9876543210", as before); a number of any other country as "+",
// the country code and the number ("+923001234567"). WhatsApp links, the phone login and the rules read both.
const COUNTRIES = [["India", "91", "🇮🇳"], ["Pakistan", "92", "🇵🇰"], ["Bangladesh", "880", "🇧🇩"], ["Nepal", "977", "🇳🇵"], ["Sri Lanka", "94", "🇱🇰"],
  ["Afghanistan", "93", "🇦🇫"], ["Bhutan", "975", "🇧🇹"], ["Maldives", "960", "🇲🇻"], ["UAE", "971", "🇦🇪"], ["Saudi Arabia", "966", "🇸🇦"], ["Qatar", "974", "🇶🇦"],
  ["Oman", "968", "🇴🇲"], ["Kuwait", "965", "🇰🇼"], ["Bahrain", "973", "🇧🇭"], ["Malaysia", "60", "🇲🇾"], ["Singapore", "65", "🇸🇬"], ["Nigeria", "234", "🇳🇬"],
  ["Kenya", "254", "🇰🇪"], ["UK", "44", "🇬🇧"], ["USA / Canada", "1", "🇺🇸"], ["Australia", "61", "🇦🇺"]];
const PHONE_OK = /^(\d{10}|\+[1-9]\d{7,14})$/;
// The country of this phone's time zone (for the code that comes chosen), India if not known.
function guessCC() {
  let tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
  const T = { Karachi: "92", Dhaka: "880", Kathmandu: "977", Katmandu: "977", Colombo: "94", Kabul: "93", Thimphu: "975", Maldives: "960", Dubai: "971", Riyadh: "966",
    Qatar: "974", Muscat: "968", Kuwait: "965", Bahrain: "973", Kuala_Lumpur: "60", Singapore: "65", Lagos: "234", Nairobi: "254", London: "44", Sydney: "61", Melbourne: "61" };
  const city = tz.split("/").pop();
  if (T[city]) return T[city];
  if (/^America\//.test(tz)) return "1";
  return "91";
}
// The country code <select> beside a number box: "🇮🇳 +91", "🇵🇰 +92" … and "Other" (the code is then typed with +).
function ccOptions(sel, cc) {
  const c = cc || guessCC();
  sel.innerHTML = COUNTRIES.map(([n, code, f]) => `<option value="${code}"${code === c ? " selected" : ""}>${f} +${code} ${n}</option>`).join("") + `<option value="">🌍 Other (type +code)</option>`;
}
// A typed number and the chosen code → the stored form, or "" if it is not a real number.
function phoneFrom(cc, raw) {
  const t = String(raw || "").trim();
  let d = t.replace(/\D/g, "");
  if (t.startsWith("+") || t.startsWith("00")) { d = d.replace(/^00/, ""); cc = ""; }
  if (!cc) { if (/^91\d{10}$/.test(d)) return /^[6-9]/.test(d.slice(2)) ? d.slice(2) : ""; return d.length >= 8 && d.length <= 15 && /^[1-9]/.test(d) ? "+" + d : ""; }
  if (cc === "91") { d = d.replace(/^(?:91|0)(?=\d{10}$)/, ""); return /^[6-9]\d{9}$/.test(d) ? d : ""; }
  d = d.replace(/^0+/, "");
  if (d.startsWith(cc) && d.length - cc.length >= 7) d = d.slice(cc.length);
  const full = cc + d;
  return d.length >= 6 && full.length >= 8 && full.length <= 15 ? "+" + full : "";
}
// The digits WhatsApp needs (wa.me/923001234567), and the number as people read it.
const waNum = p => !p ? "" : String(p).startsWith("+") ? String(p).slice(1) : "91" + p;
const ccOf = p => { const d = waNum(p); return (COUNTRIES.map(c => c[1]).filter(c => d.startsWith(c)).sort((a, b) => b.length - a.length)[0]) || ""; };
const phoneText = p => !p ? "" : String(p).startsWith("+") ? `+${ccOf(p) || ""} ${String(p).slice(1 + (ccOf(p) || "").length)}`.replace("+ ", "+") : String(p);
const countryOfPhone = p => { if (!p) return ""; const c = ccOf(p); return (COUNTRIES.find(x => x[1] === c) || [""])[0]; };
const flagOf = country => (COUNTRIES.find(x => x[0].toLowerCase() === String(country || "").toLowerCase()) || [, , ""])[2];
// A WhatsApp number typed into one box, as the login box gets it: the ways it may be stored.
function phoneGuesses(raw) {
  const t = String(raw || "").trim(), d = t.replace(/\D/g, ""), out = [];
  if (/^\d{10}$/.test(d)) out.push(d);
  if (/^(91|0)\d{10}$/.test(d)) out.push(d.slice(-10));
  if (d.length >= 8 && d.length <= 15 && !d.startsWith("0")) out.push("+" + d);
  const g = guessCC(); if (g !== "91" && d.length >= 6) out.push("+" + g + d.replace(/^0+/, ""));
  return [...new Set(out)].filter(p => PHONE_OK.test(p));
}
// A stored number → [country code, the rest] for a code <select> and a number box ("" and the guess if none).
const phoneParts = p => !p ? [guessCC(), ""] : String(p).startsWith("+") ? [ccOf(p), String(p).slice(1 + ccOf(p).length)] : ["91", String(p)];

// ===== Pakistan boards =====
// The Pakistani syllabus lists (Punjab and Federal board, Class 9-12, every subject) live in js/pk-syllabus.js,
// loaded only when a Pakistani student or a website visitor opens them.
const isPakistan = (country, phone) => /^pak/i.test(String(country || "")) || (!country && ccOf(phone) === "92");
// Which Pakistani board a student's "Board" answer means: "federal" (FBISE) or "punjab" (the default).
const pkBoardOf = b => /fed|fbise|islamabad/i.test(String(b || "")) ? "federal" : "punjab";
