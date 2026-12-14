#!/usr/bin/env node
// Glass — Tier 1 Rendered DOM & W3G APCA Audit (optional Playwright, zero auto-install)
// Usage: node scripts/audit-dom.mjs <url> [--shots <dir>]

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

// [1] CLI argument parser & graceful skip helper
const skip = (reason) => { console.log(JSON.stringify({ status: "skipped", tier: "dom-1", reason })); process.exit(0); };
const argv = process.argv.slice(2);
const shotsIdx = argv.indexOf("--shots");
const shotsDir = shotsIdx >= 0 ? argv[shotsIdx + 1] : null;
const url = argv.find((a, i) => !a.startsWith("--") && (shotsIdx < 0 || i !== shotsIdx + 1));
if (!url) { console.log(JSON.stringify({ status: "error", message: "Usage: node audit-dom.mjs <url> [--shots <dir>]" })); process.exit(1); }

// [2] Optional Playwright resolver, URL probe & system Chrome/Edge launcher
async function loadPlaywright() {
  for (const mod of ["playwright", "playwright-core"]) {
    try { return await import(mod); } catch {}
    try { return createRequire(path.join(process.cwd(), "package.json"))(mod); } catch {}
  }
  return null;
}

async function probeUrl(target) {
  if (target.startsWith("file://")) return { ok: true };
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 2500);
  try {
    const r = await fetch(target, { signal: c.signal });
    return { ok: r.status < 500, reason: `http-${r.status}` };
  } catch (e) {
    return { ok: false, reason: e?.name === "AbortError" ? "url-timeout" : "url-unreachable" };
  } finally { clearTimeout(t); }
}

async function launchBrowser(pw) {
  for (const opts of [{ headless: true }, { headless: true, channel: "chrome" }, { headless: true, channel: "msedge" }]) {
    try { return await pw.chromium.launch(opts); } catch {}
  }
  return null;
}

