// Scarica in locale cover + gallery (ora URL remoti del sito legacy), le converte
// in WebP ottimizzato (sharp) in public/images/progetti/{slug}/ e riscrive i .md
// con i path locali. Rende il sito indipendente dal dominio legacy.
// Uso: node scripts/download-images.mjs
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  existsSync,
  readdirSync,
  rmSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PROG = join(ROOT, "src/content/progetti");
const q = (s) => JSON.stringify(s);

const slugs = readdirSync(PROG)
  .filter((f) => f.endsWith(".md"))
  .map((f) => f.replace(/\.md$/, ""));

function parseFrontmatter(txt) {
  const cover = txt.match(/^cover:\s*"([^"]+)"/m)?.[1];
  const galleryBlock = txt.match(/^gallery:\n((?:[ \t]+-.*\n)+)/m)?.[1] ?? "";
  const gallery = [...galleryBlock.matchAll(/-\s*"([^"]+)"/g)].map((m) => m[1]);
  return { cover, gallery };
}

async function fetchBuf(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 30000);
  try {
    const r = await fetch(url, { signal: ctrl.signal, redirect: "follow" });
    if (!r.ok) return null;
    return Buffer.from(await r.arrayBuffer());
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

async function toWebp(buf, outPath) {
  await sharp(buf)
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(outPath);
}

// pool con concorrenza limitata
async function pool(items, limit, worker) {
  const results = new Array(items.length);
  let i = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await worker(items[idx], idx);
    }
  });
  await Promise.all(runners);
  return results;
}

let totImg = 0;
const report = [];

for (const slug of slugs) {
  const file = join(PROG, `${slug}.md`);
  let txt = readFileSync(file, "utf8");
  const { cover, gallery } = parseFrontmatter(txt);

  // salta se già locale
  if (cover && !/^https?:/.test(cover)) {
    report.push(`· ${slug} — già locale, skip`);
    continue;
  }

  const dir = join(ROOT, "public/images/progetti", slug);
  mkdirSync(dir, { recursive: true });
  // pulisci eventuali placeholder svg / run precedenti
  for (const f of readdirSync(dir)) {
    if (/\.(svg|webp)$/.test(f)) rmSync(join(dir, f));
  }

  // cover → hero.webp
  let localCover = null;
  if (cover) {
    const buf = await fetchBuf(cover);
    if (buf) {
      try {
        await toWebp(buf, join(dir, "hero.webp"));
        localCover = `/images/progetti/${slug}/hero.webp`;
        totImg++;
      } catch {}
    }
  }

  // gallery → 01.webp, 02.webp ...
  const localGallery = [];
  const downloaded = await pool(gallery, 8, async (url, idx) => {
    const buf = await fetchBuf(url);
    if (!buf) return null;
    const name = String(idx + 1).padStart(2, "0") + ".webp";
    try {
      await toWebp(buf, join(dir, name));
      return `/images/progetti/${slug}/${name}`;
    } catch {
      return null;
    }
  });
  for (const p of downloaded) if (p) localGallery.push(p);
  totImg += localGallery.length;

  // riscrivi frontmatter con path locali
  if (localCover) txt = txt.replace(/^cover:.*$/m, `cover: ${q(localCover)}`);
  txt = txt.replace(/^gallery:\n(?:[ \t]+-.*\n)*/m, "");
  if (localGallery.length) {
    const block =
      "gallery:\n" + localGallery.map((u) => `  - ${q(u)}`).join("\n") + "\n";
    txt = txt.replace(/^(cover:.*\n)/m, `$1${block}`);
  }
  writeFileSync(file, txt, "utf8");

  report.push(
    `✓ ${slug} — ${localCover ? "hero" : "NO hero"} + ${localGallery.length}/${gallery.length} gallery`
  );
}

console.log(report.join("\n"));
console.log(`\nTotale immagini locali scritte: ${totImg}`);
