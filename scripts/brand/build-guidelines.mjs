// Builds the LearnAble brand guidelines: brand/guidelines.html -> brand/LearnAble-Brand-Guidelines.pdf
// plus PNG previews of every page in brand/guidelines-pages/. Run: node scripts/brand/build-guidelines.mjs
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { sunnySvg } from "./sunny.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");

const ROOT = path.resolve(".");
const BRAND = path.join(ROOT, "brand");
const svg = (name) => fs.readFileSync(path.join(BRAND, "logo", `${name}.svg`), "utf8").replace(/<\?xml[^>]*>/, "");
const font = (pkg, file) => `url("file://${path.join(ROOT, "node_modules/@fontsource", pkg, "files", file)}")`;
const sunny = (mood = "happy", size = 120, mono = null) => sunnySvg(mood, mono, size);

/* ---------- colour ---------- */
const lum = (hex) => {
  const c = hex.replace("#", "").match(/../g).map((h) => parseInt(h, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const rgb = (hex) => hex.replace("#", "").match(/../g).map((h) => parseInt(h, 16)).join(" ");
const cmyk = (hex) => {
  const [r, g, b] = hex.replace("#", "").match(/../g).map((h) => parseInt(h, 16) / 255);
  const k = 1 - Math.max(r, g, b);
  if (k === 1) return "0 0 0 100";
  return [r, g, b].map((v) => Math.round(((1 - v - k) / (1 - k)) * 100)).concat(Math.round(k * 100)).join(" ");
};
const PRIMARY = [
  { name: "Sunny Orange", hex: "#F28C28", role: "Sunny, highlights, illustration" },
  { name: "Sprout Green", hex: "#7FCFA4", role: "Growth, success, leaves" },
  { name: "Ink", hex: "#2B2A33", role: "Text, outlines, icons" },
  { name: "Cream", hex: "#FFF8EF", role: "Backgrounds, paper" },
];
const SUPPORT = [
  { name: "Ember", hex: "#B04C08", role: "Orange text, links" },
  { name: "Deep Leaf", hex: "#276B4A", role: "Green text, correct answers" },
  { name: "Sunshine", hex: "#FFD66B", role: "Stars, rewards, app icon" },
  { name: "Sky", hex: "#A9DAF5", role: "Memory activities, calm areas" },
  { name: "Peach", hex: "#FFE6CC", role: "Soft orange fill" },
  { name: "Mint", hex: "#DDF3E6", role: "Soft green fill" },
  { name: "Muted", hex: "#655E70", role: "Secondary text" },
  { name: "Line", hex: "#EADFCF", role: "Borders, dividers" },
];
const dark = (hex) => lum(hex) < 0.3;
const swatch = (c, big) => `
  <div class="sw ${big ? "big" : ""}" style="background:${c.hex};color:${dark(c.hex) ? "#FFF8EF" : "#2B2A33"}">
    <div><b>${c.name}</b><span>${c.role}</span></div>
    <dl><dt>HEX</dt><dd>${c.hex}</dd><dt>RGB</dt><dd>${rgb(c.hex)}</dd><dt>CMYK</dt><dd>${cmyk(c.hex)}</dd></dl>
  </div>`;

/* ---------- reusable bits ---------- */
const logoH = svg("learnable-logo-horizontal-full");
const logoHRev = svg("learnable-logo-horizontal-reverse");
const logoHBlack = svg("learnable-logo-horizontal-black");
const logoHWhite = svg("learnable-logo-horizontal-white");
const logoStack = svg("learnable-logo-stacked-full");
const logoStackRev = svg("learnable-logo-stacked-reverse");
const wordmark = svg("learnable-wordmark-full");
const appIcon = svg("learnable-app-icon");
const symbol = svg("learnable-symbol-full");

const sprout = (w = 80, c1 = "#7FCFA4", c2 = "#276B4A") =>
  `<svg viewBox="30 0 62 34" width="${w}"><path d="M60 30 C60 22 60 18 60 12" stroke="${c2}" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M60 18 C48 6 34 10 34 18 C42 26 54 24 60 18 Z" fill="${c1}" stroke="${c2}" stroke-width="3" stroke-linejoin="round"/><path d="M60 14 C72 2 88 6 88 14 C80 22 66 20 60 14 Z" fill="${c1}" stroke="${c2}" stroke-width="3" stroke-linejoin="round"/></svg>`;
const star = (s = 40, f = "#FFD66B") => `<svg viewBox="0 0 24 24" width="${s}" height="${s}"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="${f}" stroke="#B04C08" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const phone = (img, w = 300, extra = "") => `<div class="phone" style="width:${w}px;${extra}"><img src="assets/${img}.jpg" alt=""></div>`;
const em = (e) => `<span class="emo">${e}</span>`;

let n = 0;
const pages = [];
const page = (title, body, { cls = "", section = "", bg = "" } = {}) => {
  n += 1;
  const num = String(n).padStart(2, "0");
  pages.push(`<section class="page ${cls}" ${bg ? `style="background:${bg}"` : ""}>
    ${section ? `<p class="kicker">${section}</p>` : ""}
    ${title ? `<h2 class="ptitle">${title}</h2>` : ""}
    ${body}
    <footer class="pfoot"><span>LearnAble Brand Guidelines · Version 1.0 · 2026</span><span>${num}</span></footer>
  </section>`);
};

/* ================= PAGES ================= */

// 01 Cover
page("", `
  <div class="cover">
    <div class="cover-l">
      <div class="cover-logo">${logoH}</div>
      <h1>Brand<br>Guidelines</h1>
      <p class="lead">An inclusive learning companion for children aged 3 to 12.<br>Version 1.0 · 2026</p>
    </div>
    <div class="cover-r">
      <div class="sunburst"></div>
      ${sunny("cheer", 560)}
      <div class="float f1">${em("🔤")}</div><div class="float f2">${em("🔢")}</div><div class="float f3">${em("🧩")}</div><div class="float f4">${star(84)}</div>
    </div>
  </div>`, { cls: "cover-page" });

// 02 Contents
const toc = [
  ["01", "Brand foundation", "Story, mission, values, audience, personality"],
  ["02", "Logo", "Construction, versions, colour, space, size, misuse"],
  ["03", "Meet Sunny", "Our mascot, moods and how to use them"],
  ["04", "Colour", "Palette, values and accessible pairings"],
  ["05", "Typography", "Typefaces, scale and setting text for young readers"],
  ["06", "Visual language", "Pictures, icons, patterns and shapes"],
  ["07", "Product", "UI components and app screens"],
  ["08", "Brand in use", "Social, print, rewards and merchandise"],
  ["09", "Voice & motion", "How LearnAble speaks and moves"],
];
page("Contents", `<ol class="toc">${toc.map(([k, t, d]) => `<li><span class="tn">${k}</span><div><b>${t}</b><span>${d}</span></div></li>`).join("")}</ol>`, { section: "Inside" });

// 03 Story
page("Every child can learn.<br><span class='o'>At their own pace.</span>", `
  <div class="two">
    <div class="prose">
      <p class="big">LearnAble is a calm, friendly learning app for children who need a little extra support with reading, numbers, memory and everyday words.</p>
      <p>Many learning apps are fast, noisy and built around winning. Children who learn differently are often left behind by timers, crowded screens and instructions they cannot read yet.</p>
      <p>LearnAble takes the opposite approach. Every instruction can be heard aloud. Nothing is timed. Wrong answers get a gentle hint, not a buzzer. Each screen asks one thing at a time, with big buttons and clear pictures.</p>
      <p>For grown-ups, LearnAble shows what has been practised and where more practice could help, in plain, kind language. It supports learning. It never diagnoses.</p>
    </div>
    <div class="story-art">
      <div class="blob" style="background:#FFE6CC"></div>
      ${sunny("happy", 340)}
      <div class="quote">“The name says it plainly: every child is <b>able</b> to <b>learn</b>.”</div>
    </div>
  </div>`, { section: "01 · Brand foundation" });

// 04 Mission, vision, values
const values = [
  ["🔊", "Clear", "One idea per screen. Plain words, big type, audio for every instruction."],
  ["🐢", "Patient", "No timers, no rush, no penalties. Try again as many times as you need."],
  ["🌱", "Kind", "Encouragement over correction. Effort is celebrated, not just right answers."],
  ["🤝", "Inclusive", "Designed with children who learn differently, not adapted for them later."],
  ["🛡️", "Safe", "We collect as little as possible and never sell, track or compare children."],
];
page("Mission, vision & values", `
  <div class="mv">
    <div class="card peach"><p class="lbl">Mission</p><p class="mvt">To give every child a calm, encouraging place to practise the basics, with support that meets them where they are.</p></div>
    <div class="card mint"><p class="lbl">Vision</p><p class="mvt">A world where children who learn differently grow in confidence, not in frustration.</p></div>
  </div>
  <div class="values">${values.map(([i, t, d]) => `<div class="val">${em(i)}<b>${t}</b><p>${d}</p></div>`).join("")}</div>`, { section: "01 · Brand foundation" });

// 05 Audience & personality
const traits = [["Warm", "Cold"], ["Playful", "Silly"], ["Calm", "Hyper"], ["Encouraging", "Pushy"], ["Simple", "Childish"], ["Trustworthy", "Clinical"]];
page("Who we're for & how we feel", `
  <div class="aud">
    <div class="persona"><div class="pic" style="background:#FFE6CC">${em("🧒")}</div><b>Children, 3 to 12</b><p>Including children with dyslexia, ADHD, autism or other learning needs, and anyone who benefits from a slower, clearer pace. They may not read yet.</p></div>
    <div class="persona"><div class="pic" style="background:#DDF3E6">${em("👩‍👧")}</div><b>Parents & guardians</b><p>Want to help at home, feel confident about safety, and see real progress without jargon.</p></div>
    <div class="persona"><div class="pic" style="background:#D6EEFB">${em("🧑‍🏫")}</div><b>Teachers & carers</b><p>Need simple tools to assign practice and notice who needs a little more help.</p></div>
  </div>
  <h3 class="sub">Personality: we are… not…</h3>
  <div class="traits">${traits.map(([a, b]) => `<div class="trait"><b>${a}</b><span>not ${b.toLowerCase()}</span></div>`).join("")}</div>`, { section: "01 · Brand foundation" });

// 06 Logo
page("Our logo", `
  <div class="two logo-intro">
    <div class="stage cream">${logoH}</div>
    <div class="prose">
      <p class="big">The logo pairs <b>Sunny</b>, our sun-and-sprout symbol, with a rounded wordmark.</p>
      <p><b>Sunny</b> is warmth and encouragement. The sprout on top is growth: learning that happens a little at a time, at its own pace.</p>
      <p>The wordmark is set in Nunito Black. <b>Learn</b> is in Ink and <b>Able</b> in Deep Leaf, so the word itself says what we believe: every child is able.</p>
      <p>Always use the supplied artwork files. Never retype or redraw the logo.</p>
    </div>
  </div>`, { section: "02 · Logo" });

// 07 Construction
page("Construction", `
  <div class="two">
    <div class="stage grid-bg construct">
      <div class="cons-wrap">${logoH}
        <div class="guide gx" style="left:0;width:100%;top:0"></div>
        <div class="guide gx" style="left:0;width:100%;bottom:0"></div>
        <div class="guide gy" style="top:0;height:100%;left:24.4%"></div>
        <div class="mark-x">x</div>
      </div>
    </div>
    <div class="prose">
      <p>The symbol is built on a 120-unit grid. The face is a circle with a 42-unit radius; the sprout's two leaves rise from a single stem.</p>
      <p><b>x</b> is the width of Sunny's face. It sets the gap between symbol and wordmark, and the clear space around the logo.</p>
      <ul class="ticks">
        <li>Wordmark cap height aligns with the centre band of the face.</li>
        <li>Gap between symbol and wordmark: about ¼x.</li>
        <li>Stem, outlines and features share one stroke family, with round caps and joins.</li>
      </ul>
      <div class="geo">${sunnySvg("happy", null, 220).replace("<svg ", '<svg style="overflow:visible" ')}
        <svg viewBox="0 0 120 120" width="220" class="geo-over"><circle cx="60" cy="72" r="42" fill="none" stroke="#1B6EC2" stroke-dasharray="3 3"/><line x1="18" y1="72" x2="102" y2="72" stroke="#1B6EC2" stroke-dasharray="3 3"/><line x1="60" y1="8" x2="60" y2="114" stroke="#1B6EC2" stroke-dasharray="3 3"/><circle cx="60" cy="72" r="1.6" fill="#1B6EC2"/></svg>
      </div>
    </div>
  </div>`, { section: "02 · Logo" });

// 08 Versions
page("Logo versions", `
  <div class="versions">
    <figure><div class="stage cream">${logoH}</div><figcaption><b>Horizontal (primary)</b>Use whenever there is room. Website header, documents, presentations.</figcaption></figure>
    <figure><div class="stage cream">${logoStack}</div><figcaption><b>Stacked</b>For square and tall spaces: posters, certificates, social avatars.</figcaption></figure>
    <figure><div class="stage cream">${wordmark}</div><figcaption><b>Wordmark</b>When Sunny already appears nearby on the same layout.</figcaption></figure>
    <figure><div class="stage cream sym">${symbol}</div><figcaption><b>Symbol</b>Small spaces where the name is clear from context.</figcaption></figure>
    <figure><div class="stage cream sym">${appIcon}</div><figcaption><b>App icon</b>Home screens, favicons and app stores. Always on its yellow tile.</figcaption></figure>
  </div>`, { section: "02 · Logo" });

// 09 Colour versions
page("Colour versions", `
  <div class="cv">
    <figure><div class="stage" style="background:#FFF8EF">${logoH}</div><figcaption><b>Full colour on Cream</b>Our default.</figcaption></figure>
    <figure><div class="stage" style="background:#FFFFFF;border:2px solid #EADFCF">${logoH}</div><figcaption><b>Full colour on White</b>Print and documents.</figcaption></figure>
    <figure><div class="stage" style="background:#2B2A33">${logoHRev}</div><figcaption><b>Reverse on Ink</b>Dark backgrounds and night mode.</figcaption></figure>
    <figure><div class="stage" style="background:#276B4A">${logoHRev}</div><figcaption><b>Reverse on Deep Leaf</b>Green brand moments.</figcaption></figure>
    <figure><div class="stage" style="background:#FFFFFF;border:2px solid #EADFCF">${logoHBlack}</div><figcaption><b>Black</b>One-colour print, stamps, fax.</figcaption></figure>
    <figure><div class="stage" style="background:#F28C28">${logoHWhite}</div><figcaption><b>White</b>On Sunny Orange or photography.</figcaption></figure>
  </div>`, { section: "02 · Logo" });

// 10 Clear space & size
page("Clear space & minimum size", `
  <div class="two">
    <div class="stage cream clear">
      <div class="cs-box"><div class="cs-inner">${logoH}</div>
        <span class="xm t">x</span><span class="xm b">x</span><span class="xm l">x</span><span class="xm r">x</span>
      </div>
    </div>
    <div class="prose">
      <p>Keep a clear space of at least <b>x</b> (the width of Sunny's face) on every side of the logo. Nothing else, including text, edges and other logos, should enter it.</p>
      <h3 class="sub">Minimum sizes</h3>
      <div class="mins">
        <div><div style="width:240px">${logoH}</div><span>Horizontal<br><b>120 px / 30 mm</b></span></div>
        <div><div style="width:100px">${logoStack}</div><span>Stacked<br><b>64 px / 18 mm</b></span></div>
        <div><div style="width:48px">${symbol}</div><span>Symbol<br><b>24 px / 7 mm</b></span></div>
      </div>
      <p class="note">Below 24 px, use the app icon or symbol without the sprout detail at favicon size (16 px).</p>
    </div>
  </div>`, { section: "02 · Logo" });

// 11 Misuse
const wrong = [
  ["Don't stretch or squash", `<div style="transform:scaleX(1.5)">${logoH}</div>`],
  ["Don't recolour", `<div style="filter:hue-rotate(160deg)">${logoH}</div>`],
  ["Don't rotate", `<div style="transform:rotate(-14deg)">${logoH}</div>`],
  ["Don't add effects", `<div style="filter:drop-shadow(8px 8px 0 #1B6EC2) blur(.4px)">${logoH}</div>`],
  ["Don't place on busy or low-contrast colour", `<div style="background:repeating-linear-gradient(45deg,#F28C28 0 18px,#FFD66B 18px 36px);padding:24px;border-radius:16px">${logoH}</div>`],
  ["Don't change the font or retype", `<div class="retype">Learn<span>able</span></div>`],
  ["Don't separate or rearrange", `<div style="display:flex;flex-direction:row-reverse;align-items:center;gap:40px"><div style="width:90px">${symbol}</div><div style="width:260px">${wordmark}</div></div>`],
  ["Don't change Sunny's face", `<div style="display:flex;align-items:center;gap:18px"><div style="width:110px;filter:grayscale(1) contrast(1.6)">${symbol}</div><div style="width:230px">${wordmark}</div></div>`],
];
page("Logo misuse", `<div class="misuse">${wrong.map(([t, h]) => `<figure><div class="stage cream mis">${h}<span class="x-badge">✕</span></div><figcaption>${t}</figcaption></figure>`).join("")}</div>`, { section: "02 · Logo" });

// 12 Meet Sunny
const moods = [["happy", "Happy", "Default. Welcomes, introduces activities."], ["cheer", "Cheer", "Correct answers, finished activities, badges."], ["think", "Think", "Try again. Gentle, never disappointed."], ["calm", "Calm", "Breaks, rest, bedtime and quiet moments."]];
page("Meet Sunny", `
  <div class="sunny-intro">
    <div class="prose">
      <p class="big">Sunny is a little sun with a sprout on top: always warm, always patient, always on the child's side.</p>
      <p>Sunny guides children through every activity, reads instructions aloud and celebrates effort. Sunny never frowns, never looks cross and never hurries anyone.</p>
    </div>
    <div class="moods">${moods.map(([m, t, d]) => `<div class="mood"><div class="mood-pic">${sunny(m, 220)}</div><b>${t}</b><p>${d}</p></div>`).join("")}</div>
  </div>`, { section: "03 · Meet Sunny" });

// 13 Sunny rules
page("Using Sunny", `
  <div class="rules">
    <div class="do">
      <h3>${em("✅")} Do</h3>
      <div class="rule-row">
        <div class="rc"><div class="bubble-demo">${sunny("happy", 110)}<div class="bub">Tap the picture that starts with <b>A</b>.</div></div><p>Pair Sunny with a speech bubble for instructions.</p></div>
        <div class="rc"><div class="cheer-demo">${sunny("cheer", 140)}${star(56)}${star(56)}${star(56)}</div><p>Match the mood to the moment.</p></div>
        <div class="rc"><div class="size-demo">${sunny("happy", 40)}${sunny("happy", 80)}${sunny("happy", 140)}</div><p>Keep Sunny's proportions at every size.</p></div>
      </div>
    </div>
    <div class="dont">
      <h3>${em("❌")} Don't</h3>
      <div class="rule-row">
        <div class="rc"><div class="mis-s"><svg viewBox="0 0 120 120" width="150"><circle cx="60" cy="72" r="42" fill="#F28C28"/><path d="M41 62 L53 68 M79 62 L67 68" stroke="#2B2A33" stroke-width="5" stroke-linecap="round"/><path d="M46 92 Q60 80 74 92" stroke="#2B2A33" stroke-width="5" stroke-linecap="round" fill="none"/></svg></div><p>Never show Sunny angry, sad or scared.</p></div>
        <div class="rc"><div class="mis-s" style="filter:hue-rotate(200deg)">${sunny("happy", 150)}</div><p>Never recolour Sunny.</p></div>
        <div class="rc"><div class="mis-s">${sunny("happy", 150)}<span class="buzz">WRONG!</span></div><p>Never use Sunny next to harsh feedback.</p></div>
      </div>
    </div>
  </div>`, { section: "03 · Meet Sunny" });

// 14 Colour palette
page("Colour palette", `
  <div class="pal-main">${PRIMARY.map((c) => swatch(c, true)).join("")}</div>
  <div class="pal-sup">${SUPPORT.map((c) => swatch(c)).join("")}</div>
  <p class="note">Use roughly 60% Cream, 20% Ink, 10% Sunny Orange, 10% greens and accents. Warm, light and never neon.</p>`, { section: "04 · Colour" });

// 15 Accessibility
const pairs = [["#2B2A33", "#FFF8EF"], ["#655E70", "#FFF8EF"], ["#B04C08", "#FFF8EF"], ["#276B4A", "#FFF8EF"], ["#2B2A33", "#FFD66B"], ["#2B2A33", "#7FCFA4"], ["#2B2A33", "#F28C28"], ["#FFF8EF", "#2B2A33"], ["#FFF8EF", "#276B4A"], ["#276B4A", "#DDF3E6"]];
const bad = [["#F28C28", "#FFF8EF"], ["#7FCFA4", "#FFF8EF"], ["#FFFFFF", "#F28C28"]];
const pairCard = ([fg, bg], ok = true) => {
  const r = ratio(fg, bg);
  const grade = r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA Large" : "Fail";
  return `<div class="pair" style="background:${bg};color:${fg}"><b>Aa</b><span>${r.toFixed(1)}:1</span><em class="${ok ? "" : "fail"}">${grade}</em></div>`;
};
page("Accessible colour", `
  <div class="two acc">
    <div>
      <h3 class="sub">Approved text pairings</h3>
      <div class="pairs">${pairs.map((p) => pairCard(p)).join("")}</div>
      <h3 class="sub" style="margin-top:36px">Never for text</h3>
      <div class="pairs three">${bad.map((p) => pairCard(p, false)).join("")}</div>
    </div>
    <div class="prose">
      <p>All body text meets <b>WCAG 2.2 AA</b> (4.5:1). Most of it meets AAA.</p>
      <p>Sunny Orange and Sprout Green are illustration colours. For orange or green text, use <b>Ember</b> and <b>Deep Leaf</b>.</p>
      <p>Never rely on colour alone. A correct answer gets a green border <i>and</i> a tick <i>and</i> words; a hint gets an icon and a spoken message.</p>
      <p>Keyboard focus is always a thick <span style="outline:4px solid #1B6EC2;outline-offset:3px;border-radius:6px;padding:0 6px">Focus Blue #1B6EC2</span> ring.</p>
    </div>
  </div>`, { section: "04 · Colour" });

// 16 Typography
page("Typography", `
  <div class="type">
    <div class="tf">
      <p class="lbl">Display · Nunito</p>
      <p class="spec" style="font-family:Nunito;font-weight:900">Aa Bb Cc</p>
      <p class="glyphs" style="font-family:Nunito;font-weight:800">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz 0123456789</p>
      <p>Rounded and friendly. Used for headings, buttons, numbers and big letters in activities. Weights: Bold 700, ExtraBold 800, Black 900.</p>
    </div>
    <div class="tf">
      <p class="lbl">Text · Lexend</p>
      <p class="spec" style="font-family:Lexend;font-weight:500">Aa Bb Cc</p>
      <p class="glyphs" style="font-family:Lexend;font-weight:400">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz 0123456789</p>
      <p>Designed to make reading easier, with generous spacing and clear letter shapes (a, b, d, g, q). Used for all body text. Weights: Regular 400, Medium 500, SemiBold 600.</p>
    </div>
  </div>`, { section: "05 · Typography" });

// 17 Type scale
const scale = [["Display", "Nunito Black", "72 / 76", "Every child can learn."], ["Heading 1", "Nunito Black", "48 / 54", "Letters & sounds"], ["Heading 2", "Nunito ExtraBold", "32 / 38", "Which picture starts with A?"], ["Activity letter", "Nunito Black", "96 / 96", "A  b  7"], ["Body large", "Lexend Regular", "22 / 34", "Say each picture slowly and listen for the first sound."], ["Body", "Lexend Regular", "18 / 28", "Choose activities and see what has been practised."], ["Button", "Nunito ExtraBold", "22 / 28", "Let's start"]];
page("Type scale & setting", `
  <div class="two scale-wrap">
    <table class="scale">${scale.map(([r, f, s, ex]) => {
      const [sz, lh] = s.split(" / ");
      const fam = f.startsWith("Nunito") ? "Nunito" : "Lexend";
      const w = /Black/.test(f) ? 900 : /ExtraBold/.test(f) ? 800 : 400;
      return `<tr><td class="meta"><b>${r}</b><span>${f} · ${s}</span></td><td style="font-family:${fam};font-weight:${w};font-size:${Math.min(+sz, 56)}px;line-height:${Math.min(+lh, 60)}px">${ex}</td></tr>`;
    }).join("")}</table>
    <div class="prose">
      <h3 class="sub">Setting text for young readers</h3>
      <ul class="ticks">
        <li>Minimum 18 px body text on screen; 20 px or more for children's screens.</li>
        <li>Left-aligned, never justified. Short lines (under 60 characters).</li>
        <li>Sentence case. Never all capitals for words children read.</li>
        <li>No italics for children's text. Bold for emphasis, sparingly.</li>
        <li>Line height at least 1.5 for body text.</li>
        <li>Every instruction is also available as audio.</li>
      </ul>
    </div>
  </div>`, { section: "05 · Typography" });

// 18 Pictures & icons
const cats = [["🔤", "Letters & sounds", "#FFE6CC"], ["🔢", "Numbers", "#DDF3E6"], ["🧩", "Memory", "#D6EEFB"], ["🏠", "Everyday words", "#FFF1C7"]];
page("Pictures & icons", `
  <div class="two">
    <div>
      <h3 class="sub">Category icons</h3>
      <div class="cats">${cats.map(([i, t, c]) => `<div class="cat" style="background:${c}">${em(i)}<b>${t}</b></div>`).join("")}</div>
      <h3 class="sub" style="margin-top:36px">Activity pictures</h3>
      <div class="emogrid">${["🍎", "⚽", "🐱", "🐶", "🌞", "🚗", "🍌", "🐘", "🎈", "🐟", "🌳", "🥛"].map((e) => `<span>${em(e)}</span>`).join("")}</div>
    </div>
    <div class="prose">
      <p>LearnAble uses bright, familiar, colourful pictures that a child can name out loud: <b>apple, ball, cat</b>.</p>
      <ul class="ticks">
        <li>One object per picture, shown whole, on a plain background.</li>
        <li>Everyday things children know from home and school, across cultures.</li>
        <li>Every picture has a spoken name and a text label for screen readers.</li>
        <li>Pictures sit on soft rounded tiles, never on busy backgrounds.</li>
        <li>No scary, violent or confusing images.</li>
      </ul>
      <p class="note">The MVP uses the device's colour emoji. A custom illustration set in Sunny's style is the next step.</p>
    </div>
  </div>`, { section: "06 · Visual language" });

// 19 Patterns & shapes
const dotPattern = `radial-gradient(#F28C28 3px,transparent 3.5px) 0 0/34px 34px,#FFF8EF`;
page("Patterns & shapes", `
  <div class="patterns">
    <div class="pat" style="background:${dotPattern}"><span>Sunny dots</span></div>
    <div class="pat sproutpat"><span>Sprout field</span></div>
    <div class="pat" style="background:repeating-linear-gradient(-45deg,#FFE6CC 0 26px,#FFF8EF 26px 52px)"><span>Soft stripes</span></div>
    <div class="pat starpat"><span>Reward stars</span></div>
  </div>
  <div class="shapes">
    <div class="shape-row">
      <div class="sh" style="border-radius:28px;background:#FFE6CC"></div>
      <div class="sh" style="border-radius:999px;background:#DDF3E6"></div>
      <div class="sh" style="border-radius:50%;background:#FFD66B;width:150px"></div>
      <div class="sh blobshape"></div>
    </div>
    <div class="prose"><p><b>Rounded everything.</b> Corners are 16 to 32 px, buttons are pill-shaped, and there are no sharp angles. Shapes are soft, overlapping and calm. Patterns are for backgrounds and print only, never behind activity content.</p></div>
  </div>`, { section: "06 · Visual language" });

// 20 UI components
page("UI components", `
  <div class="ui">
    <div class="ui-col">
      <p class="lbl">Buttons · minimum 56 px tall</p>
      <div class="btns"><span class="b primary">Let's start</span><span class="b secondary">Try an activity</span><span class="b quiet">Back</span></div>
      <div class="btns"><span class="b primary focus">Focused</span><span class="b listen">${em("🔊")} Listen</span></div>
      <p class="lbl" style="margin-top:40px">Answer tiles</p>
      <div class="tiles"><div class="tile">${em("🍎")}</div><div class="tile sel">${em("⚽")}</div><div class="tile ok">${em("🍎")}<i>✓</i></div><div class="tile hint">${em("🐱")}</div></div>
      <div class="tile-cap"><span>Default</span><span>Selected</span><span>Correct</span><span>Try again</span></div>
    </div>
    <div class="ui-col">
      <p class="lbl">Feedback</p>
      <div class="fb ok">${sunny("cheer", 64)}<div><b>Correct!</b> Apple starts with A.</div></div>
      <div class="fb try">${sunny("think", 64)}<div><b>Nearly!</b> Say each picture slowly and listen for the first sound. Try again.</div></div>
      <p class="lbl" style="margin-top:40px">Progress & rewards</p>
      <div class="prog"><div style="width:60%"></div></div>
      <div class="stars">${star(60)}${star(60)}${star(60, "#EADFCF")}<span>2 of 3 stars</span></div>
      <div class="badges"><div class="badge">${em("🌟")}<b>First star</b></div><div class="badge">${em("🔤")}<b>Letter explorer</b></div><div class="badge">${em("🧠")}<b>Memory master</b></div></div>
    </div>
  </div>`, { section: "07 · Product" });

// 21 App screens
page("App screens", `
  <div class="screens">
    <figure>${phone("screen-intro", 300)}<figcaption>Activity intro</figcaption></figure>
    <figure>${phone("screen-question", 300)}<figcaption>One question at a time</figcaption></figure>
    <figure>${phone("screen-tryagain", 300)}<figcaption>A gentle hint</figcaption></figure>
    <figure>${phone("screen-correct", 300)}<figcaption>Celebrating success</figcaption></figure>
    <figure>${phone("screen-memory", 300)}<figcaption>Memory pairs</figcaption></figure>
  </div>`, { section: "07 · Product", bg: "#FFF1DF" });

// 22 Web
page("On the web", `
  <div class="web">
    <div class="browser"><div class="bar"><i></i><i></i><i></i><span>learnable.app</span></div><img src="assets/screen-landing.jpg" alt=""></div>
    <div class="web-side">
      ${phone("screen-count", 280)}
      <div class="prose"><p>LearnAble is a Progressive Web App. It installs to a phone or tablet home screen with the app icon and works on any modern browser.</p></div>
    </div>
  </div>`, { section: "07 · Product" });

// 23 Social
const post = (bg, inner, cls = "") => `<div class="post ${cls}" style="background:${bg}">${inner}<div class="post-logo">${bg === "#2B2A33" || bg === "#276B4A" ? logoHRev : logoH}</div></div>`;
page("Social media", `
  <div class="posts">
    ${post("#FFD66B", `<div class="pc"><h4>Every child can learn.<br>At their own pace.</h4>${sunny("cheer", 220)}</div>`)}
    ${post("#FFF8EF", `<div class="pc"><p class="tag">Tip for grown-ups</p><h4 style="font-size:34px">Let them hear it again. And again.</h4><p class="pp">Repetition isn't failing. It's how learning sticks. Every LearnAble instruction can be replayed.</p><div class="pbtn">${em("🔊")} Listen</div></div>`)}
    ${post("#276B4A", `<div class="pc light"><p class="tag lt">25 activities · 4 kinds of learning</p><div class="pgrid">${cats.map(([i, t, c]) => `<div style="background:${c}">${em(i)}<b>${t}</b></div>`).join("")}</div></div>`)}
    ${post("#A9DAF5", `<div class="pc"><p class="tag">Quiz time</p><h4 style="font-size:42px">Which one starts with <span class="o">B</span>?</h4><div class="qrow"><span>${em("🍎")}</span><span>${em("⚽")}</span><span>${em("🐱")}</span></div></div>`)}
  </div>
  <div class="story-row">
    <div class="story" style="background:#FFF8EF">${sunny("happy", 150)}<h4>No timers.<br>No rush.<br>No buzzers.</h4><p>Just practice, at their pace.</p><div class="pbtn">Try it free</div></div>
    <div class="story" style="background:#F28C28">${sunny("cheer", 150)}<h4 style="color:#2B2A33">New badge unlocked!</h4><div class="bigbadge">${em("🌟")}</div><p style="color:#2B2A33">Celebrate every small win.</p></div>
    <div class="prose social-note">
      <p><b>Posts (1080×1080)</b> use one message, one Sunny, one colour field and the logo bottom-left.</p>
      <p><b>Stories (1080×1920)</b> keep text in the middle 70% so it is never covered by app controls.</p>
      <p>Never use real children's photos without written consent from a parent or guardian, and never name them.</p>
    </div>
  </div>`, { section: "08 · Brand in use" });

// 24 Print: certificate + flyer
page("Print", `
  <div class="print">
    <div class="cert">
      <div class="cert-in">
        <div class="cert-top">${logoH}</div>
        <p class="cert-k">Certificate of effort</p>
        <p class="cert-to">This is to celebrate</p>
        <div class="cert-name">____________________</div>
        <p class="cert-for">for finishing <b>10 activities</b> in <b>Letters & sounds</b><br>and never giving up!</p>
        <div class="cert-stars">${star(70)}${star(84)}${star(70)}</div>
        <div class="cert-bot"><div><span>Date</span><i></i></div>${sunny("cheer", 110)}<div><span>Signed</span><i></i></div></div>
      </div>
    </div>
    <div class="flyer">
      <div class="fl-top">${logoH}</div>
      <h4>Learning that waits for your child.</h4>
      <div class="fl-sun">${sunny("happy", 96)}</div>
      <ul><li>${em("🔊")} Every instruction read aloud</li><li>${em("🐢")} No timers, no pressure</li><li>${em("🌱")} Gentle hints and rewards</li><li>${em("🛡️")} Private and ad-free</li></ul>
      <div class="fl-cta">Free for families and teachers</div>
      <p class="fl-url">learnable.app</p>
    </div>
    <div class="prose print-note">
      <p><b>Reward certificate</b> (A4 landscape). Printed by grown-ups from the dashboard. It celebrates effort, never scores or rankings.</p>
      <p><b>A5 flyer</b> for schools, clinics and parent groups.</p>
      <p>Print on uncoated stock. Use CMYK values. Keep 5 mm safe margins.</p>
    </div>
  </div>`, { section: "08 · Brand in use" });

// 25 Stickers
const stickers = [
  [sunny("cheer", 150), "Well done!", "#FFD66B"],
  [sunny("happy", 150), "I tried my best", "#7FCFA4"],
  [`<div class="st-e">${em("🌟")}</div>`, "Star learner", "#FFE6CC"],
  [sunny("think", 150), "Let's try again", "#A9DAF5"],
  [`<div class="st-e">${em("🔤")}</div>`, "Letter explorer", "#FFF8EF"],
  [`<div class="st-e">${em("🔢")}</div>`, "Number ninja", "#DDF3E6"],
  [sunny("calm", 150), "Brain break", "#FFF1C7"],
  [`<div class="st-e">${em("🧩")}</div>`, "Memory master", "#D6EEFB"],
];
page("Reward stickers", `
  <div class="stick-wrap">
    <div class="sheet">${stickers.map(([g, t, c]) => `<div class="sticker" style="background:${c}">${g}<b>${t}</b></div>`).join("")}</div>
    <div class="prose"><p>A sticker sheet for classrooms and homes, to reward effort offline. Die-cut circles with a thick white border, printed on matte vinyl.</p><p>Sticker words praise <b>effort and trying</b> (“I tried my best”) as much as results.</p></div>
  </div>`, { section: "08 · Brand in use" });

// 26 Merch
const tee = (fill, inner) => `<div class="tee"><svg viewBox="0 0 300 300" width="320"><path d="M95 30 L60 40 L10 90 L45 130 L70 110 L70 285 L230 285 L230 110 L255 130 L290 90 L240 40 L205 30 C195 55 105 55 95 30 Z" fill="${fill}" stroke="#2B2A33" stroke-opacity=".15" stroke-width="3" stroke-linejoin="round"/></svg><div class="tee-art">${inner}</div></div>`;
page("Merchandise", `
  <div class="merch">
    <figure>${tee("#FFD66B", `${sunny("cheer", 110)}<p>Able to learn</p>`)}<figcaption>Kids' T-shirt</figcaption></figure>
    <figure>${tee("#276B4A", `<div style="width:150px">${logoStackRev}</div>`)}<figcaption>Team & volunteer T-shirt</figcaption></figure>
    <figure><div class="tote"><div class="handle"></div><div class="bag">${sunny("happy", 150)}<p>Every child<br>can learn.</p></div></div><figcaption>Canvas tote</figcaption></figure>
    <figure><div class="btnbadges"><div class="pin" style="background:#F28C28">${sunny("cheer", 100)}</div><div class="pin" style="background:#7FCFA4"><span>I'm a<br>LearnAble<br>helper</span></div><div class="pin small" style="background:#FFD66B">${star(70)}</div></div><figcaption>Pin badges</figcaption></figure>
    <figure><div class="mug"><div class="mbody">${sunny("happy", 120)}</div><div class="mhandle"></div></div><figcaption>Teacher mug</figcaption></figure>
  </div>`, { section: "08 · Brand in use" });

// 27 Voice
const voice = [
  ["Instructions", "Tap the picture that starts with A.", "Select the correct answer from the options below."],
  ["Wrong answer", "Nearly! Say each picture slowly and listen for the first sound. Try again.", "Incorrect. Wrong answer."],
  ["Correct answer", "Correct! Apple starts with A.", "Excellent!!! You're a genius! 🎉🎉🎉"],
  ["For grown-ups", "Mia has practised counting 4 times. Numbers to 10 might need a little more practice.", "Mia is below average and shows signs of dyscalculia."],
];
page("Voice & tone", `
  <div class="voice-top">
    <div class="vt"><b>Short</b><span>One idea per sentence. Under 12 words for children.</span></div>
    <div class="vt"><b>Kind</b><span>Encourage effort. Mistakes are part of learning.</span></div>
    <div class="vt"><b>Plain</b><span>Everyday words. No jargon, labels or diagnoses.</span></div>
    <div class="vt"><b>Honest</b><span>Praise that is earned and specific, never over the top.</span></div>
  </div>
  <table class="voice">${voice.map(([k, y, nn]) => `<tr><th>${k}</th><td class="yes">${em("✅")} ${y}</td><td class="no">${em("❌")} ${nn}</td></tr>`).join("")}</table>
  <p class="note">LearnAble never claims to diagnose dyslexia, ADHD, autism or any other condition. Progress notes describe activities, not children.</p>`, { section: "09 · Voice & motion" });

// 28 Motion
page("Motion", `
  <div class="motion">
    <div class="mo"><div class="mo-stage"><div class="ball pop"></div></div><b>Pop · 300 ms</b><p>A correct answer gently grows and settles. Ease-out, scale 0.9 → 1.05 → 1.</p></div>
    <div class="mo"><div class="mo-stage"><div class="ball nudge"></div></div><b>Nudge · 400 ms</b><p>A wrong answer sways softly side to side. Never shakes hard, never flashes red.</p></div>
    <div class="mo"><div class="mo-stage"><div class="ball rise"></div></div><b>Rise · 350 ms</b><p>New content fades up 12 px. One element at a time.</p></div>
  </div>
  <div class="prose motion-rules">
    <ul class="ticks">
      <li>Slow and soft. Nothing faster than 200 ms, nothing that loops forever.</li>
      <li>No flashing, strobing or sudden full-screen movement.</li>
      <li>When a device asks for reduced motion, all animation is turned off.</li>
      <li>Sound is optional, gentle and never used as the only feedback.</li>
    </ul>
  </div>`, { section: "09 · Voice & motion" });

// 29 Thank you
page("", `
  <div class="end">
    ${sunny("cheer", 300)}
    <h2>Thank you for helping every child learn.</h2>
    <div class="end-logo">${logoH}</div>
    <p>Logo files, Sunny artwork and this guide live in the <b>brand/</b> folder of the LearnAble repository.</p>
  </div>`, { cls: "end-page", bg: "#FFD66B" });

/* ================= CSS ================= */
const css = `
@font-face{font-family:Nunito;font-weight:700;src:${font("nunito", "nunito-latin-700-normal.woff2")}}
@font-face{font-family:Nunito;font-weight:800;src:${font("nunito", "nunito-latin-800-normal.woff2")}}
@font-face{font-family:Nunito;font-weight:900;src:${font("nunito", "nunito-latin-900-normal.woff2")}}
@font-face{font-family:Lexend;font-weight:400;src:${font("lexend", "lexend-latin-400-normal.woff2")}}
@font-face{font-family:Lexend;font-weight:500;src:${font("lexend", "lexend-latin-500-normal.woff2")}}
@font-face{font-family:Lexend;font-weight:600;src:${font("lexend", "lexend-latin-600-normal.woff2")}}
@page{size:1920px 1080px;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#ddd}
body{font-family:Lexend,sans-serif;color:#2B2A33;font-size:24px;line-height:1.5;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.emo{font-family:"Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif;font-weight:400;line-height:1}
.page{width:1920px;height:1080px;position:relative;overflow:hidden;background:#FFF8EF;padding:96px 120px 110px;page-break-after:always;break-after:page}
.kicker{font-family:Nunito;font-weight:800;color:#B04C08;font-size:22px;letter-spacing:.08em;text-transform:uppercase}
.ptitle{font-family:Nunito;font-weight:900;font-size:76px;line-height:1.02;margin:10px 0 48px;letter-spacing:-.01em}
.o{color:#B04C08}
.pfoot{position:absolute;left:120px;right:120px;bottom:44px;display:flex;justify-content:space-between;font-size:17px;color:#655E70;border-top:2px solid #EADFCF;padding-top:16px}
.pfoot span:last-child{font-family:Nunito;font-weight:900;color:#2B2A33;font-size:20px}
.two{display:grid;grid-template-columns:1.15fr 1fr;gap:80px;align-items:center}
.prose p{margin-bottom:20px;max-width:760px}
.prose .big,.big{font-size:34px;line-height:1.35;font-family:Nunito;font-weight:800}
.sub{font-family:Nunito;font-weight:900;font-size:32px;margin-bottom:20px}
.lbl{font-family:Nunito;font-weight:800;font-size:20px;letter-spacing:.08em;text-transform:uppercase;color:#655E70;margin-bottom:14px}
.note{font-size:20px;color:#655E70;margin-top:20px;max-width:1400px}
.ticks{list-style:none}
.ticks li{padding-left:44px;position:relative;margin-bottom:14px}
.ticks li::before{content:"";position:absolute;left:0;top:7px;width:26px;height:26px;border-radius:50%;background:#7FCFA4 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12.5l4 4 8-9' stroke='%23276B4A' stroke-width='3.2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/18px no-repeat}
.stage{border-radius:32px;display:grid;place-items:center;padding:60px;position:relative}
.stage svg{max-width:100%;height:auto}
.cream{background:#FFFFFF;box-shadow:0 2px 0 #EADFCF}
.cv .stage{box-shadow:inset 0 0 0 2px #EADFCF}
.card{border-radius:32px;padding:44px 48px}
.peach{background:#FFE6CC}.mint{background:#DDF3E6}

/* cover */
.cover-page{padding:0;background:#FFF8EF}
.cover{display:grid;grid-template-columns:1fr 1fr;height:100%}
.cover-l{padding:110px 0 0 130px;display:flex;flex-direction:column}
.cover-logo{width:470px}
.cover-l h1{font-family:Nunito;font-weight:900;font-size:150px;line-height:.92;margin-top:120px;letter-spacing:-.02em}
.cover-l .lead{margin-top:44px;font-size:30px;color:#655E70;max-width:640px}
.cover-r{position:relative;background:#FFD66B;border-radius:0 0 0 360px;display:grid;place-items:center}
.sunburst{position:absolute;width:820px;height:820px;border-radius:50%;background:repeating-conic-gradient(#FFE59A 0 10deg,transparent 10deg 20deg);opacity:.9}
.cover-r>svg{position:relative}
.float{position:absolute;width:140px;height:140px;border-radius:36px;background:#FFF8EF;display:grid;place-items:center;font-size:76px;box-shadow:0 14px 0 rgba(176,76,8,.12)}
.f1{top:120px;left:110px;transform:rotate(-8deg)}.f2{top:170px;right:110px;transform:rotate(7deg)}.f3{bottom:170px;left:140px;transform:rotate(6deg)}.f4{bottom:130px;right:150px;transform:rotate(-6deg);background:#FFF8EF}
.cover-page .pfoot{left:130px;right:auto;width:780px}

/* toc */
.toc{list-style:none;display:grid;grid-template-columns:1fr 1fr 1fr;gap:28px 40px}
.toc li{display:flex;gap:24px;align-items:flex-start;background:#fff;border-radius:28px;padding:32px 34px;box-shadow:0 2px 0 #EADFCF;min-height:190px}
.tn{font-family:Nunito;font-weight:900;font-size:54px;color:#F28C28;line-height:1}
.toc b{display:block;font-family:Nunito;font-weight:900;font-size:32px;margin-bottom:6px}
.toc span{font-size:20px;color:#655E70}

/* story */
.story-art{position:relative;display:grid;place-items:center;height:640px;align-self:start}
.blob{position:absolute;width:620px;height:560px;border-radius:46% 54% 60% 40%/50% 42% 58% 50%}
.story-art svg{position:relative}
.quote{position:absolute;bottom:0;left:30px;right:30px;background:#fff;border-radius:28px;padding:28px 34px;font-family:Nunito;font-weight:800;font-size:28px;box-shadow:0 2px 0 #EADFCF}

/* mission */
.mv{display:grid;grid-template-columns:1fr 1fr;gap:40px}
.mvt{font-family:Nunito;font-weight:800;font-size:36px;line-height:1.3}
.values{display:grid;grid-template-columns:repeat(5,1fr);gap:28px;margin-top:44px}
.val{background:#fff;border-radius:28px;padding:32px;box-shadow:0 2px 0 #EADFCF}
.val .emo{font-size:52px;display:block;margin-bottom:18px}
.val b{font-family:Nunito;font-weight:900;font-size:32px;display:block}
.val p{font-size:20px;color:#655E70;margin-top:6px}

/* audience */
.aud{display:grid;grid-template-columns:repeat(3,1fr);gap:36px}
.persona{background:#fff;border-radius:28px;padding:36px;box-shadow:0 2px 0 #EADFCF}
.persona .pic{width:110px;height:110px;border-radius:50%;display:grid;place-items:center;font-size:62px;margin-bottom:20px}
.persona b{font-family:Nunito;font-weight:900;font-size:32px}
.persona p{font-size:21px;color:#655E70;margin-top:8px}
.aud+.sub{margin-top:52px}
.traits{display:grid;grid-template-columns:repeat(6,1fr);gap:20px}
.trait{background:#2B2A33;color:#FFF8EF;border-radius:999px;padding:22px 10px;text-align:center}
.trait b{display:block;font-family:Nunito;font-weight:900;font-size:28px}
.trait span{font-size:18px;color:#EADFCF}

/* logo */
.logo-intro .stage{height:620px;padding:90px}
.construct{height:700px;background:#fff;background-image:linear-gradient(#EADFCF 1px,transparent 1px),linear-gradient(90deg,#EADFCF 1px,transparent 1px);background-size:40px 40px}
.cons-wrap{position:relative;width:820px}
.guide{position:absolute;border:0 dashed #1B6EC2}.gx{border-top-width:2px}.gy{border-left-width:2px}
.mark-x{position:absolute;top:-58px;left:0;width:24.4%;text-align:center;font-family:Nunito;font-weight:900;color:#1B6EC2;font-size:30px;border-bottom:3px solid #1B6EC2}
.geo{position:relative;width:220px;height:220px;margin-top:20px}.geo svg{position:absolute;inset:0}
.versions{display:grid;grid-template-columns:repeat(3,1fr);gap:36px}
.versions figure:nth-child(1){grid-column:span 2}
.versions .stage{height:230px;padding:40px}
.versions{gap:24px 36px}
.versions .stage.sym svg{width:150px}
.versions figure:nth-child(1) .stage svg{width:620px}
.versions figure:nth-child(2) .stage svg{width:230px}
.versions figure:nth-child(3) .stage svg{width:400px}
figcaption{font-size:19px;color:#655E70;margin-top:14px}
figcaption b{display:block;font-family:Nunito;font-weight:900;font-size:24px;color:#2B2A33}
.cv{display:grid;grid-template-columns:repeat(3,1fr);gap:36px}
.cv .stage{height:250px;padding:50px}.cv .stage svg{width:420px}
.clear{height:700px}
.cs-box{position:relative;border:3px dashed #1B6EC2;padding:110px;border-radius:12px;background:repeating-linear-gradient(45deg,rgba(27,110,194,.06) 0 10px,transparent 10px 20px)}
.cs-inner{background:#fff;width:560px}
.xm{position:absolute;font-family:Nunito;font-weight:900;color:#1B6EC2;font-size:30px}
.xm.t{top:30px;left:50%}.xm.b{bottom:30px;left:50%}.xm.l{left:40px;top:45%}.xm.r{right:40px;top:45%}
.mins{display:flex;gap:56px;align-items:flex-end;margin:10px 0 20px}
.mins>div{display:flex;flex-direction:column;gap:16px}.mins span{font-size:19px;color:#655E70}
.mins b{color:#2B2A33}
.misuse{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:30px}
.mis{height:270px;padding:40px;overflow:hidden}
.mis>div{width:250px}
.mis>div svg{width:100%}
.x-badge{position:absolute;top:16px;right:16px;width:46px;height:46px;border-radius:50%;background:#D93A3A;color:#fff;display:grid;place-items:center;font-weight:900;font-size:24px}
.retype{font-family:"Comic Sans MS",cursive,serif;font-size:70px;font-weight:700;color:#F28C28;width:auto!important}
.retype span{color:#1B6EC2}

/* sunny */
.sunny-intro{display:grid;grid-template-columns:600px 1fr;gap:60px;align-items:center}
.moods{display:grid;grid-template-columns:repeat(2,1fr);gap:28px}
.mood{background:#fff;border-radius:28px;padding:24px 30px;display:grid;grid-template-columns:170px 1fr;grid-template-rows:auto 1fr;column-gap:24px;box-shadow:0 2px 0 #EADFCF;align-items:center}
.mood-pic{grid-row:span 2}.mood-pic svg{width:170px;height:170px}
.mood b{font-family:Nunito;font-weight:900;font-size:36px;align-self:end}
.mood p{font-size:20px;color:#655E70;align-self:start}
.rules{display:grid;gap:24px;margin-top:-20px}
.rules h3{font-family:Nunito;font-weight:900;font-size:34px;margin-bottom:18px;display:flex;gap:12px;align-items:center}
.rule-row{display:grid;grid-template-columns:repeat(3,1fr);gap:30px}
.rc{background:#fff;border-radius:28px;padding:24px 28px;box-shadow:0 2px 0 #EADFCF}
.rc>div{height:150px;display:flex;align-items:center;justify-content:center;gap:14px;position:relative}
.rc p{font-size:20px;color:#655E70;margin-top:10px}
.dont .rc{background:#FFF0F0}
.bub{background:#FFF8EF;border-radius:22px;padding:16px 22px;font-family:Nunito;font-weight:800;font-size:24px;max-width:280px}
.size-demo{align-items:flex-end!important}
.buzz{position:absolute;right:20px;top:40px;background:#D93A3A;color:#fff;font-family:Nunito;font-weight:900;font-size:30px;padding:6px 18px;border-radius:8px;transform:rotate(10deg)}

/* colour */
.pal-main{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}
.pal-sup{display:grid;grid-template-columns:repeat(8,1fr);gap:18px;margin-top:24px}
.sw{border-radius:26px;padding:22px;height:200px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:inset 0 0 0 2px rgba(43,42,51,.07)}
.sw.big{height:360px;padding:32px}
.sw b{display:block;font-family:Nunito;font-weight:900;font-size:22px}
.sw.big b{font-size:36px}
.sw span{font-size:15px;opacity:.85;display:block;line-height:1.3}
.sw.big span{font-size:19px}
.sw dl{display:grid;grid-template-columns:auto 1fr;gap:0 10px;font-size:14px}
.sw.big dl{font-size:19px}
.sw dt{font-weight:600;opacity:.7}
.pairs{display:grid;grid-template-columns:repeat(5,1fr);gap:16px}
.pairs.three{grid-template-columns:repeat(5,1fr)}
.pair{border-radius:20px;padding:18px;height:150px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:inset 0 0 0 2px rgba(43,42,51,.08)}
.pair b{font-family:Nunito;font-weight:900;font-size:44px;line-height:1}
.pair span{font-size:17px;font-weight:600}
.pair em{font-style:normal;font-size:14px;font-weight:600;background:#fff;color:#276B4A;border-radius:999px;padding:2px 10px;align-self:flex-start}
.pair em.fail{color:#B42318}
.acc{align-items:start}

/* type */
.type{display:grid;grid-template-columns:1fr 1fr;gap:60px}
.tf{background:#fff;border-radius:32px;padding:48px;box-shadow:0 2px 0 #EADFCF}
.spec{font-size:150px;line-height:1;margin:6px 0 16px;white-space:nowrap}
.glyphs{font-size:30px;line-height:1.4;margin-bottom:22px;word-break:break-all}
.tf p:last-child{font-size:21px;color:#655E70}
.scale-wrap{grid-template-columns:1.4fr 1fr;align-items:start}
.scale{border-collapse:collapse;width:100%}
.scale td{padding:7px 0;border-bottom:2px solid #EADFCF;vertical-align:middle}
.scale .meta{width:290px}
.scale .meta b{display:block;font-family:Nunito;font-weight:900;font-size:22px}
.scale .meta span{font-size:16px;color:#655E70}

/* pictures */
.cats{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.cat{border-radius:24px;padding:26px 20px;text-align:center}
.cat .emo{font-size:64px;display:block;margin-bottom:10px}
.cat b{font-family:Nunito;font-weight:900;font-size:22px}
.emogrid{display:grid;grid-template-columns:repeat(6,1fr);gap:14px}
.emogrid span{background:#fff;border-radius:22px;height:112px;display:grid;place-items:center;font-size:64px;box-shadow:0 2px 0 #EADFCF}

/* patterns */
.patterns{display:grid;grid-template-columns:repeat(4,1fr);gap:28px}
.pat{height:380px;border-radius:32px;position:relative;box-shadow:inset 0 0 0 2px #EADFCF}
.pat span{position:absolute;left:20px;bottom:20px;background:#fff;border-radius:999px;padding:6px 18px;font-family:Nunito;font-weight:800;font-size:20px}
.sproutpat{background:#DDF3E6 url("data:image/svg+xml,${encodeURIComponent(sprout(60))}") 0 0/90px 60px}
.starpat{background:#FFF1C7 url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48' width='48' height='48'><path transform='translate(12 12)' d='M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z' fill='#FFD66B' stroke='#B04C08' stroke-width='1.2'/></svg>`)}") 0 0/72px 72px}
.shapes{display:grid;grid-template-columns:1fr 1fr;gap:60px;margin-top:44px;align-items:center}
.shape-row{display:flex;gap:28px;align-items:center}
.sh{width:220px;height:150px}
.blobshape{background:#A9DAF5;border-radius:46% 54% 60% 40%/50% 42% 58% 50%;width:180px}

/* ui */
.ui{display:grid;grid-template-columns:1fr 1fr;gap:80px}
.btns{display:flex;gap:20px;margin-bottom:20px;flex-wrap:wrap}
.b{font-family:Nunito;font-weight:800;font-size:24px;min-height:64px;padding:0 34px;border-radius:999px;display:inline-flex;align-items:center;gap:10px}
.b.primary{background:#F28C28;color:#2B2A33;box-shadow:0 5px 0 #B04C08}
.b.secondary{background:#fff;border:3px solid #2B2A33}
.b.quiet{background:#FFE6CC}
.b.focus{outline:5px solid #1B6EC2;outline-offset:4px}
.b.listen{background:#DDF3E6;color:#276B4A;border:3px solid #276B4A}
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.tile{height:160px;border-radius:24px;border:5px solid #EADFCF;background:#fff;display:grid;place-items:center;font-size:76px;position:relative}
.tile.sel{border-color:#1B6EC2}
.tile.ok{border-color:#276B4A;background:#DDF3E6}
.tile.ok i{position:absolute;top:-16px;right:-16px;width:44px;height:44px;border-radius:50%;background:#276B4A;color:#fff;font-style:normal;font-weight:900;display:grid;place-items:center;font-size:24px}
.tile.hint{border-color:#F28C28;background:#FFE6CC;opacity:.75}
.tile-cap{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;font-size:18px;color:#655E70;text-align:center;margin-top:10px}
.fb{display:flex;gap:20px;align-items:center;border-radius:24px;padding:18px 26px;margin-bottom:18px;font-size:22px}
.fb b{font-family:Nunito;font-weight:900}
.fb.ok{background:#DDF3E6;color:#276B4A;border:3px solid #276B4A}
.fb.try{background:#FFE6CC;color:#2B2A33;border:3px solid #F28C28}
.prog{height:28px;border-radius:999px;background:#EADFCF;overflow:hidden}
.prog div{height:100%;background:#7FCFA4;border-radius:999px;border-right:4px solid #276B4A}
.stars{display:flex;gap:6px;align-items:center;margin:20px 0}
.stars span{margin-left:14px;font-family:Nunito;font-weight:800}
.badges{display:flex;gap:18px}
.badge{background:#fff;border-radius:24px;padding:16px 22px;display:flex;gap:12px;align-items:center;box-shadow:0 2px 0 #EADFCF}
.badge .emo{font-size:42px}.badge b{font-family:Nunito;font-weight:900;font-size:20px}

/* phones */
.phone{border-radius:48px;background:#2B2A33;padding:12px;box-shadow:0 30px 60px -20px rgba(43,42,51,.35);flex-shrink:0}
.phone img{width:100%;display:block;border-radius:38px;aspect-ratio:390/844;object-fit:cover;object-position:top}
.screens{display:flex;gap:44px;justify-content:center;align-items:flex-start}
.screens figure{text-align:center}.screens figcaption{font-family:Nunito;font-weight:800;color:#2B2A33;font-size:22px;margin-top:18px}
.screens figure:nth-child(even){margin-top:50px}
.web{display:grid;grid-template-columns:1.6fr 1fr;gap:60px;align-items:center}
.browser{border-radius:22px;overflow:hidden;background:#fff;box-shadow:0 30px 60px -20px rgba(43,42,51,.35);border:2px solid #EADFCF}
.bar{height:52px;background:#F3EBDF;display:flex;align-items:center;gap:10px;padding:0 20px}
.bar i{width:14px;height:14px;border-radius:50%;background:#EADFCF}
.bar span{margin-left:20px;background:#fff;border-radius:999px;padding:3px 24px;font-size:16px;color:#655E70;flex:1}
.browser img{width:100%;display:block;height:600px;object-fit:cover;object-position:top}
.web-side{display:flex;gap:40px;align-items:center}
.web-side .prose p{font-size:21px}

/* social */
.posts{display:grid;grid-template-columns:repeat(4,360px);gap:28px;justify-content:space-between}
.post{aspect-ratio:1;border-radius:28px;position:relative;overflow:hidden;padding:28px 28px 70px}
.post{box-shadow:inset 0 0 0 2px #EADFCF}
.post-logo{position:absolute;left:28px;bottom:22px;width:150px}
.pc{height:100%;display:flex;flex-direction:column;align-items:flex-start;gap:12px}
.pc h4{font-family:Nunito;font-weight:900;font-size:38px;line-height:1.05}
.pc svg{align-self:flex-end;margin-top:-30px;width:150px;height:150px}
.pc .tag{background:#2B2A33;color:#FFF8EF;border-radius:999px;padding:4px 16px;font-size:16px;font-weight:600}
.pc .tag.lt{background:#FFF8EF;color:#276B4A}
.pc .pp{font-size:16px;color:#655E70;line-height:1.35}
.pc .pbtn{align-self:flex-end;margin-top:auto;position:relative;top:44px}
.pbtn{background:#F28C28;border-radius:999px;padding:8px 22px;font-family:Nunito;font-weight:800;font-size:20px;box-shadow:0 4px 0 #B04C08}
.pgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%}
.pgrid div{border-radius:14px;padding:6px;text-align:center;line-height:1.1}
.pgrid .emo{font-size:28px;display:block}.pgrid b{font-family:Nunito;font-weight:900;font-size:15px}
.qrow{display:flex;gap:14px}.qrow span{width:86px;height:86px;background:#fff;border-radius:20px;display:grid;place-items:center;font-size:48px}
.story-row{display:grid;grid-template-columns:200px 200px 1fr;gap:28px;margin-top:24px;height:330px}
.story{border-radius:24px;padding:18px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;overflow:hidden;box-shadow:inset 0 0 0 2px #EADFCF}
.story svg{width:80px;height:80px}
.story h4{font-family:Nunito;font-weight:900;font-size:22px;line-height:1.05}
.story p{font-size:15px;color:#655E70}
.story .pbtn{font-size:16px;padding:4px 16px;margin-top:6px}
.bigbadge{font-size:52px}
.social-note p{font-size:21px}

/* print */
.print{display:grid;grid-template-columns:820px 400px 1fr;gap:44px;align-items:start}
.cert{aspect-ratio:297/210;background:#fff;border-radius:8px;padding:22px;box-shadow:0 20px 50px -20px rgba(43,42,51,.35)}
.cert-in{height:100%;border:6px solid #FFD66B;border-radius:24px;outline:2px dashed #F28C28;outline-offset:-18px;display:flex;flex-direction:column;align-items:center;padding:30px 40px;text-align:center;background:radial-gradient(#FFE6CC 2px,transparent 2.5px) 0 0/26px 26px}
.cert-top{width:230px}
.cert-k{font-family:Nunito;font-weight:900;font-size:44px;margin-top:6px}
.cert-to{font-size:18px;color:#655E70}
.cert-name{font-family:Nunito;font-weight:900;font-size:30px;color:#EADFCF;margin:4px 0}
.cert-for{font-size:18px}
.cert-stars{display:flex;align-items:flex-end;gap:4px;margin:6px 0}
.cert-bot{display:flex;justify-content:space-between;width:100%;align-items:flex-end;margin-top:auto}
.cert-bot svg{width:80px;height:80px}
.cert-bot div{display:flex;flex-direction:column;align-items:flex-start;width:200px;font-size:14px;color:#655E70}
.cert-bot i{border-bottom:2px solid #2B2A33;width:100%;height:24px}
.flyer{aspect-ratio:148/210;background:#FFD66B;border-radius:8px;padding:30px;display:flex;flex-direction:column;box-shadow:0 20px 50px -20px rgba(43,42,51,.35);position:relative;overflow:hidden}
.fl-top{width:190px}
.flyer h4{font-family:Nunito;font-weight:900;font-size:40px;line-height:1.05;margin-top:70px}
.fl-sun{position:absolute;right:18px;top:18px}.fl-sun svg{width:96px;height:96px}
.flyer ul{list-style:none;margin-top:auto;font-size:16px;background:#FFF8EF;border-radius:18px;padding:14px 18px}
.flyer li{margin:4px 0;display:flex;gap:8px}
.fl-cta{background:#2B2A33;color:#FFF8EF;border-radius:999px;text-align:center;padding:8px;font-family:Nunito;font-weight:800;font-size:18px;margin-top:14px}
.fl-url{text-align:center;font-size:15px;margin-top:6px;font-weight:600}
.print-note p{font-size:21px}

/* stickers */
.stick-wrap{display:grid;grid-template-columns:1.3fr 1fr;gap:70px;align-items:center}
.sheet{background:#fff;border-radius:20px;padding:40px;display:grid;grid-template-columns:repeat(4,1fr);gap:26px;box-shadow:0 20px 50px -20px rgba(43,42,51,.3)}
.sticker{aspect-ratio:1;border-radius:50%;border:10px solid #fff;box-shadow:0 0 0 2px #EADFCF,0 6px 14px rgba(43,42,51,.12);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:10px}
.sticker svg{width:110px;height:110px}
.sticker b{font-family:Nunito;font-weight:900;font-size:19px;line-height:1.05}
.st-e{font-size:84px;height:110px;display:grid;place-items:center}

/* merch */
.merch{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:30px;align-items:end;margin-top:120px}
.merch figure{text-align:center}
.merch figcaption{font-family:Nunito;font-weight:800;color:#2B2A33;font-size:22px}
.tee{position:relative;width:320px;margin:0 auto 14px}
.tee-art{position:absolute;left:0;right:0;top:92px;display:flex;flex-direction:column;align-items:center}
.tee-art p{font-family:Nunito;font-weight:900;font-size:26px;color:#2B2A33}
.tote{width:260px;margin:0 auto 14px}
.handle{width:160px;height:110px;border:16px solid #E9DCC6;border-bottom:0;border-radius:90px 90px 0 0;margin:0 auto -4px}
.bag{background:#F3E8D6;height:290px;border-radius:6px 6px 20px 20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}
.bag p{font-family:Nunito;font-weight:900;font-size:30px;line-height:1.05}
.btnbadges{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:center;height:330px;align-content:center}
.pin{width:150px;height:150px;border-radius:50%;display:grid;place-items:center;box-shadow:inset 0 -8px 0 rgba(0,0,0,.08),0 10px 20px rgba(43,42,51,.18)}
.pin.small{width:100px;height:100px}
.pin span{font-family:Nunito;font-weight:900;font-size:19px;text-align:center;line-height:1.05;color:#276B4A}
.mug{display:flex;align-items:center;justify-content:center;height:330px}
.mbody{width:200px;height:230px;background:#FFF8EF;border-radius:10px 10px 40px 40px;display:grid;place-items:center;box-shadow:inset 0 0 0 3px #EADFCF,inset 0 26px 0 #F28C28}
.mhandle{width:70px;height:110px;border:18px solid #FFF8EF;border-left:0;border-radius:0 60px 60px 0;box-shadow:3px 0 0 #EADFCF}

/* voice */
.voice-top{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-bottom:36px}
.vt{background:#fff;border-radius:24px;padding:24px 28px;box-shadow:0 2px 0 #EADFCF}
.vt b{display:block;font-family:Nunito;font-weight:900;font-size:32px;color:#B04C08}
.vt span{font-size:19px;color:#655E70}
.voice{width:100%;border-collapse:separate;border-spacing:0 12px}
.voice th{text-align:left;font-family:Nunito;font-weight:900;font-size:22px;width:230px}
.voice td{padding:16px 24px;font-size:21px;width:42%}
.voice .yes{background:#DDF3E6;border-radius:18px 0 0 18px}
.voice .no{background:#FFF0F0;border-radius:0 18px 18px 0;color:#655E70}

/* motion */
.motion{display:grid;grid-template-columns:repeat(3,1fr);gap:36px}
.mo{background:#fff;border-radius:28px;padding:30px;box-shadow:0 2px 0 #EADFCF}
.mo b{font-family:Nunito;font-weight:900;font-size:28px}
.mo p{font-size:20px;color:#655E70}
.mo-stage{height:240px;position:relative;background:#FFF8EF;border-radius:20px;margin-bottom:20px}
.ball{position:absolute;width:90px;height:90px;border-radius:24px;background:#7FCFA4;border:5px solid #276B4A;top:75px;left:calc(50% - 45px)}
.pop{box-shadow:0 0 0 14px rgba(127,207,164,.25),0 0 0 30px rgba(127,207,164,.12)}
.nudge{background:#FFE6CC;border-color:#F28C28;box-shadow:-60px 0 0 -10px rgba(242,140,40,.12),60px 0 0 -10px rgba(242,140,40,.12)}
.rise{background:#A9DAF5;border-color:#1B6EC2;box-shadow:0 40px 0 -10px rgba(169,218,245,.4),0 80px 0 -20px rgba(169,218,245,.2);top:40px}
.motion-rules{margin-top:40px}

/* end */
.end-page{display:grid;place-items:center}
.end{text-align:center;display:flex;flex-direction:column;align-items:center}
.end h2{font-family:Nunito;font-weight:900;font-size:76px;line-height:1.05;max-width:1200px;margin-top:20px}
.end-logo{width:420px;margin:40px 0 24px;background:#FFF8EF;border-radius:999px;padding:22px 44px}
.end p{font-size:22px}
.end-page .pfoot{border-color:rgba(43,42,51,.15)}
`;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>LearnAble Brand Guidelines</title><style>${css}</style></head><body>${pages.join("\n")}</body></html>`;
fs.writeFileSync(path.join(BRAND, "guidelines.html"), html);

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
await p.goto(`file://${path.join(BRAND, "guidelines.html")}`, { waitUntil: "load" });
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(600);
const PREV = path.join(BRAND, "guidelines-pages");
fs.mkdirSync(PREV, { recursive: true });
const els = await p.$$("section.page");
for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(PREV, `page-${String(i + 1).padStart(2, "0")}.png`) });
await p.emulateMedia({ media: "print" });
await p.pdf({ path: path.join(BRAND, "LearnAble-Brand-Guidelines.pdf"), width: "1920px", height: "1080px", printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(`built ${els.length} pages`);
