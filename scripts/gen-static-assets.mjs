// Genera gli asset statici "di sistema" non versionati come sorgente:
// - apple-touch-icon.png (180×180) dal favicon SVG
// - images/og-default.jpg (1200×630) dall'immagine hero di un progetto
// Eseguire con: node scripts/gen-static-assets.mjs
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");

await sharp(path.join(pub, "favicon.svg"), { density: 300 })
  .resize(180, 180, { fit: "contain", background: "#ffffff" })
  .flatten({ background: "#ffffff" })
  .png()
  .toFile(path.join(pub, "apple-touch-icon.png"));

await sharp(path.join(pub, "images/progetti/megafono/hero.webp"))
  .resize(1200, 630, { fit: "cover" })
  .jpeg({ quality: 82 })
  .toFile(path.join(pub, "images/og-default.jpg"));

console.log("Asset generati: apple-touch-icon.png, images/og-default.jpg");
