/* -------------------------------------------------------------------------
   SEO helpers — meta + JSON-LD builder (§7.2)
   ------------------------------------------------------------------------- */

export const SITE = {
  name: "Alessandro Perbellini Architetto",
  shortName: "Perbellini",
  url: "https://alessandroperbellini.it",
  email: "perbellini@alessandroperbellini.it",
  phone: "+390454592240",
  phoneDisplay: "+39 045 4592240",
  vat: "04136890235",
  locale: "it_IT",
  description:
    "Studio di architettura specializzato in edifici a basso consumo energetico — Passivhaus, CasaClima, NZEB — a Verona e provincia dal 1995.",
  address: {
    street: "Via Roma 1", // DA CONFERMARE col cliente
    city: "San Giovanni Lupatoto",
    province: "VR",
    postalCode: "37057",
    region: "Veneto",
    country: "IT",
  },
  geo: { lat: 45.3686, lng: 11.0411 }, // San Giovanni Lupatoto — DA AFFINARE
  social: {
    instagram: "https://www.instagram.com/", // DA CONFERMARE
    linkedin: "https://www.linkedin.com/", // DA CONFERMARE
  },
} as const;

export interface SeoProps {
  title: string;
  description?: string;
  /** path assoluto della pagina, es. "/studio" */
  path?: string;
  /** og:image relativo o assoluto */
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
}

export function buildCanonical(path = "/"): string {
  return new URL(path, SITE.url).toString();
}

/** JSON-LD: ProfessionalService + Architect + LocalBusiness per la home */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phone,
    vatID: SITE.vat,
    image: `${SITE.url}/images/og-default.jpg`,
    priceRange: "€€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.province,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    areaServed: ["Verona", "Lago di Garda", "Veneto"],
    knowsAbout: [
      "Passivhaus",
      "CasaClima",
      "Edifici NZEB",
      "Riqualificazione energetica",
      "Protocollo Itaca",
    ],
    founder: {
      "@type": "Person",
      name: "Alessandro Perbellini",
      jobTitle: "Architetto",
    },
  };
}

/** JSON-LD per una singola scheda progetto (CreativeWork) */
export function projectJsonLd(p: {
  title: string;
  description?: string;
  path: string;
  year?: number;
  location?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.description,
    url: buildCanonical(p.path),
    ...(p.image ? { image: new URL(p.image, SITE.url).toString() } : {}),
    ...(p.year ? { dateCreated: String(p.year) } : {}),
    ...(p.location ? { locationCreated: { "@type": "Place", name: p.location } } : {}),
    creator: {
      "@type": "Person",
      name: "Alessandro Perbellini",
      jobTitle: "Architetto",
    },
  };
}
