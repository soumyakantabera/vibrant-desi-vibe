/**
 * Static prerender for the GitHub Pages deploy.
 *
 * Why this exists
 * ---------------
 * Before this step the Pages build shipped a single `index.html` with an empty
 * `<div id="root">`, plus a `404.html` copy as an SPA fallback. That has two
 * fatal SEO consequences:
 *
 *   1. Every URL except `/` was served **with HTTP status 404**, because Pages
 *      only falls back to 404.html for paths it cannot resolve. Google drops
 *      404s from the index outright, so 13 of the site's 14 pages could not
 *      rank at all, no matter how good the metadata was.
 *   2. The body had no text. Googlebot renders JavaScript (slowly, on a second
 *      pass), but GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot
 *      and Bingbot largely do not. To those crawlers the site was blank.
 *
 * This script renders every route to real HTML on disk, so each URL returns 200
 * with its content and metadata already in the markup. The SPA still boots and
 * takes over navigation exactly as before.
 *
 * Run after `vite build --config vite.config.pages.ts`.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const DIST = "dist";
const ENTRY = path.resolve("dist-prerender/prerender-entry.js");

const mod = await import(pathToFileURL(ENTRY).href);
const {
  ALL_PATHS,
  headFor,
  renderPath,
  buildLlmsTxt,
  buildLlmsFullTxt,
  LLMS_PART_FILES,
  buildLlmsJson,
  buildFactsJson,
  buildOpenApi,
  buildAiPlugin,
  buildGptInstructions,
  htmlToMarkdown,
  markdownPathFor,
  metaFor,
  pageMarkdown,
  BLOG_POSTS,
  actualWordCounts,
  sitemapUrls,
  REDIRECTS,
  MOVED_MARKDOWN,
  pageLabel,
  OLD_COUNTRY_CODES,
} = mod;

const today = new Date().toISOString().slice(0, 10);

/* ------------------------------------------------- blog metadata assertions */

/**
 * `wordCount` and `headline` in a BlogPosting are factual claims about the
 * page. Both are declared in src/lib/blog.ts rather than derived at render time
 * (see `actualWordCounts` for why), so both can drift the moment somebody edits
 * a paragraph. Fail the build rather than ship markup that quietly lies.
 */
{
  const actual = actualWordCounts();
  for (const post of BLOG_POSTS) {
    const real = actual[post.slug];
    if (real === undefined) {
      throw new Error(
        `prerender: blog post "${post.slug}" has no body in src/content/blog/index.ts`,
      );
    }
    // 5% tolerance: the declared figure is a claim about article length, not a
    // checksum, and a one-word typo fix should not fail a build.
    const drift = Math.abs(real - post.wordCount) / real;
    if (drift > 0.05) {
      throw new Error(
        `prerender: ${post.slug} declares wordCount ${post.wordCount} but the body is ${real} words. ` +
          "Update wordCount (and readingTime) in src/lib/blog.ts.",
      );
    }
    if (post.headline?.length > 110 || post.title.length > 110) {
      throw new Error(
        `prerender: ${post.slug} headline is ${post.title.length} chars; Google truncates BlogPosting headline at 110.`,
      );
    }
  }
}

/* ------------------------------------------------------------------ utils */

/**
 * Expected canonical for a path, used only to assert that the SSR-rendered head
 * actually came out right. The head itself is produced by TanStack merging the
 * root and route `head()` results during SSR — reproducing it here by hand
 * would double every tag and let the static and runtime heads drift apart.
 */
function expectedCanonical(pathname) {
  const head = headFor(pathname);
  return head.links.find((l) => l.rel === "canonical")?.href;
}

/* --------------------------------------------------------------- template */

/**
 * The pristine Vite SPA shell — index.html with an empty #root and the hashed
 * asset tags. This script overwrites dist/index.html with the prerendered home
 * page, so a second run would otherwise read its own output back as the
 * template and stack a duplicate head onto every page. Cache the clean shell
 * outside dist/ and reuse it when the file on disk is no longer pristine.
 */
