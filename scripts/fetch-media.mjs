#!/usr/bin/env node
// Glass — Zero-Dependency Verified Photo Fetcher (Node 18+)
// Priority: PEXELS_API_KEY -> UNSPLASH_ACCESS_KEY -> Openverse CC commercial fallback.
// Usage: node scripts/fetch-media.mjs "<query>" [--orientation landscape|portrait|square] [--count 3] [--download ./assets/media]

import fs from "node:fs";
import path from "node:path";

// [1] CLI args & provider credentials
const argv = process.argv.slice(2);
if (!argv.length || argv.includes("--help") || argv.includes("-h")) {
  console.log(JSON.stringify({
    usage: 'node scripts/fetch-media.mjs "<query>" [--orientation landscape|portrait|square] [--count 3] [--download <dir>]',
    providers: ["PEXELS_API_KEY (free, studio-grade)", "UNSPLASH_ACCESS_KEY (free, studio-grade)", "Openverse API (zero-key commercial fallback)"]
  }, null, 2));
  process.exit(0);
}
const flag = (k, def) => (argv.includes(k) ? argv[argv.indexOf(k) + 1] : def);
const query = argv.find((a) => !a.startsWith("-") && a !== flag("--orientation") && a !== flag("--count") && a !== flag("--download")) || "";
const orient = (flag("--orientation", "landscape") || "landscape").toLowerCase();
const count = Math.max(1, Math.min(6, Number(flag("--count", "3")) || 3));
const downloadDir = flag("--download", "");
const UA = "GlassUI/1.6 (https://github.com/Mohit-webber/glass-ui)";

// [2] Provider adapters (official documented REST APIs only)
async function fromPexels(q) {
  const key = process.env.PEXELS_API_KEY;
  if (!key) return null;
  const r = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&orientation=${orient}&per_page=${count}`, { headers: { Authorization: key, "User-Agent": UA } });
  if (!r.ok) return null;
  const d = await r.json();
  return { provider: "pexels", items: (d.photos || []).map((p) => ({ id: String(p.id), url: p.src.large2x || p.src.large, width: p.width, height: p.height, alt: p.alt || q, credit: `${p.photographer} (Pexels)`, license: "Pexels Free" })) };
}

async function fromUnsplash(q) {
  const key = process.env.UNSPLASH_ACCESS_KEY;
  if (!key) return null;
  const uOrient = orient === "square" ? "squarish" : orient;
  const r = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(q)}&orientation=${uOrient}&per_page=${count}`, { headers: { Authorization: `Client-ID ${key}`, "User-Agent": UA } });
  if (!r.ok) return null;
  const d = await r.json();
  return { provider: "unsplash", items: (d.results || []).map((p) => ({ id: p.id, url: p.urls.regular, width: p.width, height: p.height, alt: p.alt_description || q, credit: `${p.user?.name || "Author"} (Unsplash)`, license: "Unsplash License" })) };
}

async function fromOpenverse(q) {
  const ratio = orient === "portrait" ? "tall" : orient === "square" ? "square" : "wide";
  const r = await fetch(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&license_type=commercial&size=large&aspect_ratio=${ratio}&mature=false&page_size=${count}`, { headers: { "User-Agent": UA } });
  if (!r.ok) return { provider: "openverse", items: [] };
  const d = await r.json();
  return { provider: "openverse", items: (d.results || []).map((p) => ({ id: p.id, url: p.url, width: p.width || 0, height: p.height || 0, alt: p.title || q, credit: `${p.creator || "Creator"} (${p.source || "Openverse"})`, license: p.license || "CC" })) };
}

// [3] Fetch, optionally download locally, and emit clean JSON
try {
  let res = (await fromPexels(query)) || (await fromUnsplash(query)) || (await fromOpenverse(query));
  if (downloadDir && res.items.length) {
    fs.mkdirSync(downloadDir, { recursive: true });
    for (let i = 0; i < res.items.length; i++) {
      const it = res.items[i];
      const imgRes = await fetch(it.url, { headers: { "User-Agent": UA } });
      if (!imgRes.ok) continue;
      const ext = (imgRes.headers.get("content-type") || "").includes("png") ? "png" : "jpg";
      const file = path.join(downloadDir, `${res.provider}-${i + 1}.${ext}`);
      fs.writeFileSync(file, Buffer.from(await imgRes.arrayBuffer()));
      it.localPath = file;
    }
  }
  const hasKey = Boolean(process.env.PEXELS_API_KEY || process.env.UNSPLASH_ACCESS_KEY);
  console.log(JSON.stringify({
    status: res.items.length ? "ok" : "empty",
    query,
    orientation: orient,
    provider: res.provider,
    count: res.items.length,
    items: res.items,
    hint: hasKey ? undefined : "For studio-grade editorial photos, set free PEXELS_API_KEY or UNSPLASH_ACCESS_KEY, or use your host agent's native image-generation tool."
  }, null, 2));
} catch (err) {
  console.log(JSON.stringify({ status: "error", query, error: err.message }));
  process.exit(1);
}
