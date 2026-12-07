const pptxgen = require("pptxgenjs");
const sharp = require("sharp");
const React = require("react");
const RDS = require("react-dom/server");
const QR = require("qrcode");
const pi = require("react-icons/pi");
const fs = require("fs");
const path = require("path");
const { applyTheme } = require("/root/.claude/skills/synced/b4c2ac4b-c52a-42d4-9fd5-8242bfc40927_08c19333-52c5-48b8-85cf-1aa003c64cbc/pptx/scripts/apply_theme.js");

const REPO = "/home/user/vibrant-desi-vibe";
const OUT = process.argv[2] || "deck.pptx";

// Brand palette from src/styles.css
const H = {
  ink: "14213D", green: "04815B", deep: "035E43", greenSoft: "E6F6EF",
  sun: "F2A40F", sunSoft: "FEF4DC", coral: "E8735B", coralSoft: "FDECEA",
  indigo: "2F5BEA", indigoSoft: "EAF0FE", violet: "7A5AF0", violetSoft: "F0ECFE",
  teal: "0B7F73", tealSoft: "E3F4F1", paper: "F7F9FC", graphite: "4A5568",
  border: "E3E7EC", white: "FFFFFF", saffron: "B35F00",
};
const THEME = {
  name: "Learn With Smile",
  headFontFace: "Bricolage Grotesque",
  bodyFontFace: "DM Sans",
  colors: {
    dk1: H.ink, lt1: H.white, dk2: H.deep, lt2: H.paper,
    accent1: H.green, accent2: H.sun, accent3: H.indigo, accent4: H.violet,
    accent5: H.coral, accent6: H.teal, hlink: H.green, folHlink: H.deep,
  },
};
// Course identity colours
const COURSE = {
  basic: { c: H.green, soft: H.greenSoft, name: "Basic Spoken English", nick: "Zero to Hero" },
  inter: { c: H.violet, soft: H.violetSoft, name: "Interactive Speaking Course", nick: "Speak freely" },
  mid: { c: H.indigo, soft: H.indigoSoft, name: "Intermediate Spoken English", nick: "Level up" },
};

async function icon(Comp, color, size = 256) {
  const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}
