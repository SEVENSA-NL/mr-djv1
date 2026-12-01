# Mister DJ impression cards

The active site is the Next.js 15/React 19 App Router in this directory. The
site content is maintained in page components and `messages/{nl,en}.json`; this
source contains no CMS integration for the impression page.

`app/[locale]/impressies/page.tsx` follows the existing shared CaseCard
semantic contract using local `<article>`, category, heading link, summary and
image markup. `app/globals.css` contains a Mister DJ-specific, scoped style
projection. It does not import or redistribute the private design-system
package or any Envato source.

The layout observation came from the existing Floka portfolio-card pattern in
the retained Envato archive (`floka` package SHA-256
`8c75834619648a8900837a521c27f58023c12b7651131331f75334935ce13db1`, retained
`style.css` anchor SHA-256
`9485fe053adbd5960c6a8294dfe1a9d1cebc68807fdfedfc4681b3f2292eba79`). Only the
general portfolio-card composition was used as a visual reference; the local
markup and CSS were authored for this Next.js site.

The three displayed WebP files are existing, tracked Mister DJ marketing
images, generated as illustrations. They are disclosed on-page and are not
presented as photographs or evidence of particular customers or events:

| File | SHA-256 |
| --- | --- |
| `public/images/portfolio/wedding-sfeer.webp` | `b48b1157c92d985ac3fb11f9bbc7c2eaa848dd11a7aee5ed0f4e3d65b8e44591` |
| `public/images/portfolio/bedrijfsfeest-sfeer.webp` | `7150963a92fb86359aafca1387db18661c0e49bef8cbf2e0d31a1c3632edf842` |
| `public/images/portfolio/privefeest-sfeer.webp` | `59531f5f87aa2b5ecebbc2004cd0d5b053f8d69aaf23ddd1412e4d5b2b819234` |
