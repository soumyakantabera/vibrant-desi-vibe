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
const opentype = require("opentype.js");
const _fb = fs.readFileSync(path.join(REPO, "reports/consultation-deck/fonts/DMSans-Regular.ttf")); const DMS = opentype.parse(_fb.buffer.slice(_fb.byteOffset, _fb.byteOffset + _fb.byteLength));
const adv = (t) => [...t].reduce((a, c) => a + (DMS.charToGlyph(c).advanceWidth || 600), 0);
function nLines(text, fs, wIn) {
  const maxW = wIn * 72 * 1.0; let lines = 1, cur = "";
  for (const word of text.split(" ")) {
    const t = cur ? cur + " " + word : word;
    if (adv(t) * fs / DMS.unitsPerEm > maxW && cur) { lines++; cur = word; } else cur = t;
  }
  return lines;
}
const _ic = new Map();
async function iconOf(Comp, color) { const k = Comp.name + color; if (!_ic.has(k)) _ic.set(k, await icon(Comp, color)); return _ic.get(k); }
const TINT = { "04815B": "E6F6EF", "0B7F73": "E3F4F1", "B35F00": "FEF4DC", "7A5AF0": "F0ECFE", "CC3A55": "FDECEA", "2F5BEA": "EAF0FE" };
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
  // 3–5. COURSES (one detailed template)
  pres.addSection({ title: "Courses" });
  const courseSlide = async (k, d) => {
    const s = content("Courses", d.kicker, k.name);
    // price block
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 10.25, y: 0.4, w: 2.48, h: 1.07, rectRadius: 0.15, fill: { color: k.c }, line: { type: "none" }, objectName: "price block" });
    T(s, d.fee, { x: 10.25, y: 0.46, w: 2.48, h: 0.58, fontSize: 30, bold: true, color: H.white, align: "center", valign: "middle" });
    T(s, "per month · incl. taxes", { x: 10.25, y: 1.03, w: 2.48, h: 0.3, fontSize: 11, color: H.white, align: "center" });
    // only-here pill
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.45, y: 0.36, w: 3.6, h: 0.36, rectRadius: 0.18, fill: { color: H.sunSoft }, line: { type: "none" }, objectName: "only here" });
    s.addImage({ data: ic.star, x: 6.58, y: 0.415, w: 0.25, h: 0.25 });
    T(s, [{ text: "Only here: ", options: { bold: true, color: H.saffron } }, { text: d.only }], { x: 6.9, y: 0.36, w: 3.1, h: 0.36, fontSize: 11, valign: "middle" });

    // ---- at-a-glance panel
    const px = 0.6, pw = 3.35, ix = 0.85, iw = 2.85;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px, y: 1.65, w: pw, h: 5.0, rectRadius: 0.15, fill: { color: H.paper }, line: { type: "none" }, objectName: "at a glance" });
    const lab = (t, y) => T(s, t, { x: ix, y, w: iw, h: 0.24, fontSize: 10, bold: true, color: H.graphite, charSpacing: 1.2 });
    lab("YOUR LEVEL JOURNEY (CEFR)", 1.83);
    const bw = (iw - 0.15) / 4;
    ["A1", "A2", "B1", "B2"].forEach((l, i) => {
      const on = i >= d.lv[0] && i < d.lv[1];
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: ix + i * (bw + 0.05), y: 2.1, w: bw, h: 0.46, rectRadius: 0.08, fill: { color: on ? k.c : H.white }, line: { color: on ? k.c : H.border, width: 0.75 }, objectName: "level " + l });
      T(s, l, { x: ix + i * (bw + 0.05), y: 2.1, w: bw, h: 0.46, fontSize: 15, bold: true, color: on ? H.white : "9AA5B4", align: "center", valign: "middle" });
    });
    T(s, d.lvText, { x: ix, y: 2.62, w: iw, h: 0.26, fontSize: 11, color: H.graphite });
    lab("EVERY 90-MINUTE CLASS", 3.03);
    if (d.grammar) {
      const g = iw / 3;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: ix, y: 3.3, w: g - 0.03, h: 0.4, rectRadius: 0.07, fill: { color: H.sun }, line: { type: "none" }, objectName: "grammar block" });
      T(s, [{ text: "30 min", options: { bold: true, breakLine: true } }, { text: "grammar", options: { fontSize: 8 } }], { x: ix, y: 3.3, w: g - 0.03, h: 0.4, fontSize: 10, align: "center", valign: "middle" });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: ix + g, y: 3.3, w: iw - g, h: 0.4, rectRadius: 0.07, fill: { color: k.c }, line: { type: "none" }, objectName: "speaking block" });
      T(s, [{ text: "60 min", options: { bold: true, breakLine: true } }, { text: d.commLabel || "speaking & communication", options: { fontSize: 8 } }], { x: ix + g, y: 3.3, w: iw - g, h: 0.4, fontSize: 10, color: H.white, align: "center", valign: "middle" });
    } else {
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: ix, y: 3.3, w: iw, h: 0.4, rectRadius: 0.07, fill: { color: k.c }, line: { type: "none" }, objectName: "speaking block" });
      T(s, [{ text: "90 min", options: { bold: true, breakLine: true } }, { text: "100% speaking & communication", options: { fontSize: 8 } }], { x: ix, y: 3.3, w: iw, h: 0.4, fontSize: 10, color: H.white, align: "center", valign: "middle" });
    }
    const rows = [
      ["cal", "DURATION", d.dur],
      ["globe", "TAUGHT IN", d.lang],
      ["video", "LIVE CLASSES", "2 a week · 90 min each"],
      ["users", "BATCH · YOU SPEAK EVERY CLASS", null],
      ["clock", "TIMINGS", "Flexible IST slots"],
    ];
    rows.forEach(([ico, l, v], i) => {
      const y = 3.95 + i * 0.53;
      circleIcon(s, ico, ix, y + 0.03, 0.4, ["B35F00", "0B7F73", "CC3A55", "04815B", "2F5BEA"][i], l);
      T(s, l, { x: ix + 0.52, y, w: iw - 0.5, h: 0.2, fontSize: 9, bold: true, color: H.graphite, charSpacing: 0.8 });
      if (v) T(s, v, { x: ix + 0.52, y: y + 0.2, w: iw - 0.5, h: 0.27, fontSize: 12.5, bold: true });
      else {
        for (let j = 0; j < 6; j++) s.addImage({ data: j === 0 ? ic.userY : ic.userG, x: ix + 0.52 + j * 0.25, y: y + 0.21, w: 0.23, h: 0.23, objectName: "learner " + (j + 1) });
        T(s, "≈ 6", { x: ix + 2.08, y: y + 0.2, w: 0.7, h: 0.27, fontSize: 12.5, bold: true });
      }
    });

    // ---- modules (colourful cards)
    const mx = 4.2, cw = 2.71, gap = 0.2;
    const pal = d.pal;
    for (let i = 0; i < d.mods.length; i++) {
      const m = d.mods[i], col = pal[i], x = mx + i * (cw + gap), y = 1.65, h = 3.98, hh = 0.85;
      card(s, x, y, cw, h, H.white, `${m.lab} card`);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: cw, h: hh, rectRadius: 0.15, fill: { color: col }, line: { type: "none" }, objectName: m.lab + " header" });
      s.addShape(pres.shapes.RECTANGLE, { x, y: y + hh - 0.2, w: cw, h: 0.2, fill: { color: col }, line: { type: "none" }, objectName: m.lab + " header base" });
      s.addShape(pres.shapes.OVAL, { x: x + 0.18, y: y + 0.15, w: 0.56, h: 0.56, fill: { color: H.white }, line: { type: "none" }, objectName: m.lab + " icon circle" });
      s.addImage({ data: await iconOf(m.icon, col), x: x + 0.3, y: y + 0.27, w: 0.32, h: 0.32, objectName: m.lab + " icon" });
      T(s, m.lab.toUpperCase(), { x: x + 0.86, y: y + 0.1, w: cw - 0.95, h: 0.22, fontSize: 9, bold: true, color: H.white, charSpacing: 1.2 });
      T(s, m.t, { x: x + 0.86, y: y + 0.3, w: cw - 0.95, h: 0.5, fontSize: 14, bold: true, color: H.white, fontFace: HEAD, valign: "middle" });
      // items
      const check = await iconOf(pi.PiCheckCircleFill, col);
      const fs = d.fs || 12, lineH = fs * 0.0185, cpl = Math.round((cw - 0.6) * (fs === 12 ? 11.4 : 12.4));
      let cy = y + hh + 0.16;
      for (const b of m.body) {
        if (b.h) {
          T(s, b.h, { x: x + 0.2, y: cy, w: cw - 0.35, h: 0.2, fontSize: 9, bold: true, color: col, charSpacing: 1.2 });
          cy += 0.24;
        } else if (b.p) {
          const n = nLines(b.p, fs, cw - 0.35);
          T(s, b.p, { x: x + 0.2, y: cy, w: cw - 0.35, h: n * lineH + 0.04, fontSize: fs });
          cy += n * lineH + 0.1;
        } else {
          const n = nLines(b, fs, cw - 0.6);
          s.addImage({ data: check, x: x + 0.2, y: cy + 0.015, w: 0.17, h: 0.17 });
          T(s, b, { x: x + 0.45, y: cy, w: cw - 0.6, h: n * lineH + 0.04, fontSize: fs });
          cy += n * lineH + (d.itemGap ?? 0.075);
        }
      }
      // progress
      const py = y + h - 0.38;
      T(s, `${d.stepWord} ${i + 1} of 3`, { x: x + 0.2, y: py - 0.02, w: 1.2, h: 0.2, fontSize: 9, bold: true, color: H.graphite });
      for (let j = 0; j < 3; j++) s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 1.3 + j * 0.42, y: py + 0.03, w: 0.36, h: 0.1, rectRadius: 0.05, fill: { color: j <= i ? col : "E3E7EC" }, line: { type: "none" }, objectName: `progress ${j + 1}` });
    }

    // ---- bottom strip
    const sIcons = [pi.PiTargetFill, pi.PiBriefcaseFill, d.lastIcon || pi.PiUserCircleFill];
    for (let i = 0; i < d.strip.length; i++) {
      const [l, t] = d.strip[i], col = pal[i], x = mx + i * (cw + gap);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 5.8, w: cw, h: 0.85, rectRadius: 0.15, fill: { color: TINT[col] }, line: { type: "none" }, objectName: "strip " + l });
      s.addShape(pres.shapes.OVAL, { x: x + 0.15, y: 5.93, w: 0.38, h: 0.38, fill: { color: col }, line: { type: "none" } });
      s.addImage({ data: await iconOf(sIcons[i], H.white), x: x + 0.24, y: 6.02, w: 0.2, h: 0.2 });
      T(s, l.toUpperCase(), { x: x + 0.63, y: 5.9, w: cw - 0.72, h: 0.2, fontSize: 9, bold: true, color: col, charSpacing: 1.2 });
      T(s, t, { x: x + 0.63, y: 6.1, w: cw - 0.72, h: 0.5, fontSize: 11 });
    }
    s.addNotes(d.notes);
  };

  await courseSlide(COURSE.basic, {
    kicker: "02 · Course 1 · Zero to Hero", pal: ["04815B", "B35F00", "2F5BEA"], stepWord: "Module", fee: "₹999", only: "taught in Hindi or English",
    lv: [0, 2], lvText: "Beginner → Elementary (A1–A2)", grammar: true, dur: "6 months · extendable", lang: "Hindi or English",
    mods: [
      { lab: "Module 1", t: "Build the Base", icon: pi.PiCubeFill, body: ["To be: am · is · are", "Sentence building", "Nouns & articles", "Pronouns & possessives", "This · that · these · those", "Formal vs informal greetings"] },
      { lab: "Module 2", t: "Daily Life English", icon: pi.PiSunFill, body: ["Present simple tense", "Verbs: go · have · do", "Always · usually · never", "Prepositions: in · on · at", "Common phrasal verbs", "Meetings: simple phrases & updates"] },
      { lab: "Module 3", t: "Real Conversations", icon: pi.PiChatsCircleFill, body: ["Family, friends & home", "Shopping & prices", "Asking directions", "Requests: can / could", "Weather & feelings", "Phone etiquette", "Interview: “tell me about yourself”"] },
    ],
    strip: [["You'll be able to", "Introduce yourself and handle daily talk."], ["At work", "Self-intros, greetings and simple meeting phrases."], ["Best for", "Beginners and students starting from scratch."]],
    notes: "Basic Spoken English, our Zero to Hero course. Point to the left panel first: it takes you from A1 to A2, six months, two live 90-minute classes a week, taught in Hindi or English so nobody gets lost. Every class is 30 minutes of grammar, then a full hour of speaking. With about 6 people in the batch, you get roughly 10 minutes of speaking each class; in a 30-student class it would be about 2. Then walk the three modules: build the base, daily-life English, real conversations including phone etiquette and 'tell me about yourself'. ₹999 a month, inclusive of taxes, and extendable if you need more time.",
  });
  await courseSlide(COURSE.inter, {
    kicker: "02 · Course 2 · Speak freely", pal: ["7A5AF0", "CC3A55", "0B7F73"], stepWord: "Month", fee: "₹1,599", only: "100% speaking, every class",
    lv: [0, 3], lvText: "Hesitant to spontaneous (A1–B1)", grammar: false, dur: "3 months · extendable", lang: "English",
    mods: [
      { lab: "Month 1", t: "Confident Conversations", icon: pi.PiHandshakeFill, body: ["Icebreakers & small talk", "Active listening", "Pronunciation & rhythm", "Overcoming hesitation", "Daily speaking routine", "Formal introductions at work"] },
      { lab: "Month 2", t: "Expanding Expression", icon: pi.PiMegaphoneFill, body: ["Opinions & polite debate", "Group discussions", "Storytelling techniques", "Idioms & role-plays", "Handling interruptions", "Team meetings & status updates"] },
      { lab: "Month 3", t: "Spontaneous Speaking", icon: pi.PiLightningFill, body: ["Impromptu speaking", "Public speaking basics", "Thinking on your feet", "Networking simulations", "Mock HR interviews (STAR)", "Final presentation"] },
    ],
    strip: [["You'll be able to", "Speak without preparing, in any situation."], ["At work", "Meetings, status updates, intros and HR rounds."], ["Best for", "People who understand English but hesitate."]],
    notes: "Interactive Speaking is for the person who says 'I know English, but I freeze'. Left panel: A1 to B1 in three months, and all 90 minutes of every class are speaking; no grammar lectures. In a batch of about 6, that's around 15 minutes of speaking each per class. Month 1 removes hesitation, Month 2 builds expression through debates and storytelling, Month 3 is spontaneous speaking: impromptu talks, networking, mock HR interviews with the STAR method and a final presentation. ₹1,599 a month, inclusive of taxes.",
  });
  await courseSlide(COURSE.mid, {
    kicker: "02 · Course 3 · Level up", pal: ["2F5BEA", "0B7F73", "7A5AF0"], stepWord: "Stage", lastIcon: pi.PiArrowsClockwiseFill, itemGap: 0.045, fee: "₹1,999", only: "writing included: all 4 skills",
    lv: [1, 4], lvText: "Elementary → Upper-int. (A2–B2)", grammar: true, commLabel: "speak · write · listen · read", dur: "4 months · extendable", lang: "English", fs: 11,
    mods: [
      { lab: "Stage 1", t: "Foundation", icon: pi.PiStackFill, body: [{ h: "GRAMMAR" }, { p: "8 parts of speech · tenses & articles · subject–verb agreement · questions" }, { h: "SPEAKING" }, "Listen–speak–read–write", "Sounds & word stress", "60–90 sec timed talks", "Cut um, ah, like", "Formal tone & polite phrasing"] },
      { lab: "Stage 2", t: "Expanding & Connecting", icon: pi.PiLinkFill, body: [{ h: "GRAMMAR" }, { p: "Connectors & modals" }, { h: "SPEAKING" }, "Declining invitations", "Summarising points", "Describing experiences", "Negotiation skills", "Meetings: clarify, agree, follow up", "Talks, podcasts & news"] },
      { lab: "Stage 3", t: "Fluency & Confidence", icon: pi.PiRocketLaunchFill, body: [{ h: "GRAMMAR" }, { p: "Conditionals: 0, 1st, 2nd" }, { h: "SPEAKING" }, "Debates & problem-solving", "Agree, disagree, interrupt politely", "2–3 min talks + Q&A", "Mock interviews & presentations", "Role-play & storytelling"] },
    ],
    strip: [["You'll be able to", "Present, negotiate and write accurately."], ["At work", "Lead meetings with a formal, polished tone."], ["Every week", "Vocabulary, recordings, shadowing, flashcards."]],
    notes: "Intermediate is for people who can already speak but want to be accurate and professional. Left panel: A2 to B2 in four months; each class is 30 minutes grammar and an hour of communication across all four skills, and writing is included, which is unique to this course. Batch of about 6 again, so you're speaking every class. Three stages: foundation, expanding and connecting ideas, then fluency and confidence with debates, 2–3 minute talks with Q&A, mock interviews and presentations. Practice runs through: vocabulary for work and current events, daily recordings, shadow speaking and flashcards. ₹1,999 a month, inclusive of taxes.",
  });

  // =====================================================================
  // 8. COMPARE
  pres.addSection({ title: "Compare & fees" });
  {
    const s = content("Compare & fees", "03 · Side by side", "Compare the courses");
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
    const s = content("Compare & fees", "04 · Fees", "Simple monthly fees. No lump sum.");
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
    T(s, "05 · JOIN A BATCH", { x: 0.6, y: 1.45, w: 6, h: 0.35, fontSize: 12, bold: true, color: H.sun, charSpacing: 2 });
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
