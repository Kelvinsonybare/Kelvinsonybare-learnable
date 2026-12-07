// Renders intro.html frame by frame and encodes MP4s with ffmpeg.
// Usage: node render.cjs <brand> <w> <h> <outfile> [fps] [stillsOnly]
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
(async () => {
  const [brand, w, h, out, fpsArg, stills] = process.argv.slice(2);
  const fps = +(fpsArg || 60);
  const dir = path.join(__dirname, "frames", `${brand}-${w}x${h}`);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(`file://${__dirname}/intro.html#brand=${brand}&w=${w}&h=${h}`);
  await p.evaluate(() => window.ready);
  await p.waitForTimeout(200);
  const total = await p.evaluate(() => window.TOTAL);
  if (errs.length) throw new Error(errs.join("\n"));
  const times = stills ? stills.split(",").map(Number) : null;
  const n = times ? times.length : Math.round((total / 1000) * fps) + 1;
  for (let i = 0; i < n; i++) {
    const t = times ? times[i] : (i * 1000) / fps;
    await p.evaluate((t) => window.seek(t), t);
    await p.screenshot({ path: path.join(dir, `f${String(i).padStart(4, "0")}.png`) });
  }
  await b.close();
  if (!times) {
    execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", String(fps), "-i", path.join(dir, "f%04d.png"),
      "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out]);
    fs.rmSync(dir, { recursive: true, force: true });
  }
  console.log(brand, w, h, n, "frames", times ? dir : out);
})().catch((e) => { console.error(e); process.exit(1); });
