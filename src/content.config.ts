import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/* -------------------------------------------------------------------------
   PROGETTI — 42 schede in src/content/progetti/{slug}.md
   La Spec Table tecnica è alimentata da questi campi (vedi §4 / §5.4).
   Caso edge: progetti con metadati mancanti → i campi opzionali restano
   undefined e NON vengono renderizzati (niente placeholder vuoti).
   ------------------------------------------------------------------------- */
const CATEGORIE = [
  "residenziale",
  "direzionale",
  "commerciale",
  "pubblico",
  "urbanistico",
] as const;

const progetti = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/progetti" }),
  schema: z.object({
    title: z.string(),
    categoria: z.enum(CATEGORIE),
    // anno principale per ordinamento/archivio (opzionale: schede incomplete)
    year: z.number().optional(),
    excerpt: z.string().optional(),
    // immagine cover (path in /public). Sarà sostituita da Astro <Image> + foto reali.
    cover: z.string(),
    gallery: z.array(z.string()).default([]),
    // URL hero sul sito legacy — riferimento per la migrazione immagini (da rimuovere a go-live)
    legacyHero: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    // ---- Spec Table (tutti opzionali: gestione metadati incoerenti) ----
    ubicazione: z.string().optional(),
    committente: z.string().optional(),
    superficie: z.string().optional(),
    progetto: z.string().optional(), // es. "2016-2017"
    realizzazione: z.string().optional(), // es. "2017-2018"
    tipologia: z.string().optional(),
    classeEnergetica: z.string().optional(), // es. "A4"
  }),
});

/* -------------------------------------------------------------------------
   MEDIA — rassegna stampa (3 articoli) in src/content/media/{slug}.md
   ------------------------------------------------------------------------- */
const media = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/media" }),
  schema: z.object({
    title: z.string(),
    testata: z.string(),
    data: z.coerce.date(),
    excerpt: z.string().optional(),
    cover: z.string().optional(),
  }),
});

/* -------------------------------------------------------------------------
   CERTIFICAZIONI — attestati dello studio
   ------------------------------------------------------------------------- */
const certificazioni = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/certificazioni" }),
  schema: z.object({
    title: z.string(),
    ente: z.string(),
    anno: z.number().optional(),
    logo: z.string().optional(),
    order: z.number().default(99),
  }),
});

/* -------------------------------------------------------------------------
   PAGINE — long-form (studio, efficienza-energetica)
   ------------------------------------------------------------------------- */
const pagine = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pagine" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = { progetti, media, certificazioni, pagine };
export { CATEGORIE };