const SHELL_CACHE = path.resolve("dist-prerender/spa-shell.html");

function loadTemplate() {
  const html = fs.readFileSync(path.join(DIST, "index.html"), "utf8");

  if (html.includes('<div id="root"></div>')) {
    fs.writeFileSync(SHELL_CACHE, html);
    return html;
  }
  if (fs.existsSync(SHELL_CACHE)) {
    return fs.readFileSync(SHELL_CACHE, "utf8");
  }
  throw new Error(
    "prerender: dist/index.html is already prerendered and no clean shell is cached.\n" +
      "Run `bun run build:pages` to regenerate it before prerendering.",
  );
}

const template = loadTemplate();

/**
 * Strip the tags index.html carries as a bare-SPA fallback. Each route now
 * emits its own title, description, keywords, canonical and icons through the
 * head pipeline, and leaving these in would produce two <title>, two
 * <meta name="description"> and two <meta name="keywords"> tags on every
 * prerendered page.
 */
function stripFallbackHead(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\s+name="description"[^>]*>\s*/i, "")
    .replace(/<meta\s+name="keywords"[^>]*>\s*/i, "")
    .replace(/<link\s+rel="icon"[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="apple-touch-icon"[^>]*>\s*/gi, "");
}

/** Tags the SSR head duplicates from what Vite already injected. */
function dedupeSsrHead(ssrHead) {
  return (
    ssrHead
      .replace(/<meta\s+charSet="[^"]*"\s*\/?>/gi, "")
      .replace(/<meta\s+name="viewport"[^>]*\/?>/gi, "")
      // Vite injects the hashed stylesheet into index.html already.
      .replace(/<link\s+rel="stylesheet"\s+href="[^"]*\/assets\/[^"]*"[^>]*\/?>/gi, "")
      // So are the font preconnects, and the <noscript> fallback that asks for
      // the font stylesheets — index.html carries both already.
      .replace(
        /<link\s+rel="preconnect"\s+href="https:\/\/fonts\.(googleapis|gstatic)\.com"[^>]*\/?>/gi,
        "",
      )
      .replace(/<noscript>[\s\S]*?<\/noscript>/gi, "")
      // The boot gate too: index.html carries it above every stylesheet, which
      // is the only place it works (a classic script waits for the stylesheets
      // declared before it). The SSR shell renders its own copy for the hosts
      // that serve it directly; here it would be a second, later, redundant one.
      .replace(/<script data-boot="[^"]*">[\s\S]*?<\/script>/g, "")
      .replace(/<style data-boot="[^"]*">[\s\S]*?<\/style>/g, "")
      .replace(/ data-precedence="[^"]*"/g, "")
  );
}

/**
 * Marks the head tags that the client will re-render through <HeadContent/>.
 *
 * Once React mounts it owns the document head, but it appends rather than
 * replaces — so without this the prerendered canonical and JSON-LD would sit
 * alongside React's copies, and after a client-side navigation the page would
 * carry the *previous* page's canonical. `src/main.tsx` removes everything
 * carrying this attribute just before mounting. Crawlers that never run JS keep
 * the full static head, which is the whole point of prerendering.
 *
 * Stylesheets, preconnects and preloads are deliberately not marked: dropping
 * and re-adding those would cause a visible flash of unstyled content.
 */
function tagPrerendered(head) {
  return head
    .replace(/<title>/g, '<title data-prerender="1">')
    .replace(/<meta /g, '<meta data-prerender="1" ')
    .replace(/<link rel="(canonical|alternate|describedby)"/g, '<link data-prerender="1" rel="$1"')
    .replace(
      /<script type="application\/ld\+json">/g,
      '<script data-prerender="1" type="application/ld+json">',
    );
}

const HTML_TAG = /<html[^>]*>/i;

