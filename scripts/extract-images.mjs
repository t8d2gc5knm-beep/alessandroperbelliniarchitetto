// Estrae hero + gallery reali dalle pagine del sito legacy (alessandroperbellini.it)
// e aggiorna cover + gallery in ogni scheda src/content/progetti/*.md.
// Le immagini restano per ora URL remoti (step successivo: download + ottimizzazione locale).
// Uso: node scripts/extract-images.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = "https://alessandroperbellini.it/progetti/";

// new slug → old slug (slug del sito legacy)
const MAP = {
  "garibaldi-14-palazzo-buri-fumanelli": "garibaldi-14-palazzo-buri-fumanelli",
  caprara: "caprara",
  "fph2020-dogana": "fph2020_dogana",
  "corte-linetti": "159-2",
  "five-eco-hause-lazise": "five-eco-hause_lazise",
  megafono: "megafono",
  "privato-102": "privato-102",
  "privato-100": "privato-100",
  "privato-115": "privato-115",
  "residenza-sara": "residenza-sara",
  mf: "mf",
  "privato-101": "privato-101",
  "la-liberta": "binali",
  biaza: "biaza",
  "home-planner": "home-planner",
  madonnina: "madonnina",
  tridentina: "tridentina",
  monte: "monte",
  "porto-san-pancrazio": "porto-san-pancrazio",
  marciaga: "marciaga",
  "via-arno": "via-arno",
  comotto: "149-2",
  edilclima: "edilclima",
  oto: "oto",
  "porto-132": "porto-132",
  "porto-180": "porto-180",
  "monte-comun": "monte-comun",
  "porto-186": "porto-186",
  "tasso-15": "tasso-15",
  tommy: "tommy",
  treviolo: "treviolo",
  "casa-magnolia": "casa-magnolia",
  "nuova-agora": "nuova-agora",
  "centro-direzionale-giendem": "centro-direzionale-giendem",
  agora: "agora",
  "malfer-garda": "malfer-garda",
  "ex-baita": "ex-baita",
  "scuola-gazzolo": "scuola-gazzolo",
  "torre-acqua": "torre-acqua",
  "piazza-san-giovanni-lupatoto": "piazza-san-giovanni-lupatoto",
};

const q = (s) => JSON.stringify(s);
const sizeRe = /-(\d+)x(\d+)(?=\.(?:jpe?g|png)$)/i;

async function fetchPage(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const r = await fetch(url, { signal: ctrl.signal, redirect: "follow" });
    if (!r.ok) return null;
    return await r.text();
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

function extract(html) {
  // Hero: <img ... src="URL" ... class="... project_main_image ...">
  let hero;
  const heroM = html.match(
    /src="(https:\/\/alessandroperbellini\.it\/wp-content\/uploads\/[^"]+\.(?:jpe?g|png))"[^>]*class="[^"]*project_main_image/i
  );
  if (heroM) hero = heroM[1];

  // Tutte le immagini uploads, esclusa la griglia "altri progetti" (310x190) e thumb piccole
  const all =
    html.match(
      /https:\/\/alessandroperbellini\.it\/wp-content\/uploads\/[^"' )]+\.(?:jpe?g|png)/gi
    ) || [];

  // dedupe per "basename senza dimensione", tenendo la larghezza maggiore
  const byBase = new Map();
  for (const url of all) {
    if (/-310x190\./i.test(url)) continue; // griglia altri progetti
    const lower = url.toLowerCase();
    if (/(logo|favicon|icon|cropped-)/.test(lower)) continue;
    const file = url.split("/").pop();
    const m = file.match(sizeRe);
    const width = m ? parseInt(m[1], 10) : 9999; // originale senza suffisso = grande
    if (width < 500) continue; // scarta thumb residue
    const base = url.replace(sizeRe, "");
    const cur = byBase.get(base);
    if (!cur || width > cur.width) byBase.set(base, { url, width });
  }

  let gallery = [...byBase.values()].map((v) => v.url);

  // fallback hero = prima immagine se non trovato il main
  if (!hero && gallery.length) hero = gallery[0];

  // togli l'hero dalla gallery (la scheda lo mostra già in cima)
  const heroBase = hero ? hero.replace(sizeRe, "") : null;
  gallery = gallery.filter((u) => u.replace(sizeRe, "") !== heroBase);

  return { hero, gallery };
}

function updateMd(slug, hero, gallery) {
  const file = join(ROOT, "src/content/progetti", `${slug}.md`);
  if (!existsSync(file)) return false;
  let txt = readFileSync(file, "utf8");

  if (hero) txt = txt.replace(/^cover:.*$/m, `cover: ${q(hero)}`);

  // rimuovi eventuale blocco gallery preesistente
  txt = txt.replace(/^gallery:\n(?:[ \t]+-.*\n)*/m, "");

  if (gallery.length) {
    const block = "gallery:\n" + gallery.map((u) => `  - ${q(u)}`).join("\n") + "\n";
    txt = txt.replace(/^(cover:.*\n)/m, `$1${block}`);
  }

  writeFileSync(file, txt, "utf8");
  return true;
}

let ok = 0;
const report = [];
for (const [slug, old] of Object.entries(MAP)) {
  const html = await fetchPage(BASE + old + "/");
  if (!html) {
    report.push(`✗ ${slug} — pagina non raggiungibile (${old})`);
    continue;
  }
  const { hero, gallery } = extract(html);
  updateMd(slug, hero, gallery);
  ok++;
  report.push(`✓ ${slug} — ${gallery.length} foto gallery${hero ? " + hero" : " (NO hero)"}`);
}

console.log(report.join("\n"));
console.log(`\n${ok}/${Object.keys(MAP).length} progetti aggiornati.`);