async function photo(file, w, h) {
  const buf = await sharp(path.join(REPO, "src/assets", file))
    .resize(Math.round(w * 200), Math.round(h * 200), { fit: "cover", position: "attention" })
    .jpeg({ quality: 82 }).toBuffer();
  return "image/jpeg;base64," + buf.toString("base64");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = "Learn With Smile — Spoken English Programs";
  pres.author = "Learn With Smile";
  pres.company = "Learn With Smile";
  const C = pres.SchemeColor;

  const logo = "image/png;base64," + (await sharp(path.join(REPO, "src/assets/brand/lws-icon.svg")).resize(256, 256).png().toBuffer()).toString("base64");

  // ---------- Layouts ----------
  pres.defineSlideMaster({
    title: "LWS Dark",
    background: { color: H.deep },
    objects: [],
  });
  pres.defineSlideMaster({
    title: "LWS Content",
    background: { color: H.white },
    margin: [0.5, 0.6, 0.5, 0.6],
    objects: [
      { image: { x: 0.6, y: 6.93, w: 0.3, h: 0.3, data: logo } },
      { text: { text: "Learn With Smile  ·  Spoken English Programs  ·  learnwithsmile.app", options: { x: 0.98, y: 6.93, w: 7, h: 0.3, fontSize: 10, color: H.graphite, margin: 0, valign: "middle" } } },
      { placeholder: { options: { name: "kicker", type: "body", x: 0.6, y: 0.4, w: 9, h: 0.32, fontSize: 12, bold: true, color: C.accent1, charSpacing: 2, margin: 0 }, text: "" } },
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.72, w: 12.1, h: 0.75, fontSize: 34, bold: true, color: C.text1, margin: 0, valign: "top", align: "left" }, text: "" } },
    ],
    slideNumber: { x: 12.2, y: 6.93, w: 0.55, h: 0.3, fontSize: 10, color: H.graphite, align: "right" },
  });

  const ic = {};
  const want = {
    chat: [pi.PiChatsCircleFill, H.white], users: [pi.PiUsersThreeFill, H.white], clock: [pi.PiClockFill, H.white],
    cal: [pi.PiCalendarCheckFill, H.white], video: [pi.PiVideoCameraFill, H.white], arrows: [pi.PiArrowsClockwiseFill, H.white],
    seed: [pi.PiPlantFill, H.white], mic: [pi.PiMicrophoneStageFill, H.white], trend: [pi.PiTrendUpFill, H.white],
    blocks: [pi.PiCubeFill, H.white], sun: [pi.PiSunFill, H.white], chat2: [pi.PiChatCircleDotsFill, H.white],
    speak: [pi.PiSpeakerHighFill, H.white], userG: [pi.PiUserFill, H.green], userX: [pi.PiUserFill, "B9C2CE"], userY: [pi.PiUserFill, H.sun], play: [pi.PiPlayCircleFill, H.white], appW: [pi.PiDeviceMobileSpeakerFill, H.white], pen: [pi.PiPencilSimpleLineFill, H.white], ear: [pi.PiEarFill, H.white],
    book: [pi.PiBookOpenTextFill, H.white], arrowR: [pi.PiArrowRightBold, H.graphite], check: [pi.PiCheckCircleFill, H.green],
    checkW: [pi.PiCheckCircleFill, H.sun], wa: [pi.PiWhatsappLogoFill, H.white], mail: [pi.PiEnvelopeSimpleFill, H.white],
    globe: [pi.PiGlobeFill, H.white], phone: [pi.PiDeviceMobileFill, H.white], star: [pi.PiStarFill, H.sun],
    brief: [pi.PiBriefcaseFill, H.white], target: [pi.PiTargetFill, H.white], present: [pi.PiPresentationChartFill, H.white],
    compass: [pi.PiCompassFill, H.white], tag: [pi.PiTagFill, H.white], quote: [pi.PiQuotesFill, H.sun],
    swap: [pi.PiSwapFill, H.green], files: [pi.PiFilesFill, H.green], app: [pi.PiDeviceMobileSpeakerFill, H.green], ext: [pi.PiCalendarPlusFill, H.green],
  };
  for (const [k, [Comp, col]] of Object.entries(want)) ic[k] = await icon(Comp, col);

  // helpers
  const circleIcon = (s, key, x, y, d, fill, name) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { type: "none" }, objectName: name + " circle" });
    const p = d * 0.25;
    s.addImage({ data: ic[key], x: x + p, y: y + p, w: d - 2 * p, h: d - 2 * p, objectName: name + " icon", altText: name });
  };
  const card = (s, x, y, w, h, fill, name, shadow = true) =>
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y, w, h, rectRadius: 0.15, fill: { color: fill }, line: { color: H.border, width: 0.75 },
      shadow: shadow ? { type: "outer", color: "14213D", opacity: 0.08, blur: 8, offset: 2, angle: 90 } : undefined,
      objectName: name,
    });
  const pill = (s, text, x, y, w, fill, color, name, fs = 12) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.38, rectRadius: 0.19, fill: { color: fill }, line: { type: "none" }, objectName: name });
    s.addText(text, { x, y, w, h: 0.38, fontSize: fs, bold: true, color, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: name + " text" });
  };
  const HEAD = "Bricolage Grotesque";
  const T = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, margin: 0, color: H.ink, fontSize: 14, valign: "top" }, (o.bold && (o.fontSize || 14) >= 15 && !o.italic) ? { fontFace: HEAD } : {}, o));

  const content = (sec, kicker, title) => {
    const s = pres.addSlide({ masterName: "LWS Content", sectionTitle: sec });
    s.addText(kicker.toUpperCase(), { placeholder: "kicker" });
    s.addText(title, { placeholder: "title" });
    return s;
  };

  // =====================================================================
  // 1. COVER
  pres.addSection({ title: "Welcome" });
  {
    const s = pres.addSlide({ masterName: "LWS Dark", sectionTitle: "Welcome" });
    s.addImage({ data: logo, x: 0.6, y: 0.5, w: 0.55, h: 0.55 });
    T(s, "Learn With Smile", { x: 1.28, y: 0.5, w: 4, h: 0.55, fontSize: 18, bold: true, color: H.white, valign: "middle" });
    T(s, "FREE CONSULTATION  ·  DECEMBER 2026 EDITION", { x: 0.6, y: 1.7, w: 6.6, h: 0.35, fontSize: 12, bold: true, color: H.sun, charSpacing: 2 });
    T(s, [
      { text: "Speak English", options: { color: H.white, breakLine: true } },
      { text: "without freezing.", options: { color: H.sun } },
    ], { x: 0.6, y: 2.1, w: 6.7, h: 1.85, fontSize: 50, bold: true, valign: "top", lineSpacingMultiple: 0.95 });
    T(s, "Live spoken English classes in small batches: from your very first sentence to confident, spontaneous conversation at home and at work.",
      { x: 0.6, y: 4.05, w: 6.2, h: 0.95, fontSize: 17, color: "D6EFE5" });
    pill(s, "≈ 6 learners per batch", 0.6, 5.2, 2.35, H.white, H.deep, "pill batch", 12);
    pill(s, "100% live classes", 3.1, 5.2, 1.95, H.white, H.deep, "pill live", 12);
    pill(s, "From ₹999 / month", 5.2, 5.2, 1.95, H.sun, H.ink, "pill price", 12);
    T(s, "500+ learners  ·  11 Indian states  ·  Taught in Hindi or English", { x: 0.6, y: 6.55, w: 6.6, h: 0.35, fontSize: 13, color: "B7DCCD" });

    // photo with offset block
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.0, y: 1.05, w: 4.85, h: 5.75, rectRadius: 0.25, fill: { color: H.sun }, line: { type: "none" }, objectName: "photo backer" });
    s.addImage({ data: await photo("hero-class.jpg", 4.85, 5.75), x: 7.75, y: 0.8, w: 4.85, h: 5.75, altText: "Learners speaking in a live Learn With Smile class", objectName: "hero photo" });
    // speech bubbles
    const bubble = (t, x, y, w, fill, col, name) => {
      s.addShape(pres.shapes.ROUNDED_RECTANGULAR_CALLOUT, { x, y, w, h: 0.6, fill: { color: fill }, line: { type: "none" }, objectName: name,
        shadow: { type: "outer", color: "000000", opacity: 0.25, blur: 6, offset: 2, angle: 90 } });
      T(s, t, { x, y, w, h: 0.5, fontSize: 15, bold: true, color: col, align: "center", valign: "middle", objectName: name + " text" });
    };
    bubble("Hello! How are you?", 6.9, 1.35, 2.5, H.white, H.ink, "bubble hello");
    bubble("I can speak English!", 10.2, 5.55, 2.55, H.sun, H.ink, "bubble can");
    s.addNotes("Welcome everyone. Introduce yourself and Learn With Smile in one line: live spoken English in batches of about 6, taught in Hindi or English, from ₹999 a month inclusive of taxes. Set the expectation: this is a free consultation, not a class. In the next few minutes we'll find what's actually holding each of you back and point you to ONE course, with fee and timing in writing. You decide after.");
  }

  // =====================================================================
  // 2. DIAGNOSIS
  pres.addSection({ title: "Your goal" });
  {
    const s = content("Your goal", "01 · Today's consultation", "Which one sounds like you?");
    T(s, "Pick the line closest to how you feel when you speak. That tells us where to start.", { x: 0.6, y: 1.5, w: 9, h: 0.4, fontSize: 15, color: H.graphite });
    const rows = [
      { k: COURSE.basic, q: "“I understand a little, but I can't build a full sentence.”", gap: "Gap: grammar & everyday sentences", ico: "seed" },
      { k: COURSE.inter, q: "“I know the words. I just freeze when I have to speak.”", gap: "Gap: confidence & spontaneity", ico: "mic" },
      { k: COURSE.mid, q: "“I can speak, but tenses slip and fillers pile up.”", gap: "Gap: accuracy, flow & writing", ico: "trend" },
    ];
    rows.forEach((r, i) => {
      const y = 2.2 + i * 1.5;
      card(s, 0.6, y, 6.6, 1.25, H.paper, `symptom ${i + 1}`, false);
      s.addImage({ data: ic.quote, x: 0.85, y: y + 0.22, w: 0.4, h: 0.4 });
      T(s, r.q, { x: 1.4, y: y + 0.18, w: 5.6, h: 0.6, fontSize: 16, bold: true, italic: true });
      T(s, r.gap, { x: 1.4, y: y + 0.8, w: 5.6, h: 0.3, fontSize: 12, color: H.graphite });
      s.addImage({ data: ic.arrowR, x: 7.45, y: y + 0.4, w: 0.45, h: 0.45, altText: "leads to" });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.15, y, w: 4.55, h: 1.25, rectRadius: 0.15, fill: { color: r.k.c }, line: { type: "none" }, objectName: `course ${i + 1}` });
      s.addShape(pres.shapes.OVAL, { x: 8.35, y: y + 0.27, w: 0.7, h: 0.7, fill: { color: H.white, transparency: 78 }, line: { type: "none" }, objectName: `course ${i + 1} circle` });
      s.addImage({ data: ic[r.ico], x: 8.52, y: y + 0.44, w: 0.36, h: 0.36, objectName: `course ${i + 1} icon` });
      T(s, r.k.nick.toUpperCase(), { x: 9.25, y: y + 0.22, w: 3.3, h: 0.3, fontSize: 11, bold: true, color: H.white, charSpacing: 1.5 });
      T(s, r.k.name, { x: 9.25, y: y + 0.5, w: 3.35, h: 0.55, fontSize: 17, bold: true, color: H.white });
    });
    s.addNotes("Ask each person, one by one: when do you feel stuck in English? A shop, a phone call, a meeting, an interview? Let them pick a line. Most people are a mix; choose the bigger gap. If someone has no basics, start with Basic even if they want 'fluency'. If someone knows grammar but freezes, Interactive. If they speak but make mistakes and need writing too, Intermediate. Not sure? Tell them we'll confirm level in the group slot.");
  }

  // =====================================================================
  // 3. HOW IT WORKS - small batch
  pres.addSection({ title: "How it works" });
  {
    const s = content("How it works", "02 · Why small batches", "6 learners. So you actually speak.");
    T(s, "Your share of a 60-minute speaking block, if the time is shared equally", { x: 0.6, y: 1.5, w: 8.3, h: 0.35, fontSize: 14, color: H.graphite });
    const groups = [
      { lab: "Learn With Smile", n: 6, cols: 3, rows: 2, min: "10 min", ours: true },
      { lab: "Typical class", n: 15, cols: 5, rows: 3, min: "4 min" },
      { lab: "Crowded class", n: 30, cols: 6, rows: 5, min: "2 min" },
    ];
    groups.forEach((g, i) => {
      const x = 0.6 + i * 2.8, y = 2.0, w = 2.6, h = 2.85;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.15, fill: { color: g.ours ? H.greenSoft : H.paper }, line: { color: g.ours ? H.green : H.border, width: g.ours ? 1.5 : 0.75 }, objectName: g.lab + " card" });
      T(s, g.lab.toUpperCase(), { x: x + 0.2, y: y + 0.15, w: w - 0.4, h: 0.26, fontSize: 10, bold: true, color: g.ours ? H.green : H.graphite, charSpacing: 1.2 });
      T(s, `${g.n} learners`, { x: x + 0.2, y: y + 0.4, w: w - 0.4, h: 0.32, fontSize: 15, bold: true });
      const gw = 2.1, gh = 1.1, cell = Math.min(gw / g.cols, gh / g.rows), d = cell * 0.82;
      const ox = x + (w - cell * g.cols) / 2, oy = y + 0.85 + (gh - cell * g.rows) / 2;
      for (let j = 0; j < g.n; j++) {
        const cx = ox + (j % g.cols) * cell + (cell - d) / 2, cy = oy + Math.floor(j / g.cols) * cell + (cell - d) / 2;
        s.addImage({ data: j === 0 ? ic.userY : g.ours ? ic.userG : ic.userX, x: cx, y: cy, w: d, h: d, objectName: `${g.lab} learner ${j + 1}` });
      }
      T(s, g.min, { x: x + 0.2, y: y + 2.05, w: w - 0.4, h: 0.5, fontSize: 28, bold: true, color: g.ours ? H.green : H.graphite });
      T(s, "of speaking, per learner", { x: x + 0.2, y: y + 2.5, w: w - 0.4, h: 0.26, fontSize: 11, color: H.graphite });
    });
    s.addImage({ data: ic.userY, x: 0.6, y: 4.95, w: 0.22, h: 0.22 });
    T(s, "= you", { x: 0.88, y: 4.95, w: 1.0, h: 0.22, fontSize: 11, color: H.graphite, valign: "middle" });

    // inside a class
    T(s, "Inside every 90-minute class", { x: 0.6, y: 5.3, w: 4, h: 0.3, fontSize: 15, bold: true });
    pill(s, "Grammar", 4.95, 5.27, 1.1, H.sunSoft, H.saffron, "legend grammar", 10);
    pill(s, "Speaking & communication", 6.15, 5.27, 2.35, H.greenSoft, H.green, "legend speaking", 10);
    const an = [[COURSE.basic, 30], [COURSE.inter, 0], [COURSE.mid, 30]];
    an.forEach(([k, gm], i) => {
      const y = 5.75 + i * 0.32, bx = 3.2, bw = 5.4;
      T(s, k.name, { x: 0.6, y, w: 2.55, h: 0.26, fontSize: 11, bold: true, valign: "middle" });
      if (gm) {
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: bx, y, w: bw / 3 - 0.03, h: 0.26, rectRadius: 0.06, fill: { color: H.sun }, line: { type: "none" }, objectName: k.name + " grammar" });
        T(s, "30 min", { x: bx, y, w: bw / 3 - 0.03, h: 0.26, fontSize: 10, bold: true, align: "center", valign: "middle" });
      }
      const sx = gm ? bx + bw / 3 : bx, sw = gm ? bw * 2 / 3 : bw;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: sx, y, w: sw, h: 0.26, rectRadius: 0.06, fill: { color: k.c }, line: { type: "none" }, objectName: k.name + " speaking" });
      T(s, gm ? "60 min" : "90 min, all speaking", { x: sx, y, w: sw, h: 0.26, fontSize: 10, bold: true, color: H.white, align: "center", valign: "middle" });
    });

    const facts = [
      ["video", H.green, "2 live classes a week", "Always with your teacher, in real time"],
      ["cal", H.violet, "Flexible timings", "Afternoon, evening and night IST slots"],
      ["arrows", H.saffron, "Extendable", "Need more time? Extend any course"],
      ["play", H.indigo, "Recordings to revise", "Missed something? Watch it again"],
    ];
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.15, y: 2.0, w: 3.58, h: 4.65, rectRadius: 0.15, fill: { color: H.paper }, line: { type: "none" }, objectName: "facts panel" });
    facts.forEach(([k, col, h, b], i) => {
      const y = 2.25 + i * 1.1;
      circleIcon(s, k, 9.35, y, 0.65, col, h);
      T(s, h, { x: 10.15, y: y - 0.03, w: 2.5, h: 0.36, fontSize: 15, bold: true });
      T(s, b, { x: 10.15, y: y + 0.33, w: 2.5, h: 0.5, fontSize: 12, color: H.graphite });
    });
    s.addNotes("This is our biggest difference. In a 30-student class you speak for about 2 minutes and listen for the rest. With about 6 learners, everyone speaks in every class, and the teacher hears the same mistake every week until it goes away. The numbers are simple arithmetic: 60 minutes of speaking time divided by the batch size. Each 90-minute class is 30 minutes grammar plus 60 minutes speaking, except Interactive, which is speaking for all 90 minutes. Classes are live, twice a week, at flexible IST timings; courses are extendable and recordings are there for revision.");
  }

  // =====================================================================
  // 4. LEVEL LADDER
  pres.addSection({ title: "Programs" });
  {
    const s = content("Programs", "03 · Choose your program", "Three programs. One right fit.");
    T(s, "Where each course starts and finishes on the CEFR scale", { x: 0.6, y: 1.5, w: 9, h: 0.4, fontSize: 15, color: H.graphite });
    const gx = 5.2, gw = 7.5, colW = gw / 4;
    const levels = [["A1", "Beginner"], ["A2", "Elementary"], ["B1", "Intermediate"], ["B2", "Upper-int."]];
    levels.forEach(([l, d], i) => {
      const x = gx + i * colW;
      s.addShape(pres.shapes.RECTANGLE, { x: x + 0.04, y: 2.05, w: colW - 0.08, h: 4.55, fill: { color: i % 2 ? H.paper : "EEF2F6" }, line: { type: "none" }, objectName: `level col ${l}` });
      T(s, l, { x, y: 2.15, w: colW, h: 0.42, fontSize: 22, bold: true, align: "center" });
      T(s, d, { x, y: 2.55, w: colW, h: 0.3, fontSize: 12, color: H.graphite, align: "center" });
    });
    const rows = [
      { k: COURSE.basic, from: 0, to: 2, dur: "6 months", fee: "₹999/mo", lang: "Hindi or English", focus: "Grammar & daily talk" },
      { k: COURSE.inter, from: 0, to: 3, dur: "3 months", fee: "₹1,599/mo", lang: "English", focus: "Spontaneous speaking" },
      { k: COURSE.mid, from: 1, to: 4, dur: "4 months", fee: "₹1,999/mo", lang: "English", focus: "Grammar, fluency & writing" },
    ];
    rows.forEach((r, i) => {
      const y = 3.1 + i * 1.18;
      T(s, r.k.nick.toUpperCase(), { x: 0.6, y: y + 0.02, w: 4.4, h: 0.28, fontSize: 11, bold: true, color: r.k.c, charSpacing: 1.5 });
      T(s, r.k.name, { x: 0.6, y: y + 0.3, w: 4.5, h: 0.4, fontSize: 18, bold: true });
      T(s, `${r.focus}  ·  ${r.lang}`, { x: 0.6, y: y + 0.7, w: 4.5, h: 0.3, fontSize: 12, color: H.graphite });
      const bx = gx + r.from * colW + 0.12, bw = (r.to - r.from) * colW - 0.24;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: bx, y: y + 0.2, w: bw, h: 0.62, rectRadius: 0.31, fill: { color: r.k.c }, line: { type: "none" }, objectName: `${r.k.name} level bar` });
      T(s, [
        { text: r.dur, options: { bold: true } },
        { text: "   ·   " },
        { text: r.fee, options: { bold: true } },
      ], { x: bx + 0.25, y: y + 0.2, w: bw - 0.5, h: 0.62, fontSize: 15, color: H.white, valign: "middle" });
    });
    s.addNotes("Use this to place people. Basic takes you from absolute beginner to A2: everyday conversations. Interactive is for people who already understand English but hesitate; it pushes you to B1 spontaneous speaking in just 3 months. Intermediate starts from A2 and takes you to B2: accurate grammar, fluency and writing for work. Not sure of your level? We'll confirm it together; there is also a free speaking level test on the website.");
  }

  // =====================================================================
  // 5. BASIC
  {
    const k = COURSE.basic;
    const s = content("Programs", "Course 1 · Zero to Hero", "Basic Spoken English");
    const chips = [["6 months", 1.45], ["2 live classes / week", 2.3], ["Hindi or English", 1.95], ["₹999 / month", 1.6]];
    let cx = 0.6;
    chips.forEach(([t, w], i) => { pill(s, t, cx, 1.55, w, i === 3 ? H.sun : k.soft, i === 3 ? H.ink : k.c, "chip " + t, 13); cx += w + 0.15; });
    T(s, "For beginners & students", { x: cx + 0.1, y: 1.55, w: 12.7 - cx - 0.1, h: 0.38, fontSize: 12, color: H.graphite, valign: "middle" });
    const mods = [
      ["blocks", "Module 1", "Build the Base", ["am · is · are", "Sentence building", "Nouns, articles & pronouns", "this · that · these · those", "Formal vs informal greetings"]],
      ["sun", "Module 2", "Daily Life English", ["Present simple: go · have · do", "always · usually · never", "in · on · at", "Common phrasal verbs", "Simple meeting phrases"]],
      ["chat2", "Module 3", "Real Conversations", ["Family, shopping & directions", "Requests: can / could", "Weather & feelings", "Phone etiquette", "“Tell me about yourself”"]],
    ];
    // staircase
    mods.forEach(([ico, m, t, items], i) => {
      const x = 0.6 + i * 4.1, y = 3.3 - i * 0.35, h = 6.65 - (3.3 - i * 0.35);
      card(s, x, y, 3.85, h, i === 2 ? k.c : H.white, m);
      const dark = i === 2;
      circleIcon(s, ico, x + 0.25, y + 0.25, 0.7, dark ? H.deep : k.c, m);
      T(s, m.toUpperCase(), { x: x + 1.1, y: y + 0.27, w: 2.6, h: 0.28, fontSize: 11, bold: true, color: dark ? "CFEFE2" : k.c, charSpacing: 1.5 });
      T(s, t, { x: x + 1.1, y: y + 0.55, w: 2.65, h: 0.4, fontSize: 18, bold: true, color: dark ? H.white : H.ink });
      T(s, items.map((it, j) => ({ text: it, options: { bullet: { indent: 14 }, breakLine: j < items.length - 1 } })),
        { x: x + 0.3, y: y + 1.2, w: 3.35, h: 2.15, fontSize: 14, color: dark ? H.white : H.ink, paraSpaceAfter: 5 });
    });
    // outcome (top right free area)
    s.addImage({ data: ic.star, x: 5.55, y: 2.1, w: 0.32, h: 0.32 });
    T(s, [
      { text: "You'll walk out able to: ", options: { bold: true, color: k.c } },
      { text: "introduce yourself and handle everyday talk." },
    ], { x: 5.95, y: 2.08, w: 6.8, h: 0.4, fontSize: 14, valign: "middle" });
    T(s, "Only here: learn in Hindi or English", { x: 0.6, y: 2.08, w: 4.8, h: 0.4, fontSize: 15, bold: true, italic: true, color: k.c, valign: "middle" });
    s.addNotes("Basic Spoken English, our Zero to Hero course. Six months, two live classes a week, taught in Hindi or English, so nobody gets lost. Each class: 30 minutes of grammar then a full hour of speaking. Module 1 builds the base, Module 2 is daily-life English, Module 3 is real conversations including phone etiquette and 'tell me about yourself' for interviews. ₹999 a month, inclusive of taxes.");
  }

  // =====================================================================
  // 6. INTERACTIVE
  {
    const k = COURSE.inter;
    const s = content("Programs", "Course 2 · Speak freely", "Interactive Speaking Course");
    s.addImage({ data: await photo("interactive-speaking.jpg", 3.9, 5.05), x: 0.6, y: 1.6, w: 3.9, h: 5.05, altText: "Learners practising conversation", objectName: "interactive photo" });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.85, y: 5.25, w: 3.4, h: 1.15, rectRadius: 0.12, fill: { color: k.c }, line: { type: "none" }, objectName: "100 badge" });
    T(s, "100%", { x: 1.0, y: 5.3, w: 1.6, h: 1.05, fontSize: 32, bold: true, color: H.white, valign: "middle" });
    T(s, "speaking. All 90 minutes, every class.", { x: 2.45, y: 5.3, w: 1.7, h: 1.05, fontSize: 13, bold: true, color: H.white, valign: "middle" });

    const chips = [["3 months", 1.4], ["English", 1.15], ["₹1,599 / month", 1.75]];
    let cx = 4.9;
    chips.forEach(([t, w], i) => { pill(s, t, cx, 1.6, w, i === 2 ? H.sun : k.soft, i === 2 ? H.ink : k.c, "chip " + t, 13); cx += w + 0.15; });
    T(s, "For hesitant speakers", { x: cx + 0.05, y: 1.6, w: 12.75 - cx, h: 0.38, fontSize: 12, color: H.graphite, valign: "middle" });

    const months = [
      ["Month 1", "Confident Conversations", "Icebreakers & small talk · active listening · pronunciation & rhythm · overcoming hesitation · formal introductions at work"],
      ["Month 2", "Expanding Expression", "Opinions & polite debate · group discussions · storytelling · idioms & role-plays · team meetings & status updates"],
      ["Month 3", "Spontaneous Speaking", "Impromptu talks · public speaking · thinking on your feet · networking · mock HR interviews (STAR) · final presentation"],
    ];
    s.addShape(pres.shapes.LINE, { x: 5.3, y: 2.75, w: 0, h: 3.0, line: { color: k.soft, width: 4 }, objectName: "timeline" });
    months.forEach(([m, t, b], i) => {
      const y = 2.35 + i * 1.42;
      s.addShape(pres.shapes.OVAL, { x: 4.9, y, w: 0.8, h: 0.8, fill: { color: k.c }, line: { color: H.white, width: 3 }, objectName: m });
      T(s, String(i + 1), { x: 4.9, y, w: 0.8, h: 0.8, fontSize: 24, bold: true, color: H.white, align: "center", valign: "middle" });
      T(s, [{ text: m.toUpperCase() + "   ", options: { color: k.c, fontSize: 11, charSpacing: 1.5 } }, { text: t, options: { fontSize: 18 } }],
        { x: 6.0, y: y - 0.02, w: 6.7, h: 0.4, bold: true, valign: "middle" });
      T(s, b, { x: 6.0, y: y + 0.4, w: 6.7, h: 0.75, fontSize: 14, color: H.graphite });
    });
    card(s, 4.9, 6.1, 7.8, 0.55, k.soft, "outcome", false);
    T(s, [{ text: "Outcome: ", options: { bold: true, color: k.c } }, { text: "speak without preparing, in meetings, updates and HR rounds." }],
      { x: 5.1, y: 6.1, w: 7.5, h: 0.55, fontSize: 14, valign: "middle" });
    s.addNotes("Interactive Speaking is for the person who says 'I know English, but I freeze'. Three months, all 90 minutes are speaking, no grammar lectures. Month 1 removes hesitation, Month 2 builds expression through debates and storytelling, Month 3 is spontaneous speaking: impromptu talks, mock HR interviews with the STAR method and a final presentation. ₹1,599 a month.");
  }

  // =====================================================================
  // 7. INTERMEDIATE
  {
    const k = COURSE.mid;
    const s = content("Programs", "Course 3 · Level up", "Intermediate Spoken English");
    const chips = [["4 months", 1.4], ["English", 1.15], ["₹1,999 / month", 1.75]];
    let cx = 0.6;
    chips.forEach(([t, w], i) => { pill(s, t, cx, 1.55, w, i === 2 ? H.sun : k.soft, i === 2 ? H.ink : k.c, "chip " + t, 13); cx += w + 0.15; });
    T(s, "For learners with basics who want accuracy  ·  30 min grammar + 60 min communication", { x: cx + 0.1, y: 1.55, w: 12.7 - cx - 0.1, h: 0.38, fontSize: 12, color: H.graphite, valign: "middle" });
    const stages = [
      ["Stage 1", "Foundation", "All 8 parts of speech · tenses & articles · subject–verb agreement · questions", "60–90 sec timed talks · stress & sounds · fewer um, ah, like · formal tone"],
      ["Stage 2", "Expanding & Connecting", "Connectors & modals", "Summarising · describing experiences · negotiation · meetings: clarify, agree, follow up"],
      ["Stage 3", "Fluency & Confidence", "Conditionals: 0, 1st, 2nd", "Debates · 2–3 min talks + Q&A · mock interviews & presentations · role-play"],
    ];
    const shades = ["6F8DF2", H.indigo, "1F3FB5"];
    stages.forEach(([st, t, g, sp], i) => {
      const cx = 0.6 + i * 3.12;
      s.addShape(i === 0 ? pres.shapes.PENTAGON : pres.shapes.CHEVRON, { x: cx, y: 2.2, w: 3.35, h: 0.75, fill: { color: shades[i] }, line: { type: "none" }, objectName: st + " chevron" });
      T(s, [{ text: st.toUpperCase(), options: { fontSize: 9, charSpacing: 1.2, breakLine: true } }, { text: t, options: { fontSize: 14, fontFace: HEAD } }],
        { x: cx + (i === 0 ? 0.2 : 0.45), y: 2.2, w: 2.6, h: 0.75, bold: true, color: H.white, valign: "middle" });
      const x = 0.6 + i * 3.25, y = 3.15, w = 3.05;
      card(s, x, y, w, 2.2, H.white, st + " card");
      T(s, [{ text: "GRAMMAR", options: { bold: true, color: k.c, fontSize: 10, charSpacing: 1.2, breakLine: true } }, { text: g }], { x: x + 0.2, y: y + 0.15, w: w - 0.4, h: 0.8, fontSize: 12 });
      T(s, [{ text: "SPEAKING", options: { bold: true, color: k.c, fontSize: 10, charSpacing: 1.2, breakLine: true } }, { text: sp }], { x: x + 0.2, y: y + 1.12, w: w - 0.4, h: 1.0, fontSize: 12 });
    });
    // four skills panel
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 10.4, y: 2.2, w: 2.33, h: 4.45, rectRadius: 0.15, fill: { color: k.c }, line: { type: "none" }, objectName: "four skills" });
    T(s, "All four skills", { x: 10.6, y: 2.35, w: 2.0, h: 0.4, fontSize: 16, bold: true, color: H.white });
    [["speak", "Speaking"], ["pen", "Writing"], ["ear", "Listening"], ["book", "Reading"]].forEach(([ico, l], i) => {
      const y = 2.95 + i * 0.9;
      s.addShape(pres.shapes.OVAL, { x: 10.6, y, w: 0.62, h: 0.62, fill: { color: H.white, transparency: 78 }, line: { type: "none" } });
      s.addImage({ data: ic[ico], x: 10.74, y: y + 0.14, w: 0.34, h: 0.34 });
      T(s, l, { x: 11.35, y, w: 1.3, h: 0.62, fontSize: 15, bold: true, color: H.white, valign: "middle" });
    });
    card(s, 0.6, 5.55, 9.55, 1.1, k.soft, "practice", false);
    T(s, [
      { text: "Every week: ", options: { bold: true, color: k.c } },
      { text: "vocabulary for work & current events · daily recordings · shadow speaking · flashcards · TED-style talks, podcasts & news", options: { breakLine: true } },
      { text: "Outcome: ", options: { bold: true, color: k.c } },
      { text: "present, negotiate and write accurately, with a formal tone at work." },
    ], { x: 0.85, y: 5.6, w: 9.1, h: 1.0, fontSize: 13, valign: "middle", paraSpaceAfter: 4 });
    s.addNotes("Intermediate is for people who can already speak but want to be accurate and professional. Four months. Each class has 30 minutes of grammar and an hour of communication covering all four skills; writing is included, which is unique to this course. It moves from foundation, to connecting ideas, to fluency: debates, 2–3 minute talks with Q&A, mock interviews and presentations. ₹1,999 a month.");
  }

  // =====================================================================
  // 8. COMPARE
  pres.addSection({ title: "Compare & fees" });
  {
    const s = content("Compare & fees", "04 · Side by side", "Compare the courses");
    const hdr = (t, col) => ({ text: t, options: { bold: true, color: H.white, fill: { color: col }, fontSize: 14, align: "center", valign: "middle" } });
    const lab = (t) => ({ text: t, options: { bold: true, color: H.ink, fill: { color: H.paper }, fontSize: 13, valign: "middle" } });
    const cel = (t, o = {}) => ({ text: t, options: Object.assign({ fontSize: 13, color: H.ink, align: "center", valign: "middle" }, o) });
    const rows = [
      [{ text: "", options: { fill: { color: H.white } } }, hdr("Basic Spoken English", COURSE.basic.c), hdr("Interactive Speaking", COURSE.inter.c), hdr("Intermediate Spoken English", COURSE.mid.c)],
      [lab("Best if you…"), cel("are starting from the basics"), cel("understand English but hesitate"), cel("know basics, want accuracy")],
      [lab("Level"), cel("A1 → A2"), cel("A1 → B1"), cel("A2 → B2")],
      [lab("Duration"), cel("6 months"), cel("3 months"), cel("4 months")],
      [lab("Each 90-min class"), cel("30 min grammar + 60 min speaking"), cel("90 min speaking"), cel("30 min grammar + 60 min communication")],
      [lab("Taught in"), cel("Hindi or English"), cel("English"), cel("English")],
      [lab("Work English"), cel("Greetings, simple meeting phrases, “tell me about yourself”"), cel("Team meetings, formal intros, mock HR interviews (STAR)"), cel("Formal tone, meetings, mock interviews & presentations")],
      [lab("Skills"), cel("Reading, speaking, listening"), cel("Reading, public speaking, listening"), cel("Reading, speaking, writing, listening")],
      [lab("Fee"), cel("₹999 / mo", { bold: true, fontSize: 16, color: COURSE.basic.c }), cel("₹1,599 / mo", { bold: true, fontSize: 16, color: COURSE.inter.c }), cel("₹1,999 / mo", { bold: true, fontSize: 16, color: COURSE.mid.c })],
    ];
    s.addTable(rows, { x: 0.6, y: 1.55, w: 12.13, colW: [2.2, 3.31, 3.31, 3.31], rowH: [0.5, 0.48, 0.42, 0.42, 0.55, 0.42, 0.72, 0.48, 0.5], border: { type: "solid", color: H.border, pt: 0.75 }, margin: [0.04, 0.12, 0.04, 0.12], objectName: "comparison table" });
    // all courses strip
    const all = [["users", "≈ 6 per batch"], ["video", "2 classes / week"], ["cal", "Flexible timings"], ["arrows", "Extendable"], ["phone", "Free Bolo app"]];
    T(s, "ALL COURSES", { x: 0.6, y: 6.27, w: 1.5, h: 0.4, fontSize: 11, bold: true, color: H.green, charSpacing: 1.5, valign: "middle" });
    all.forEach(([ico, t], i) => {
      const x = 2.15 + i * 2.13;
      circleIcon(s, ico, x, 6.27, 0.4, H.green, t);
      T(s, t, { x: x + 0.48, y: 6.27, w: 1.6, h: 0.4, fontSize: 12, bold: true, valign: "middle" });
    });
    s.addNotes("Here's everything side by side. Point to the person's row from slide 2. The key differences: medium of instruction (only Basic is in Hindi), how much grammar versus pure speaking, and whether writing is included (only Intermediate). Every course shares the same format: about 6 learners, 2 live classes a week, flexible timings, extendable, and the free Bolo practice app.");
  }

  // =====================================================================
  // 9. FEES
  {
    const s = content("Compare & fees", "05 · Fees", "Simple monthly fees. No lump sum.");
    T(s, "Pay one month at a time. All fees inclusive of taxes.", { x: 0.6, y: 1.5, w: 9, h: 0.4, fontSize: 15, color: H.graphite });
    const fees = [
      { k: COURSE.basic, mo: "₹999", m: 6, tot: "₹5,994" },
      { k: COURSE.inter, mo: "₹1,599", m: 3, tot: "₹4,797" },
      { k: COURSE.mid, mo: "₹1,999", m: 4, tot: "₹7,996" },
    ];
    // header labels
    T(s, "Per month", { x: 4.0, y: 2.05, w: 1.4, h: 0.3, fontSize: 11, bold: true, color: H.graphite });
    T(s, "Course length  (one block = one month)", { x: 5.5, y: 2.05, w: 3.6, h: 0.3, fontSize: 11, bold: true, color: H.graphite });
    T(s, "Full course", { x: 9.3, y: 2.05, w: 1.5, h: 0.3, fontSize: 11, bold: true, color: H.graphite, align: "right" });
    fees.forEach((f, i) => {
      const y = 2.45 + i * 0.95;
      card(s, 0.6, y, 10.3, 0.8, H.white, `fee row ${i + 1}`, false);
      T(s, f.k.name, { x: 0.8, y, w: 3.2, h: 0.8, fontSize: 15, bold: true, valign: "middle" });
      T(s, f.mo, { x: 4.0, y, w: 1.4, h: 0.8, fontSize: 20, bold: true, color: f.k.c, valign: "middle" });
      for (let m = 0; m < 6; m++) {
        const on = m < f.m;
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.5 + m * 0.6, y: y + 0.22, w: 0.5, h: 0.36, rectRadius: 0.08, fill: { color: on ? f.k.c : "EEF2F6" }, line: { type: "none" }, objectName: `month ${m + 1}` });
        if (on) T(s, "M" + (m + 1), { x: 5.5 + m * 0.6, y: y + 0.22, w: 0.5, h: 0.36, fontSize: 10, bold: true, color: H.white, align: "center", valign: "middle" });
      }
      T(s, f.tot, { x: 9.2, y, w: 1.55, h: 0.8, fontSize: 18, bold: true, align: "right", valign: "middle" });
    });
    T(s, "Full course = monthly fee × months, excluding the one-time ₹399 admission.", { x: 0.6, y: 5.3, w: 10.3, h: 0.3, fontSize: 11, italic: true, color: H.graphite });
    // Bolo app strip
    card(s, 0.6, 5.75, 10.3, 0.9, H.tealSoft, "bolo strip", false);
    circleIcon(s, "appW", 0.8, 5.88, 0.64, H.teal, "Bolo app");
    T(s, [{ text: "Bolo practice app, free with admission", options: { bold: true, color: H.teal, breakLine: true } },
          { text: "Stories, grammar, conversation & speaking practice, with translations in 10 Indian languages." }],
      { x: 1.6, y: 5.8, w: 9.1, h: 0.8, fontSize: 13, valign: "middle" });
    // admission card
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 11.15, y: 2.05, w: 1.58, h: 4.6, rectRadius: 0.15, fill: { color: H.deep }, line: { type: "none" }, objectName: "admission card" });
    T(s, "ONE-TIME ADMISSION", { x: 11.25, y: 2.2, w: 1.4, h: 0.5, fontSize: 10, bold: true, color: H.sun, charSpacing: 1, align: "center" });
    T(s, "₹399", { x: 11.15, y: 2.7, w: 1.58, h: 0.6, fontSize: 28, bold: true, color: H.white, align: "center" });
    const perks = ["Switch courses", "Extend anytime", "Study materials", "Bolo app, free"];
    perks.forEach((p, i) => {
      const y = 3.5 + i * 0.75;
      s.addImage({ data: ic.checkW, x: 11.78, y, w: 0.32, h: 0.32 });
      T(s, p, { x: 11.2, y: y + 0.34, w: 1.48, h: 0.34, fontSize: 11, bold: true, color: H.white, align: "center" });
    });
    s.addNotes("Fees are monthly and inclusive of taxes: no big lump sum, you pay one month at a time. Full-course totals are shown for transparency. The ₹399 admission is paid once: it lets you switch courses, extend anytime, and includes study materials and the Bolo practice app, with stories, grammar and speaking practice and translations in 10 Indian languages.");
  }

  // =====================================================================
  // 10. CTA
  pres.addSection({ title: "Join" });
  {
    const s = pres.addSlide({ masterName: "LWS Dark", sectionTitle: "Join" });
    s.addImage({ data: logo, x: 0.6, y: 0.5, w: 0.55, h: 0.55 });
    T(s, "Learn With Smile", { x: 1.28, y: 0.5, w: 4, h: 0.55, fontSize: 18, bold: true, color: H.white, valign: "middle" });
    T(s, "06 · JOIN A BATCH", { x: 0.6, y: 1.45, w: 6, h: 0.35, fontSize: 12, bold: true, color: H.sun, charSpacing: 2 });
    T(s, [{ text: "Chalo, ", options: { color: H.sun } }, { text: "let's speak!", options: { color: H.white } }],
      { x: 0.6, y: 1.8, w: 8, h: 0.95, fontSize: 48, bold: true });
    T(s, "Your seat in a batch of about 6 is three steps away.", { x: 0.6, y: 2.75, w: 7.5, h: 0.45, fontSize: 18, color: "D6EFE5" });
    const steps = [
      ["Pick your course", "Basic, Interactive or Intermediate: we confirm your level today."],
      ["Pick a timing", "Afternoon, evening or night IST. We send batch details in writing."],
      ["Start speaking", "Pay ₹399 admission + your first month. Bolo app unlocks right away."],
    ];
    steps.forEach(([h, b], i) => {
      const x = 0.6 + i * 2.75, y = 3.55;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 2.55, h: 2.4, rectRadius: 0.15, fill: { color: H.white, transparency: 90 }, line: { color: "2E8C6E", width: 0.75 }, objectName: `step ${i + 1}` });
      s.addShape(pres.shapes.OVAL, { x: x + 0.22, y: y + 0.22, w: 0.6, h: 0.6, fill: { color: H.sun }, line: { type: "none" } });
      T(s, String(i + 1), { x: x + 0.22, y: y + 0.22, w: 0.6, h: 0.6, fontSize: 20, bold: true, color: H.ink, align: "center", valign: "middle" });
      T(s, h, { x: x + 0.22, y: y + 0.95, w: 2.15, h: 0.4, fontSize: 17, bold: true, color: H.white });
      T(s, b, { x: x + 0.22, y: y + 1.35, w: 2.15, h: 0.95, fontSize: 13, color: "D6EFE5" });
    });
    T(s, "No payment to book. Fees inclusive of taxes, billed monthly.", { x: 0.6, y: 6.3, w: 8, h: 0.35, fontSize: 13, italic: true, color: "B7DCCD" });

    // contact card
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.15, y: 0.9, w: 3.6, h: 5.75, rectRadius: 0.2, fill: { color: H.white }, line: { type: "none" }, objectName: "contact card" });
    const qr = await QR.toBuffer("https://wa.me/919674479949?text=" + encodeURIComponent("Hi! I attended the consultation and want to join a batch."), { margin: 1, width: 600, color: { dark: "#14213D", light: "#FFFFFF" } });
    s.addImage({ data: "image/png;base64," + qr.toString("base64"), x: 9.95, y: 1.15, w: 2.0, h: 2.0, altText: "QR code: chat with Learn With Smile on WhatsApp", objectName: "whatsapp qr" });
    T(s, "Scan to book on WhatsApp", { x: 9.35, y: 3.18, w: 3.2, h: 0.3, fontSize: 12, bold: true, color: H.green, align: "center" });
    const cts = [["wa", "25D366", "WhatsApp or call", "+91 96744 79949"], ["mail", H.indigo, "Email", "info@learnwithsmile.app"], ["globe", H.green, "Website", "learnwithsmile.app"]];
    cts.forEach(([k, col, l, v], i) => {
      const y = 3.75 + i * 0.9;
      circleIcon(s, k, 9.45, y, 0.55, col, l);
      T(s, l, { x: 10.15, y: y - 0.02, w: 2.5, h: 0.26, fontSize: 11, color: H.graphite });
      T(s, v, { x: 10.15, y: y + 0.24, w: 2.55, h: 0.32, fontSize: 14, bold: true });
    });
    s.addNotes("Close with a clear next step. Ask each person which course felt right, and what timing works. We'll send batch details on WhatsApp and email in writing. To start: ₹399 one-time admission plus the first month. Booking is free, no pressure; if they want to think, the QR code opens WhatsApp with a ready message. We reply 10am to midnight IST every day.");
  }

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})().catch((e) => { console.error(e); process.exit(1); });