function buildPage(pathname, ssrHtml) {
  const ssrHead = tagPrerendered(
    dedupeSsrHead(ssrHtml.slice(ssrHtml.indexOf("<head>") + 6, ssrHtml.indexOf("</head>"))),
  );
  const ssrBody = ssrHtml.slice(ssrHtml.indexOf("<body>") + 6, ssrHtml.lastIndexOf("</body>"));

  let out = stripFallbackHead(template);
  out = out.replace(HTML_TAG, '<html lang="en-IN">');
  // The page's short name for WhatsApp first messages, read by the client
  // (src/lib/use-page-label.client.ts) so the browser does not need the
  // whole site's metadata to name the page a visitor tapped from.
  const label = String(pageLabel(pathname) ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;");
  const labelMeta = `<meta data-prerender="1" name="lws-page" content="${label}" data-path="${pathname}"/>`;
  out = out.replace("</head>", `  ${ssrHead}\n  ${labelMeta}\n  </head>`);
  out = out.replace('<div id="root"></div>', `<div id="root">${ssrBody}</div>`);
  return out;
}

/* -------------------------------------------------------------- prerender */

function writeFile(rel, contents) {
  const dest = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, contents);
}

/* ------------------------------------------------------------ deep links */
// Every answer-shaped anchor on every page (FAQ questions, article headings,
// course sections, roadmap months, syllabus modules, the "Short answer"
// box), read from the rendered HTML — so the published list can only name
// anchors that exist. Written to /llms-anchors.txt and /anchors.json.
const SKIP_ANCHOR =
  /^(root|main-content|native-heading|why-different-title|ladder-title|class-split-title|roadmap-title|coverage-title)$|-title$/;
function stripTags(html) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}
function anchorsIn(html) {
  const out = [];
  const seen = new Set();
  const re = /<(h2|h3|details|section|article|div|span)\b[^>]*\sid="([^"]+)"[^>]*>/g;
  let m;
  while ((m = re.exec(html))) {
    const [, tag, id] = m;
    if (SKIP_ANCHOR.test(id) || seen.has(id)) continue;
    const rest = html.slice(re.lastIndex, re.lastIndex + 4000);
    let label = "";
    if (tag === "h2" || tag === "h3") {
      label = stripTags(rest.slice(0, rest.indexOf(`</${tag}>`)));
    } else if (id === "fees") {
      label = "Fee and duration";
    } else if (id === "short-answer") {
      label = "Short answer";
    } else {
      const h = /<(h2|h3)\b[^>]*>([\s\S]*?)<\/\1>/.exec(rest);
      label = h ? stripTags(h[2]) : "";
    }
    if (!label) continue;
    seen.add(id);
    out.push({ id, label: label.slice(0, 140) });
  }
  return out;
}
const pageAnchors = [];
const SITE_URL = "https://www.learnwithsmile.app";
const rendered = [];
/** Markdown mirror of each page, reused below to build llms-full.txt. */
const docs = [];