// [3] In-browser audit: W3G APCA Lc, ancestor compositing, overflow, typography & surfaces
function inspectDom() {
  const rgba = (s) => {
    if (!s || s === "transparent") return [0, 0, 0, 0];
    const m = s.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,/\s]+([\d.]+))?\s*\)/i);
    return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : null;
  };
  const blend = (f, b) => [f[0] * f[3] + b[0] * (1 - f[3]), f[1] * f[3] + b[1] * (1 - f[3]), f[2] * f[3] + b[2] * (1 - f[3]), 1];
  const yLum = ([r, g, b]) => {
    const y = 0.2126729 * (r / 255) ** 2.4 + 0.7151522 * (g / 255) ** 2.4 + 0.0721750 * (b / 255) ** 2.4;
    return y > 0.022 ? y : y + (0.022 - y) ** 1.414;
  };
  const apca = (fg, bg) => {
    const yt = yLum(fg), yb = yLum(bg);
    if (Math.abs(yb - yt) < 0.0005) return 0;
    const s = yb > yt ? (yb ** 0.56 - yt ** 0.57) * 1.14 : (yb ** 0.65 - yt ** 0.62) * 1.14;
    return Math.abs(s) < 0.1 ? 0 : +(((s > 0 ? s - 0.027 : s + 0.027) * 100).toFixed(1));
  };
  const sel = (el) => {
    const t = el.tagName.toLowerCase();
    if (el.id) return `${t}#${el.id.slice(0, 20)}`;
    const c = typeof el.className === "string" ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, 2).join(".") : "";
    return c ? `${t}.${c.slice(0, 28)}` : t;
  };
  const compBg = (el) => {
    const stack = [];
    for (let cur = el; cur?.nodeType === 1; cur = cur.parentElement) {
      const cs = getComputedStyle(cur);
      if (+cs.opacity < 0.99) return { skip: "opacity" };
      if (cs.backgroundImage && cs.backgroundImage !== "none") return { skip: "bg-image" };
      const c = rgba(cs.backgroundColor);
      if (c && c[3] > 0) { stack.push(c); if (c[3] >= 0.999) break; }
    }
    return { rgb: stack.reduceRight((bg, fg) => blend(fg, bg), [255, 255, 255, 1]) };
  };
  const isBox = (cs, r) => r.width >= 120 && r.height >= 60 && (((parseFloat(cs.borderTopWidth) || 0) > 0 && cs.borderTopStyle !== "none" && cs.borderTopColor !== "rgba(0, 0, 0, 0)") || (cs.boxShadow && cs.boxShadow !== "none"));

  const bodyPx = parseFloat(getComputedStyle(document.body).fontSize) || 16;
  const h1 = document.querySelector("h1");
  const h1Px = h1 ? parseFloat(getComputedStyle(h1).fontSize) : null;
  const apcaFails = [], fonts = new Set(), radii = new Set(), cueSamples = [], looseDisplay = [], wideProse = [];
  let skippedComposite = 0, cueStackCount = 0, nestedCardCount = 0, tableNoTabular = 0;
  let smallSelects = 0, unlabeledInputs = 0, centeredProse = 0, disabledOrInputShadow = 0;

  // Form ergonomics checks (cardinality & persistent labels)
  for (const s of document.querySelectorAll("select")) {
    const r = s.getBoundingClientRect();
    if (r.width >= 2 && s.options.length >= 2 && s.options.length <= 4) smallSelects++;
  }
  for (const inp of document.querySelectorAll("input,select,textarea")) {
    const r = inp.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || /^(hidden|submit|button|reset)$/i.test(inp.type || "")) continue;
    const hasLabel = (inp.labels && inp.labels.length > 0) || inp.getAttribute("aria-label") || inp.getAttribute("aria-labelledby");
    if (!hasLabel) unlabeledInputs++;
  }

  const nodes = [...document.querySelectorAll("h1,h2,h3,h4,p,a,button,label,td,th,li,span,div,section,article,table,input")].slice(0, 320);
  for (const el of nodes) {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") continue;

    const fam = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim();
    if (fam && !/mono|code|courier|consolas/i.test(fam)) fonts.add(fam);
    const br = parseFloat(cs.borderTopLeftRadius) || 0;
    if (br >= 2 && br < 900) radii.add(`${Math.round(br)}px`);
    if (el.tagName === "TABLE" && !cs.fontVariantNumeric.includes("tabular-nums")) tableNoTabular++;
    if ((el.matches("input,[disabled]") && cs.boxShadow && cs.boxShadow !== "none" && !cs.boxShadow.includes("inset"))) disabledOrInputShadow++;
    if (el.tagName === "P" && cs.textAlign === "center" && r.height > (parseFloat(cs.lineHeight) || 24) * 2.2) centeredProse++;

    if ((parseFloat(cs.borderTopWidth) || 0) > 0 && cs.borderTopStyle !== "none" && cs.boxShadow !== "none" && cs.backdropFilter && cs.backdropFilter !== "none") {
      cueStackCount++;
      if (cueSamples.length < 3) cueSamples.push(sel(el));
    }
    if (/^(DIV|ARTICLE|SECTION)$/.test(el.tagName) && isBox(cs, r)) {
      let depth = 0;
      for (let p = el.parentElement; p && p !== document.body && depth < 2; p = p.parentElement) {
        if (isBox(getComputedStyle(p), p.getBoundingClientRect())) depth++;
      }
      if (depth >= 1) nestedCardCount++;
    }

    const txt = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(" ").trim();
    if (!txt) continue;

    const fs = parseFloat(cs.fontSize) || 16, fw = parseInt(cs.fontWeight, 10) || 400;
    if (fs >= 32 && (cs.letterSpacing === "normal" || parseFloat(cs.letterSpacing) >= 0) && looseDisplay.length < 2) looseDisplay.push(`${sel(el)} (${Math.round(fs)}px, ls:${cs.letterSpacing})`);
    if (el.tagName === "P" && txt.length >= 120) {
      const ch = Math.round(r.width / (fs * 0.52));
      if (ch > 85 && wideProse.length < 2) wideProse.push(`${sel(el)} (~${ch}ch)`);
    }

    const fg = rgba(cs.color), bg = compBg(el);
    if (!fg || fg[3] < 0.05) continue;
    if (bg.skip) { skippedComposite++; continue; }
    const lc = Math.abs(apca(fg[3] < 0.999 ? blend(fg, bg.rgb) : fg, bg.rgb));
    const min = fs >= 24 || (fs >= 18.66 && fw >= 600) || /^(BUTTON|A)$/.test(el.tagName) ? 45 : fs < 14 ? 60 : 75;
    if (lc < min) apcaFails.push({ sel: sel(el), lc, min, px: Math.round(fs), txt: txt.slice(0, 24) });
  }

  apcaFails.sort((a, b) => (b.min - b.lc) - (a.min - a.lc));
  return {
    overflowPx: Math.max(0, Math.round(document.documentElement.scrollWidth - window.innerWidth)),
    bodyPx: Math.round(bodyPx),
    h1BodyRatio: h1Px ? +(h1Px / bodyPx).toFixed(2) : null,
    nonMonoFonts: [...fonts].slice(0, 5),
    radiiCount: radii.size,
    radiiSample: [...radii].slice(0, 6),
    apcaFailCount: apcaFails.length,
    apcaWorst: apcaFails.slice(0, 5),
    skippedComposite, cueStackCount, cueSamples, nestedCardCount, tableNoTabular, looseDisplay, wideProse,
    smallSelects, unlabeledInputs, centeredProse, disabledOrInputShadow
  };
}

// [4] Desktop (1440px) + Mobile (390px) execution & optional 2-shot capture
(async () => {
  const pw = await loadPlaywright();
  if (!pw?.chromium) skip("playwright-not-installed");
  const probe = await probeUrl(url);
  if (!probe.ok) skip(probe.reason);
  const browser = await launchBrowser(pw);
  if (!browser) skip("chromium-binary-missing");

  const shots = {};
  try {
    const runView = async (name, viewport, fullAudit) => {
      const ctx = await browser.newContext({ viewport });
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 12000 });
      await page.waitForTimeout(fullAudit ? 400 : 300);
      const data = fullAudit
        ? await page.evaluate(inspectDom)
        : await page.evaluate(() => Math.max(0, Math.round(document.documentElement.scrollWidth - window.innerWidth)));
      if (shotsDir) {
        fs.mkdirSync(shotsDir, { recursive: true });
        shots[name] = path.join(shotsDir, `${name}-${viewport.width}.png`);
        await page.screenshot({ path: shots[name], fullPage: false });
      }
      await ctx.close();
      return data;
    };

    const desktop = await runView("desktop", { width: 1440, height: 900 }, true);
    const mobileOverflowPx = await runView("mobile", { width: 390, height: 844 }, false);
    console.log(JSON.stringify({ status: "ok", tier: "dom-1", url, desktop, mobileOverflowPx, ...(shotsDir ? { shots } : {}) }));
  } finally {
    await browser.close();
  }
})().catch((e) => skip(e?.message?.slice(0, 80) || "runtime-error"));
