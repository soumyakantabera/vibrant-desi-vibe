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
async function fadedBg(file, tintHex, keep) {
  // photo at `keep` opacity over a solid tint, full slide 13.333 x 7.5
  const W = 1600, Hh = 900;
  const img = await sharp(path.join(REPO, "src/assets", file)).resize(W, Hh, { fit: "cover", position: "attention" }).grayscale().toBuffer();
  const faded = await sharp(img).toColourspace("srgb").removeAlpha().ensureAlpha(keep).png().toBuffer();
  const buf = await sharp({ create: { width: W, height: Hh, channels: 3, background: "#" + tintHex } })
    .composite([{ input: faded }]).jpeg({ quality: 80 }).toBuffer();
  return "image/jpeg;base64," + buf.toString("base64");
}
async function roundPhoto(file, w, h, rIn) {
  const W = Math.round(w * 200), Hh = Math.round(h * 200), R = Math.round(rIn * 200);
  const mask = Buffer.from(`<svg width="${W}" height="${Hh}"><rect width="${W}" height="${Hh}" rx="${R}" ry="${R}" fill="#fff"/></svg>`);
  const buf = await sharp(path.join(REPO, "src/assets", file)).resize(W, Hh, { fit: "cover", position: "attention" })
    .composite([{ input: mask, blend: "dest-in" }]).png({ compressionLevel: 9 }).toBuffer();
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
    T(s, "FREE CONSULTATION  ·  DECEMBER 2026 EDITION", { x: 0.6, y: 1.4, w: 6.6, h: 0.35, fontSize: 12, bold: true, color: H.sun, charSpacing: 2 });
    T(s, [
      { text: "Speak English", options: { color: H.white, breakLine: true } },
      { text: "without freezing.", options: { color: H.sun } },
    ], { x: 0.6, y: 1.8, w: 6.7, h: 1.85, fontSize: 50, bold: true, valign: "top", lineSpacingMultiple: 0.95 });
    T(s, "Live spoken English classes in small batches: from your very first sentence to confident, spontaneous conversation at home and at work.",
      { x: 0.6, y: 3.72, w: 6.2, h: 0.95, fontSize: 17, color: "D6EFE5" });
    pill(s, "≈ 6 learners per batch", 0.6, 4.85, 2.35, "CC3A55", H.white, "pill batch", 12);
    pill(s, "100% live classes", 3.1, 4.85, 1.95, H.indigo, H.white, "pill live", 12);
    pill(s, "From ₹999 / month", 5.2, 4.85, 1.95, H.sun, H.ink, "pill price", 12);
    // three course tiles
    const tiles = [[COURSE.basic, "seed", "₹999/mo", "0FA374"], [COURSE.inter, "mic", "₹1,599/mo", H.violet], [COURSE.mid, "trend", "₹1,999/mo", H.indigo]];
    for (let i = 0; i < 3; i++) {
      const [k, ico, fee, fill] = tiles[i], x = 0.6 + i * 2.25;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 5.5, w: 2.1, h: 0.9, rectRadius: 0.14, fill: { color: fill }, line: { type: "none" }, objectName: k.name + " tile",
        shadow: { type: "outer", color: "000000", opacity: 0.25, blur: 6, offset: 2, angle: 90 } });
      s.addShape(pres.shapes.OVAL, { x: x + 0.14, y: 5.7, w: 0.5, h: 0.5, fill: { color: H.white }, line: { type: "none" } });
      s.addImage({ data: await iconOf(want[ico][0], fill), x: x + 0.26, y: 5.82, w: 0.26, h: 0.26 });
      T(s, k.nick.toUpperCase(), { x: x + 0.74, y: 5.66, w: 1.3, h: 0.24, fontSize: 9, bold: true, color: H.white, charSpacing: 1 });
      T(s, fee, { x: x + 0.74, y: 5.9, w: 1.3, h: 0.34, fontSize: 15, bold: true, color: H.white });
    }
    T(s, "500+ learners  ·  11 Indian states  ·  Taught in Hindi or English", { x: 0.6, y: 6.68, w: 6.6, h: 0.3, fontSize: 12, color: "B7DCCD" });

    // photo with offset block
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.0, y: 1.05, w: 4.85, h: 5.75, rectRadius: 0.3, fill: { color: H.sun }, line: { type: "none" }, objectName: "photo backer" });
    s.addImage({ data: await roundPhoto("hero-class.jpg", 4.85, 5.75, 0.3), x: 7.75, y: 0.8, w: 4.85, h: 5.75, altText: "Learners speaking in a live Learn With Smile class", objectName: "hero photo" });
    // speech bubbles
    const bubble = (t, x, y, w, fill, col, name) => {
      s.addShape(pres.shapes.ROUNDED_RECTANGULAR_CALLOUT, { x, y, w, h: 0.6, fill: { color: fill }, line: { type: "none" }, objectName: name,
        shadow: { type: "outer", color: "000000", opacity: 0.25, blur: 6, offset: 2, angle: 90 } });
      T(s, t, { x, y, w, h: 0.5, fontSize: 15, bold: true, color: col, align: "center", valign: "middle", objectName: name + " text" });
    };
    bubble("Hello! How are you?", 6.9, 1.35, 2.5, "CC3A55", H.white, "bubble hello");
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
    s.background = { data: await fadedBg(d.bg, TINT[k.c], d.bgKeep || 0.13) };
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

    // ---- gap we close: before -> after
    {
      const k1 = k.c, x = mx, w = cw * 2 + gap, y = 5.8;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.85, rectRadius: 0.15, fill: { color: H.white }, line: { color: H.border, width: 0.75 }, objectName: "gap we close" });
      s.addImage({ data: await iconOf(pi.PiLightningFill, k1), x: x + 0.15, y: y + 0.07, w: 0.17, h: 0.17 });
      T(s, "THE GAP WE CLOSE", { x: x + 0.37, y: y + 0.06, w: 3, h: 0.2, fontSize: 9, bold: true, color: k1, charSpacing: 1.2 });
      const py = y + 0.3, ph = 0.47, bw = 2.5;
      // before
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.13, y: py, w: bw, h: ph, rectRadius: 0.1, fill: { color: H.white }, line: { color: "E8735B", width: 1 }, objectName: "before" });
      s.addImage({ data: await iconOf(pi.PiSmileySadFill, "E8735B"), x: x + 0.22, y: py + 0.1, w: 0.27, h: 0.27 });
      T(s, d.gap[0], { x: x + 0.56, y: py, w: bw - 0.5, h: ph, fontSize: 10.5, italic: true, color: H.ink, valign: "middle" });
      // arrow
      s.addShape(pres.shapes.RIGHT_ARROW, { x: x + 0.13 + bw + 0.05, y: py + 0.11, w: 0.32, h: 0.25, fill: { color: k1 }, line: { type: "none" }, objectName: "gap arrow" });
      // after
      const ax = x + 0.13 + bw + 0.42, aw = w - (ax - x) - 0.13;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: ax, y: py, w: aw, h: ph, rectRadius: 0.1, fill: { color: k1 }, line: { type: "none" }, objectName: "after" });
      s.addImage({ data: await iconOf(pi.PiSmileyFill, H.sun), x: ax + 0.09, y: py + 0.1, w: 0.27, h: 0.27 });
      T(s, d.gap[1], { x: ax + 0.43, y: py, w: aw - 0.5, h: ph, fontSize: 10.5, bold: true, color: H.white, valign: "middle" });
    }
    {
      const col = pal[2], x = mx + 2 * (cw + gap), [l, t] = d.strip[2];
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 5.8, w: cw, h: 0.85, rectRadius: 0.15, fill: { color: TINT[col] }, line: { type: "none" }, objectName: "strip " + l });
      s.addShape(pres.shapes.OVAL, { x: x + 0.15, y: 5.93, w: 0.38, h: 0.38, fill: { color: col }, line: { type: "none" } });
      s.addImage({ data: await iconOf(pi.PiBriefcaseFill, H.white), x: x + 0.24, y: 6.02, w: 0.2, h: 0.2 });
      T(s, l.toUpperCase(), { x: x + 0.63, y: 5.9, w: cw - 0.72, h: 0.2, fontSize: 9, bold: true, color: col, charSpacing: 1.2 });
      T(s, t, { x: x + 0.63, y: 6.1, w: cw - 0.72, h: 0.5, fontSize: 11 });
    }
    s.addNotes(d.notes);
  };

  await courseSlide(COURSE.basic, {
    kicker: "02 · Course 1 · Zero to Hero", bg: "spoken-english.jpg", pal: ["04815B", "B35F00", "2F5BEA"], stepWord: "Module", fee: "₹999", only: "taught in Hindi or English",
    lv: [0, 2], lvText: "Beginner → Elementary (A1–A2)", grammar: true, dur: "6 months · extendable", lang: "Hindi or English",
    mods: [
      { lab: "Module 1", t: "Build the Base", icon: pi.PiCubeFill, body: ["To be: am · is · are", "Sentence building", "Nouns & articles", "Pronouns & possessives", "This · that · these · those", "Formal vs informal greetings"] },
      { lab: "Module 2", t: "Daily Life English", icon: pi.PiSunFill, body: ["Present simple tense", "Verbs: go · have · do", "Always · usually · never", "Prepositions: in · on · at", "Common phrasal verbs", "Meetings: simple phrases & updates"] },
      { lab: "Module 3", t: "Real Conversations", icon: pi.PiChatsCircleFill, body: ["Family, friends & home", "Shopping & prices", "Asking directions", "Requests: can / could", "Weather & feelings", "Phone etiquette", "Interview: “tell me about yourself”"] },
    ],
    gap: ["“I can't build a full sentence.”", "“Now I introduce myself and chat daily!”"], strip: [["The gap we close", ""], ["You'll be able to", "Introduce yourself and handle daily talk."], ["At work", "Self-intros, greetings and simple meeting phrases."]],
    notes: "Basic Spoken English, our Zero to Hero course. Point to the left panel first: it takes you from A1 to A2, six months, two live 90-minute classes a week, taught in Hindi or English so nobody gets lost. Every class is 30 minutes of grammar, then a full hour of speaking. With about 6 people in the batch, you get roughly 10 minutes of speaking each class; in a 30-student class it would be about 2. Then walk the three modules: build the base, daily-life English, real conversations including phone etiquette and 'tell me about yourself'. ₹999 a month, inclusive of taxes, and extendable if you need more time.",
  });
  await courseSlide(COURSE.inter, {
    kicker: "02 · Course 2 · Speak freely", bg: "interactive-speaking.jpg", bgKeep: 0.08, pal: ["7A5AF0", "CC3A55", "0B7F73"], stepWord: "Month", fee: "₹1,599", only: "100% speaking, every class",
    lv: [0, 3], lvText: "Hesitant to spontaneous (A1–B1)", grammar: false, dur: "3 months · extendable", lang: "English",
    mods: [
      { lab: "Month 1", t: "Confident Conversations", icon: pi.PiHandshakeFill, body: ["Icebreakers & small talk", "Active listening", "Pronunciation & rhythm", "Overcoming hesitation", "Daily speaking routine", "Formal introductions at work"] },
      { lab: "Month 2", t: "Expanding Expression", icon: pi.PiMegaphoneFill, body: ["Opinions & polite debate", "Group discussions", "Storytelling techniques", "Idioms & role-plays", "Handling interruptions", "Team meetings & status updates"] },
      { lab: "Month 3", t: "Spontaneous Speaking", icon: pi.PiLightningFill, body: ["Impromptu speaking", "Public speaking basics", "Thinking on your feet", "Networking simulations", "Mock HR interviews (STAR)", "Final presentation"] },
    ],
    gap: ["“I know the words. I just freeze.”", "“Now I speak up without preparing!”"], strip: [["The gap we close", ""], ["You'll be able to", "Speak without preparing, in any situation."], ["At work", "Meetings, status updates, intros and HR rounds."]],
    notes: "Interactive Speaking is for the person who says 'I know English, but I freeze'. Left panel: A1 to B1 in three months, and all 90 minutes of every class are speaking; no grammar lectures. In a batch of about 6, that's around 15 minutes of speaking each per class. Month 1 removes hesitation, Month 2 builds expression through debates and storytelling, Month 3 is spontaneous speaking: impromptu talks, networking, mock HR interviews with the STAR method and a final presentation. ₹1,599 a month, inclusive of taxes.",
  });
  await courseSlide(COURSE.mid, {
    kicker: "02 · Course 3 · Level up", bg: "presentation.jpg", pal: ["2F5BEA", "0B7F73", "7A5AF0"], stepWord: "Stage", itemGap: 0.045, fee: "₹1,999", only: "writing included: all 4 skills",
    lv: [1, 4], lvText: "Elementary → Upper-int. (A2–B2)", grammar: true, commLabel: "speak · write · listen · read", dur: "4 months · extendable", lang: "English", fs: 11,
    mods: [
      { lab: "Stage 1", t: "Foundation", icon: pi.PiStackFill, body: [{ h: "GRAMMAR" }, { p: "8 parts of speech · tenses & articles · subject–verb agreement · questions" }, { h: "SPEAKING" }, "Listen–speak–read–write", "Sounds & word stress", "60–90 sec timed talks", "Cut um, ah, like", "Formal tone & polite phrasing"] },
      { lab: "Stage 2", t: "Expanding & Connecting", icon: pi.PiLinkFill, body: [{ h: "GRAMMAR" }, { p: "Connectors & modals" }, { h: "SPEAKING" }, "Declining invitations", "Summarising points", "Describing experiences", "Negotiation skills", "Meetings: clarify, agree, follow up", "Talks, podcasts & news"] },
      { lab: "Stage 3", t: "Fluency & Confidence", icon: pi.PiRocketLaunchFill, body: [{ h: "GRAMMAR" }, { p: "Conditionals: 0, 1st, 2nd" }, { h: "SPEAKING" }, "Debates & problem-solving", "Agree, disagree, interrupt politely", "2–3 min talks + Q&A", "Mock interviews & presentations", "Role-play & storytelling"] },
    ],
    gap: ["“My tenses slip, fillers pile up.”", "“Now I present, negotiate & write right!”"], strip: [["The gap we close", ""], ["You'll be able to", "Present, negotiate and write accurately."], ["At work", "Lead meetings with a formal, polished tone."]],
    notes: "Intermediate is for people who can already speak but want to be accurate and professional. Left panel: A2 to B2 in four months; each class is 30 minutes grammar and an hour of communication across all four skills, and writing is included, which is unique to this course. Batch of about 6 again, so you're speaking every class. Three stages: foundation, expanding and connecting ideas, then fluency and confidence with debates, 2–3 minute talks with Q&A, mock interviews and presentations. Practice runs through: vocabulary for work and current events, daily recordings, shadow speaking and flashcards. ₹1,999 a month, inclusive of taxes.",
  });

  // =====================================================================
  // 8. COMPARE
  pres.addSection({ title: "Compare & fees" });
  {
    const s = content("Compare & fees", "03 · Side by side", "Compare the courses");
    const cols = [
      { k: COURSE.basic, ico: "seed", gapQ: "“I can't build a sentence.”", gapA: "Everyday conversations", lv: [0, 2], m: 6, gm: true, lang: "Hindi or English", work: "Greetings, simple meeting phrases, “tell me about yourself”", sk: [1, 1, 1, 0], fee: "₹999" },
      { k: COURSE.inter, ico: "mic", gapQ: "“I know it, but I freeze.”", gapA: "Speaking on the spot", lv: [0, 3], m: 3, gm: false, lang: "English", work: "Team meetings, formal intros, mock HR interviews (STAR)", sk: [1, 1, 1, 0], fee: "₹1,599" },
      { k: COURSE.mid, ico: "trend", gapQ: "“Tenses slip, fillers pile up.”", gapA: "Accurate, polished English", lv: [1, 4], m: 4, gm: true, lang: "English", work: "Formal tone, meetings, mock interviews & presentations", sk: [1, 1, 1, 1], fee: "₹1,999" },
    ];
    const rows = [
      ["gap", "The gap it closes", 0.62, pi.PiLightningFill],
      ["lv", "Level", 0.42, pi.PiChartLineUpFill],
      ["dur", "Duration", 0.42, pi.PiCalendarFill],
      ["cls", "Each 90-min class", 0.42, pi.PiClockFill],
      ["lang", "Taught in", 0.34, pi.PiTranslateFill],
      ["work", "Work English", 0.52, pi.PiBriefcaseFill],
      ["sk", "Skills", 0.42, pi.PiSparkleFill],
      ["fee", "Fee", 0.5, pi.PiTagFill],
    ];
    const rowCols = ["04815B", "2F5BEA", "B35F00", "7A5AF0", "0B7F73", "CC3A55", "2F5BEA", "04815B"];
    const x0 = 2.85, cw = 3.16, gap = 0.2, ry0 = 2.47;
    // headers
    for (let c = 0; c < 3; c++) {
      const C2 = cols[c], x = x0 + c * (cw + gap);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.55, w: cw, h: 0.82, rectRadius: 0.15, fill: { color: C2.k.c }, line: { type: "none" }, objectName: C2.k.name + " header" });
      s.addShape(pres.shapes.OVAL, { x: x + 0.15, y: 1.71, w: 0.5, h: 0.5, fill: { color: H.white }, line: { type: "none" } });
      s.addImage({ data: await iconOf(want[C2.ico][0], C2.k.c), x: x + 0.27, y: 1.83, w: 0.26, h: 0.26 });
      T(s, C2.k.nick.toUpperCase(), { x: x + 0.78, y: 1.63, w: cw - 0.9, h: 0.2, fontSize: 9, bold: true, color: H.white, charSpacing: 1.2 });
      T(s, C2.k.name, { x: x + 0.78, y: 1.84, w: cw - 0.85, h: 0.42, fontSize: 15, bold: true, color: H.white, fontFace: HEAD, valign: "middle", fit: "shrink" });
    }
    let ry = ry0;
    for (let r = 0; r < rows.length; r++) {
      const [key, label, rh, Ico] = rows[r];
      const band = r % 2 === 0;
      // label cell
      if (band) s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: ry, w: 2.1, h: rh, fill: { color: H.paper }, line: { type: "none" } });
      s.addShape(pres.shapes.OVAL, { x: 0.7, y: ry + rh / 2 - 0.14, w: 0.28, h: 0.28, fill: { color: rowCols[r] }, line: { type: "none" } });
      s.addImage({ data: await iconOf(Ico, H.white), x: 0.76, y: ry + rh / 2 - 0.08, w: 0.16, h: 0.16 });
      T(s, label, { x: 1.08, y: ry, w: 1.6, h: rh, fontSize: 11.5, bold: true, valign: "middle" });
      for (let c = 0; c < 3; c++) {
        const C2 = cols[c], col = C2.k.c, x = x0 + c * (cw + gap), cx = x + cw / 2;
        if (band) s.addShape(pres.shapes.RECTANGLE, { x, y: ry, w: cw, h: rh, fill: { color: TINT[col] }, line: { type: "none" } });
        const mid = ry + rh / 2;
        if (key === "gap") T(s, [{ text: C2.gapQ, options: { italic: true, color: H.graphite, breakLine: true } }, { text: "→  ", options: { bold: true, color: col } }, { text: C2.gapA, options: { bold: true, color: col } }],
          { x: x + 0.1, y: ry, w: cw - 0.2, h: rh, fontSize: 11, align: "center", valign: "middle" });
        if (key === "lang") T(s, C2.lang, { x: x + 0.1, y: ry, w: cw - 0.2, h: rh, fontSize: 11.5, bold: true, align: "center", valign: "middle" });
        if (key === "work") T(s, C2.work, { x: x + 0.15, y: ry, w: cw - 0.3, h: rh, fontSize: 10.5, align: "center", valign: "middle" });
        if (key === "lv") ["A1", "A2", "B1", "B2"].forEach((l, i) => {
          const on = i >= C2.lv[0] && i < C2.lv[1], bx = cx - 1.19 + i * 0.61;
          s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: bx, y: mid - 0.14, w: 0.55, h: 0.28, rectRadius: 0.06, fill: { color: on ? col : H.white }, line: { color: on ? col : H.border, width: 0.75 } });
          T(s, l, { x: bx, y: mid - 0.14, w: 0.55, h: 0.28, fontSize: 10, bold: true, color: on ? H.white : "9AA5B4", align: "center", valign: "middle" });
        });
        if (key === "dur") {
          const sx = cx - 1.35;
          for (let m = 0; m < 6; m++) s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: sx + m * 0.34, y: mid - 0.12, w: 0.29, h: 0.24, rectRadius: 0.05, fill: { color: m < C2.m ? col : "E3E7EC" }, line: { type: "none" } });
          T(s, `${C2.m} months`, { x: sx + 2.1, y: ry, w: 0.9, h: rh, fontSize: 11.5, bold: true, color: col, valign: "middle" });
        }
        if (key === "cls") {
          const bw = 2.7, bx = cx - bw / 2;
          if (C2.gm) {
            s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: bx, y: mid - 0.14, w: bw / 3 - 0.03, h: 0.28, rectRadius: 0.06, fill: { color: H.sun }, line: { type: "none" } });
            T(s, "30 grammar", { x: bx, y: mid - 0.14, w: bw / 3 - 0.03, h: 0.28, fontSize: 9, bold: true, align: "center", valign: "middle" });
          }
          const sx = C2.gm ? bx + bw / 3 : bx, sw = C2.gm ? bw * 2 / 3 : bw;
          s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: sx, y: mid - 0.14, w: sw, h: 0.28, rectRadius: 0.06, fill: { color: col }, line: { type: "none" } });
          T(s, C2.gm ? "60 min speaking" : "90 min, all speaking", { x: sx, y: mid - 0.14, w: sw, h: 0.28, fontSize: 9, bold: true, color: H.white, align: "center", valign: "middle" });
        }
        if (key === "sk") {
          const names = [c === 1 ? "Public speaking" : "Speak", "Read", "Listen", "Write"], icos = [pi.PiMicrophoneFill, pi.PiBookOpenFill, pi.PiEarFill, pi.PiPencilSimpleFill];
          const ws = [c === 1 ? 1.25 : 0.62, 0.56, 0.62, 0.56];
          let sx = cx - ws.reduce((a, b) => a + b, 0) / 2;
          for (let j = 0; j < 4; j++) {
            const on = C2.sk[j];
            s.addImage({ data: await iconOf(icos[j], on ? col : "C8CFD8"), x: sx, y: mid - 0.09, w: 0.18, h: 0.18 });
            T(s, names[j], { x: sx + 0.21, y: mid - 0.12, w: ws[j] - 0.2, h: 0.24, fontSize: 9, bold: !!on, color: on ? H.ink : "9AA5B4", valign: "middle" });
            sx += ws[j];
          }
        }
        if (key === "fee") T(s, [{ text: C2.fee, options: { fontSize: 19, bold: true, color: col, fontFace: HEAD } }, { text: "  / month", options: { fontSize: 11, color: H.graphite } }],
          { x: x + 0.1, y: ry, w: cw - 0.2, h: rh, align: "center", valign: "middle" });
      }
      ry += rh;
    }
    // all courses strip
    const all = [["users", "04815B", "≈ 6 per batch"], ["video", "2F5BEA", "2 live classes / week"], ["cal", "7A5AF0", "Flexible timings"], ["arrows", "B35F00", "Extendable"], ["appW", "0B7F73", "Free Bolo app"]];
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 6.2, w: 12.13, h: 0.46, rectRadius: 0.23, fill: { color: H.paper }, line: { type: "none" }, objectName: "all courses" });
    T(s, "ALL COURSES", { x: 0.85, y: 6.2, w: 1.4, h: 0.46, fontSize: 10, bold: true, color: H.green, charSpacing: 1.5, valign: "middle" });
    all.forEach(([ico, col, t], i) => {
      const x = 2.3 + i * 2.1;
      circleIcon(s, ico, x, 6.27, 0.32, col, t);
      T(s, t, { x: x + 0.4, y: 6.2, w: 1.7, h: 0.46, fontSize: 11, bold: true, valign: "middle" });
    });
    s.addNotes("Here's everything side by side. Point to the person's column from slide 2. The key differences: medium of instruction (only Basic is in Hindi), how much grammar versus pure speaking, and whether writing is included (only Intermediate). Every course shares the same format: about 6 learners, 2 live classes a week, flexible timings, extendable, and the free Bolo practice app.");
  }

  // =====================================================================
  // 9. FEES
  {
    const s = content("Compare & fees", "04 · Fees", "Simple monthly fees. No lump sum.");
    T(s, "Pay one month at a time. All fees inclusive of taxes.", { x: 0.6, y: 1.5, w: 9, h: 0.4, fontSize: 15, color: H.graphite });
    const fees = [
      { k: COURSE.basic, ico: "seed", mo: "₹999", m: 6, tot: "₹5,994" },
      { k: COURSE.inter, ico: "mic", mo: "₹1,599", m: 3, tot: "₹4,797" },
      { k: COURSE.mid, ico: "trend", mo: "₹1,999", m: 4, tot: "₹7,996" },
    ];
    T(s, "PER MONTH", { x: 4.05, y: 2.08, w: 1.4, h: 0.26, fontSize: 10, bold: true, color: H.graphite, charSpacing: 1.2 });
    T(s, "COURSE LENGTH (MONTHS)", { x: 5.55, y: 2.08, w: 3.6, h: 0.26, fontSize: 10, bold: true, color: H.graphite, charSpacing: 1.2 });
    T(s, "FULL COURSE", { x: 9.2, y: 2.08, w: 1.5, h: 0.26, fontSize: 10, bold: true, color: H.graphite, charSpacing: 1.2, align: "center" });
    fees.forEach((f, i) => {
      const y = 2.45 + i * 0.95, col = f.k.c;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y, w: 10.3, h: 0.8, rectRadius: 0.15, fill: { color: TINT[col] }, line: { type: "none" }, objectName: `fee row ${i + 1}` });
      circleIcon(s, f.ico, 0.78, y + 0.14, 0.52, col, f.k.name);
      T(s, [{ text: f.k.nick.toUpperCase(), options: { fontSize: 9, bold: true, color: col, charSpacing: 1.2, breakLine: true } }, { text: f.k.name, options: { fontSize: 14, bold: true, fontFace: HEAD } }],
        { x: 1.45, y, w: 2.6, h: 0.8, valign: "middle" });
      T(s, f.mo, { x: 4.05, y, w: 1.4, h: 0.8, fontSize: 21, bold: true, color: col, valign: "middle", fontFace: HEAD });
      for (let m = 0; m < 6; m++) {
        const on = m < f.m;
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 5.55 + m * 0.58, y: y + 0.21, w: 0.5, h: 0.38, rectRadius: 0.08, fill: { color: on ? col : H.white }, line: { color: on ? col : H.border, width: 0.75 }, objectName: `month ${m + 1}` });
        T(s, "M" + (m + 1), { x: 5.55 + m * 0.58, y: y + 0.21, w: 0.5, h: 0.38, fontSize: 10, bold: true, color: on ? H.white : "B9C2CE", align: "center", valign: "middle" });
      }
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.25, y: y + 0.16, w: 1.45, h: 0.48, rectRadius: 0.24, fill: { color: H.white }, line: { color: col, width: 1.25 }, objectName: `total ${i + 1}` });
      T(s, f.tot, { x: 9.25, y: y + 0.16, w: 1.45, h: 0.48, fontSize: 16, bold: true, align: "center", valign: "middle", fontFace: HEAD });
    });
    T(s, "Full course = monthly fee × months, excluding the one-time ₹399 admission.", { x: 0.6, y: 5.3, w: 10.3, h: 0.3, fontSize: 11, italic: true, color: H.graphite });
    // Bolo app strip
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 5.75, w: 10.3, h: 0.9, rectRadius: 0.15, fill: { color: H.teal }, line: { type: "none" }, objectName: "bolo strip" });
    s.addShape(pres.shapes.OVAL, { x: 0.8, y: 5.88, w: 0.64, h: 0.64, fill: { color: H.white }, line: { type: "none" } });
    s.addImage({ data: await iconOf(pi.PiDeviceMobileSpeakerFill, H.teal), x: 0.96, y: 6.04, w: 0.32, h: 0.32 });
    T(s, [{ text: "Bolo practice app, free with admission", options: { bold: true, color: H.sun, breakLine: true } },
          { text: "Stories, grammar, conversation & speaking practice, with translations in 10 Indian languages.", options: { color: H.white } }],
      { x: 1.6, y: 5.8, w: 9.1, h: 0.8, fontSize: 13, valign: "middle" });
    // admission card
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 11.15, y: 2.05, w: 1.58, h: 4.6, rectRadius: 0.15, fill: { color: H.deep }, line: { type: "none" }, objectName: "admission card" });
    T(s, "ONE-TIME ADMISSION", { x: 11.25, y: 2.2, w: 1.4, h: 0.5, fontSize: 10, bold: true, color: H.sun, charSpacing: 1, align: "center" });
    T(s, "₹399", { x: 11.15, y: 2.7, w: 1.58, h: 0.6, fontSize: 28, bold: true, color: H.white, align: "center" });
    const perks = [["Switch courses", pi.PiSwapFill, "2F5BEA"], ["Extend anytime", pi.PiCalendarPlusFill, "B35F00"], ["Study materials", pi.PiFilesFill, "7A5AF0"], ["Bolo app, free", pi.PiDeviceMobileSpeakerFill, "CC3A55"]];
    for (let i = 0; i < perks.length; i++) {
      const [p, Ico, col] = perks[i], y = 3.45 + i * 0.78;
      s.addShape(pres.shapes.OVAL, { x: 11.74, y, w: 0.4, h: 0.4, fill: { color: col }, line: { type: "none" } });
      s.addImage({ data: await iconOf(Ico, H.white), x: 11.83, y: y + 0.09, w: 0.22, h: 0.22 });
      T(s, p, { x: 11.2, y: y + 0.42, w: 1.48, h: 0.3, fontSize: 11, bold: true, color: H.white, align: "center" });
    }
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
      ["Start speaking", "Pay ₹399 admission + your first month. The Bolo app comes free."],
    ];
    for (let i = 0; i < steps.length; i++) {
      const [h, b] = steps[i];
      const x = 0.6 + i * 2.75, y = 3.55;
      const sc = [H.violet, H.indigo, "CC3A55"][i], si = [pi.PiCompassFill, pi.PiClockFill, pi.PiMicrophoneStageFill][i];
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 2.55, h: 2.4, rectRadius: 0.15, fill: { color: sc }, line: { type: "none" }, objectName: `step ${i + 1}`,
        shadow: { type: "outer", color: "000000", opacity: 0.25, blur: 8, offset: 3, angle: 90 } });
      s.addShape(pres.shapes.OVAL, { x: x + 0.22, y: y + 0.22, w: 0.6, h: 0.6, fill: { color: H.white }, line: { type: "none" } });
      T(s, String(i + 1), { x: x + 0.22, y: y + 0.22, w: 0.6, h: 0.6, fontSize: 20, bold: true, color: sc, align: "center", valign: "middle" });
      s.addImage({ data: await iconOf(si, H.white), x: x + 1.95, y: y + 0.3, w: 0.42, h: 0.42, transparency: 25 });
      T(s, h, { x: x + 0.22, y: y + 0.95, w: 2.15, h: 0.4, fontSize: 17, bold: true, color: H.white });
      T(s, b, { x: x + 0.22, y: y + 1.35, w: 2.15, h: 0.95, fontSize: 13, color: H.white });
    }
    pill(s, "No payment to book", 0.6, 6.25, 2.2, H.sun, H.ink, "pill nopay", 12);
    pill(s, "Fees incl. taxes", 2.95, 6.25, 1.9, H.white, H.deep, "pill tax", 12);
    pill(s, "Billed monthly", 5.0, 6.25, 1.75, "0FA374", H.white, "pill monthly", 12);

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