for (const pathname of ALL_PATHS) {
  const ssrHtml = await renderPath(pathname);
  const page = buildPage(pathname, ssrHtml);

  // Guard against a silent head regression: if a route's `head()` stops firing,
  // the page still renders fine but ships with no canonical and no metadata,
  // which is exactly the failure mode this whole script exists to fix.
  const canonical = expectedCanonical(pathname);
  const canonicalCount = (page.match(/rel="canonical"/g) ?? []).length;
  const titleCount = (page.match(/<title[\s>]/g) ?? []).length;
  if (canonicalCount !== 1 || !page.includes(`rel="canonical" href="${canonical}"`)) {
    throw new Error(
      `prerender: ${pathname} has ${canonicalCount} canonical tags, expected exactly one pointing at ${canonical}`,
    );
  }
  if (titleCount !== 1) {
    throw new Error(`prerender: ${pathname} has ${titleCount} <title> tags, expected exactly one`);
  }
  for (const name of ["description", "keywords"]) {
    const count = (page.match(new RegExp(`<meta[^>]*\\sname="${name}"`, "g")) ?? []).length;
    if (count > 1) {
      throw new Error(
        `prerender: ${pathname} has ${count} <meta name="${name}"> tags, expected one`,
      );
    }
  }

  if (pathname === "/") {
    writeFile("index.html", page);
  } else {
    const slug = pathname.replace(/^\//, "");
    // Both forms: GitHub Pages resolves `/course-spoken-english` from `course-spoken-english.html`
    // without a redirect, and `/course-spoken-english/` from the directory index. Writing
    // both means neither form 404s and neither costs a redirect hop, while the
    // canonical tag keeps the no-slash URL as the single indexed version.
    writeFile(`${slug}.html`, page);
    writeFile(`${slug}/index.html`, page);
  }

  // The Markdown mirror, from the same render — `<page>.md` for an assistant
  // that wants this page's text without the markup, and the raw material for
  // llms-full.txt below.
  const doc = { ...metaFor(pathname), markdown: htmlToMarkdown(ssrHtml) };
  if (doc.markdown.length < 500) {
    throw new Error(
      `prerender: Markdown mirror for ${pathname} is only ${doc.markdown.length} chars — ` +
        "the page body is missing or htmlToMarkdown stopped matching the markup",
    );
  }
  docs.push(doc);
  writeFile(markdownPathFor(pathname).replace(/^\//, ""), pageMarkdown(doc, today));

  // Pages kept out of search stay out of the AI files too (src/lib/noindex.ts).
  if (!/name="robots"[^>]*noindex/.test(page)) {
    pageAnchors.push({ pathname, title: metaFor(pathname).title, anchors: anchorsIn(ssrHtml) });
  }
  rendered.push({ pathname, bytes: Buffer.byteLength(page) });
  console.log(
    `  prerendered ${pathname.padEnd(32)} ${(Buffer.byteLength(page) / 1024).toFixed(0)} kB` +
      ` · ${(doc.markdown.length / 1024).toFixed(1)} kB markdown`,
  );
}

// Keep /founder live so old links do not 404 on GitHub Pages. The copied
// HTML still canonicalises to /educator; the client route then sends people there.
for (const [from, to] of [["founder", "educator"]]) {
  fs.copyFileSync(path.join(DIST, `${to}.html`), path.join(DIST, `${from}.html`));
  fs.mkdirSync(path.join(DIST, from), { recursive: true });
  fs.copyFileSync(path.join(DIST, `${to}.html`), path.join(DIST, from, "index.html"));
  console.log(`  aliased   /${from} → /${to}`);
}

// Old country links (/gb, /us, /eu, /in …). Until December 2026 they showed
// fees for learners outside India. Courses are India only now: each /<cc> is
// a redirect to the home page, and /<cc>/<page> falls through to 404.html,
// whose boot script drops the prefix (src/lib/boot-script.ts). Not in
// ALL_PATHS, the sitemap or IndexNow.
{
  let homes = 0;
  for (const code of OLD_COUNTRY_CODES) {
    const slug = code.toLowerCase();
    if (fs.existsSync(path.join(DIST, `${slug}.html`)) || fs.existsSync(path.join(DIST, slug))) {
      throw new Error(`prerender: old country link /${slug} collides with a file in dist/`);
    }
    writeFile(
      `${slug}.html`,
      `<!doctype html>\n<html lang="en-IN"><head><meta charset="utf-8"><title>Moved</title>` +
        `<link rel="canonical" href="https://www.learnwithsmile.app/">` +
        `<meta name="robots" content="noindex, follow">` +
        `<meta http-equiv="refresh" content="0; url=/">` +
        `<script>location.replace("/"+location.search+location.hash)</script>` +
        `</head><body><p>Learn With Smile: <a href="/">https://www.learnwithsmile.app/</a></p></body></html>\n`,
    );
    homes++;
  }
  console.log(`  country   ${homes} old country links → /`);
}

// Moved and retired URLs (src/lib/redirects.ts). Pages has no 301, so each old
// path gets a static page: instant meta refresh, canonical to the new URL, and
// a plain link for anything that ignores both. Not in ALL_PATHS or the sitemap.
const SITE = "https://www.learnwithsmile.app";
// The deploy's IndexNow step submits the new ones, so Bing recrawls the old URL
// and sees the move. Written outside dist/ so it is not published.
fs.writeFileSync(
  path.resolve("dist-prerender/redirected-urls.txt"),
  Object.keys(REDIRECTS)
    .map((from) => `${SITE}${from}`)
    .join("\n") + "\n",
);
// The deploy's mirror count excludes these: they are aliases, not sitemap URLs.
fs.writeFileSync(
  path.resolve("dist-prerender/moved-markdown.txt"),
  MOVED_MARKDOWN.map((from) => `dist${markdownPathFor(from)}`).join("\n") + "\n",
);
for (const [from, to] of Object.entries(REDIRECTS)) {
  // A target may carry ?via= and a #section; the page is the part before them.
  const toPath = to.replace(/[?#].*$/, "");
  if (!ALL_PATHS.includes(toPath)) {
    throw new Error(`prerender: redirect ${from} → ${to} points at a page that is not built`);
  }
  if (ALL_PATHS.includes(from)) {
    throw new Error(`prerender: ${from} is both a live page and a redirect`);
  }
  const target = `${SITE}${toPath}`;
  const href = to.replace(/&/g, "&amp;");
  // Keep the visitor's own query (utm tags) and hash, on top of the target's.
  const merge =
    `var u=new URL(${JSON.stringify(to)},location.href);` +
    `new URLSearchParams(location.search).forEach(function(v,k){u.searchParams.set(k,v)});` +
    `if(location.hash)u.hash=location.hash;location.replace(u.href)`;
  const stub =
    `<!doctype html>\n<html lang="en-IN"><head><meta charset="utf-8">` +
    `<title>Moved</title>` +
    `<link rel="canonical" href="${target}">` +
    `<meta http-equiv="refresh" content="0; url=${href}">` +
    `<script>${merge}</script>` +
    `</head><body><p>This page has moved to <a href="${href}">${target}</a>.</p></body></html>\n`;
  const slug = from.replace(/^\//, "");
  writeFile(`${slug}.html`, stub);
  writeFile(`${slug}/index.html`, stub);
  // A Markdown mirror cannot redirect. Serve the new page's text at the old
  // .md path so assistants and GPT Actions built on the old URL keep working.
  const oldMd = path.join(DIST, markdownPathFor(from).replace(/^\//, ""));
  const newMd = path.join(DIST, markdownPathFor(toPath).replace(/^\//, ""));
  if (MOVED_MARKDOWN.includes(from)) fs.copyFileSync(newMd, oldMd);
  console.log(`  redirect  ${from} → ${to}`);
}

// Old course URL. Not in ALL_PATHS, so it stays out of the sitemap and llms.json.
// The file still has to exist: deploy checks it, and old links should not 404.
{
  const pathname = "/course-career-counselling";
  const ssrHtml = await renderPath(pathname);
  const page = buildPage(pathname, ssrHtml);
  const canonical = "https://www.learnwithsmile.app/course-career-counselling";
  if (!page.includes(`rel="canonical" href="${canonical}"`)) {
    throw new Error(`prerender: ${pathname} is missing its canonical`);
  }
  if (!page.includes("We do not offer career counselling")) {
    throw new Error(`prerender: ${pathname} still reads like a live course`);
  }
  writeFile("course-career-counselling.html", page);
  writeFile("course-career-counselling/index.html", page);
  console.log("  prerendered /course-career-counselling (not in the sitemap)");
}

/* ---------------------------------------------------------------- sitemap */

function xml(value) {
  return String(value)
    .replace(/&/g, "\u0026amp;")
    .replace(/</g, "\u0026lt;")
    .replace(/>/g, "\u0026gt;")
    .replace(/"/g, "\u0026quot;");
}

function sitemapEntry({ loc, lastmod, changefreq, priority, image, lang, video }) {
  return [
    "  <url>",
    `    <loc>${xml(loc)}</loc>`,
    ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority.toFixed(1)}</priority>`,
    `    <xhtml:link rel="alternate" hreflang="${lang ?? "en-IN"}" href="${xml(loc)}"/>`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${xml(loc)}"/>`,
    "    <image:image>",
    `      <image:loc>${xml(image.loc)}</image:loc>`,
    `      <image:title>${xml(image.title)}</image:title>`,
    "    </image:image>",
    ...(video
      ? [
          "    <video:video>",
          `      <video:thumbnail_loc>${xml(video.thumbnail)}</video:thumbnail_loc>`,
          `      <video:title>${xml(video.title)}</video:title>`,
          `      <video:description>${xml(video.description)}</video:description>`,
          `      <video:content_loc>${xml(video.content)}</video:content_loc>`,
          `      <video:duration>${video.seconds}</video:duration>`,
          ...(video.published
            ? [`      <video:publication_date>${video.published}</video:publication_date>`]
            : []),
          "      <video:family_friendly>yes</video:family_friendly>",
          "    </video:video>",
        ]
      : []),
    "  </url>",
  ].join("\n");
}

for (const required of ["/privacy", "/terms", "/refunds"]) {
  if (!ALL_PATHS.includes(required)) {
    throw new Error(`prerender: missing required path ${required} from ALL_PATHS`);
  }
}

const sitemapBody = sitemapUrls().map(sitemapEntry).join("\n");

writeFile(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n` +
    `        xmlns:xhtml="http://www.w3.org/1999/xhtml"\n` +
    `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"\n` +
    `        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n` +
    `${sitemapBody}\n</urlset>\n`,
);

/* ------------------------------------------- llms.txt + JSON + OpenAPI */

/**
 * The AI-readable layer. `src/lib/llms.ts` owns the content and the HTML →
 * Markdown conversion; this step just writes what it produces, from the same
 * `ALL_PATHS` walk that produced the pages and the sitemap, so they can
 * never disagree about what the site contains.
 *
 * Copies under `.well-known/` exist because some agents look there (RFC 8615)
 * rather than at the site root. Same bytes, same source.
 */
const llmsTxt = buildLlmsTxt(today);
const llmsJson = buildLlmsJson(today);
const openapi = buildOpenApi();
writeFile("llms.txt", llmsTxt);
for (const [part, file] of Object.entries(LLMS_PART_FILES)) {
  writeFile(file, buildLlmsFullTxt(docs, today, part));
}
writeFile("llms.json", llmsJson);
writeFile("facts.json", buildFactsJson(today));
{
  const abs = (p) => `${SITE_URL}${p === "/" ? "" : p}`;
  const total = pageAnchors.reduce((n, p) => n + p.anchors.length, 0);
  const lines = [
    "# Learn With Smile — deep links",
    "",
    `> Every answer on ${SITE_URL} has its own link: course sections, month-by-month roadmaps, syllabus modules, every FAQ question and every guide heading. Cite the exact link (page#anchor) so the reader lands on the answer, not the top of the page. ${total} anchors on ${pageAnchors.length} pages. Generated from the rendered pages on ${today}.`,
    "",
  ];
  for (const p of pageAnchors) {
    if (!p.anchors.length) continue;
    lines.push(`## ${p.title} — ${abs(p.pathname)}`, "");
    for (const a of p.anchors) lines.push(`- ${a.label} — ${abs(p.pathname)}#${a.id}`);
    lines.push("");
  }
  writeFile("llms-anchors.txt", lines.join("\n"));
  writeFile(
    "anchors.json",
    `${JSON.stringify(
      {
        updated: today,
        note: "Deep links to every answer. Cite url (page#anchor).",
        pages: pageAnchors
          .filter((p) => p.anchors.length)
          .map((p) => ({
            url: abs(p.pathname),
            title: p.title,
            anchors: p.anchors.map((a) => ({ label: a.label, url: `${abs(p.pathname)}#${a.id}` })),
          })),
      },
      null,
      2,
    )}\n`,
  );
  writeFile(".well-known/llms-anchors.txt", lines.join("\n"));
  console.log(
    `  deep links: ${total} anchors on ${pageAnchors.length} pages → llms-anchors.txt, anchors.json`,
  );
}
writeFile("openapi.json", openapi);
writeFile("ai-plugin.json", buildAiPlugin());
writeFile("chatgpt-actions.md", buildGptInstructions());
writeFile(".well-known/llms.txt", llmsTxt);
writeFile(".well-known/llms.json", llmsJson);
writeFile(".well-known/openapi.json", openapi);
writeFile(".well-known/ai-plugin.json", buildAiPlugin());
writeFile(".well-known/chatgpt-actions.md", buildGptInstructions());

/* ---------------------------------------------------------------- fee lock */
// One price list: India, in rupees. No foreign price may come back in a page,
// a title, a script or a machine file. Another company's "$10/hour"
// comparison is not our fee.
const COMPETITOR_HOURLY = /~?\$10\/hour/g;
const scriptLeak = /\$49|\$79|\$89|\$99|\$10(?!\/hour)(?!=)|\bUSD\b/;
const titleLeak = /<title>[^<]*(\$49|\$79|\$89|\$99|\bUSD\b)/i;
const scriptFiles = [];
const htmlFiles = [];
function walkFeeFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFeeFiles(full);
      continue;
    }
    if (entry.name.endsWith(".js")) scriptFiles.push(full);
    else if (entry.name.endsWith(".html")) htmlFiles.push(full);
  }
}
walkFeeFiles(DIST);
const leaks = [];
for (const file of scriptFiles) {
  const text = fs.readFileSync(file, "utf8").replace(COMPETITOR_HOURLY, "");
  if (scriptLeak.test(text)) leaks.push(path.relative(DIST, file));
}
for (const file of htmlFiles) {
  const text = fs.readFileSync(file, "utf8");
  if (titleLeak.test(text)) leaks.push(`${path.relative(DIST, file)} title`);
}
const rupeeLists = [
  "llms.txt",
  "llms-full.txt",
  "llms.json",
  "facts.json",
  "openapi.json",
  "chatgpt-actions.md",
  "ai-plugin.json",
  "robots.txt",
  "index.html",
  "course-spoken-english.html",
];
for (const rel of rupeeLists) {
  const text = fs.readFileSync(path.join(DIST, rel), "utf8").replace(COMPETITOR_HOURLY, "");
  if (!text.includes("₹1,199")) leaks.push(`${rel} missing the ₹1,199 starting fee`);
  if (/\$49|\$79|\$89|\$99|\bUSD\b/.test(text)) leaks.push(`${rel} has a foreign price`);
}
if (leaks.length) {
  throw new Error(`prerender: fee list failed the check:\n${leaks.join("\n")}`);
}

/* -------------------------------------------------------------------- log */

const totalKb = rendered.reduce((n, r) => n + r.bytes, 0) / 1024;
const mdKb = docs.reduce((n, d) => n + d.markdown.length, 0) / 1024;
console.log(
  `\n  ${rendered.length} routes prerendered (${totalKb.toFixed(0)} kB total).` +
    `\n  sitemap.xml, llms.txt, llms.json, llms-full.txt, openapi.json and ${docs.length} Markdown mirrors written (${mdKb.toFixed(0)} kB of text).`,
);
