# SAIL Lab V5.2 — GitHub Pages

京都教育大学 權研究室（生活工学研究室） · Synchrony, AI, and Learning Laboratory

## Deploy / 公開方法 / 배포 방법
1. Extract the ZIP. Upload all contents (index.html, assets/, en/, ko/, and the other HTML files) to the repository root. Replace existing V5 files. Keep the same GitHub Pages settings: main / (root).
2. The root defaults to Japanese; /en/ is English and /ko/ is Korean. The language links switch to the corresponding page. The old research-life.html redirects to research-learning.html.
3. The separate Interactive_Preview HTML works offline with embedded images. It is not needed for GitHub deployment. Use a normal browser, not a text/quick-look viewer, for the interactive preview.

## V5 contents
- 39 content pages (13 per language), 3 legacy redirects.
- V4 Ocean Blue & Teal design and logo retained. Hero image enlarged, Home / Projects / Research ordering.
- Research areas: Social Interaction & Synchrony; Autism Spectrum Disorder (ASD) Research; Synchrony Vision & Intelligent Systems; Human–Robot & Multimodal Interaction; AI & Learning Technologies (including Consumer Education & Life Design).
- 55 existing publication records reclassified, with 22 selected research summaries enriched from the provided LEL V6.0 reference and 11 published figure excerpts. 2015 PDA workflow reconstructed from the original paper. See ASSET_SOURCES.md for image credits.
- Korean interface, main text, publication summaries (where available), filters and page navigation. Original publication titles, author and journal metadata are retained.
- ASD overview KPI strip removed. Published study results appear only in the paper-specific summaries. Research findings are not clinical diagnostic claims.
- Extra LEL V6.0 design options (research flow hero, 3+2 grid, demos menu, figure modal) not implemented.

## Update
All content pages are static HTML. Shared design in assets/style.css; navigation & publication filters in assets/site.js. Update the corresponding Japanese, English, and Korean versions when adding a paper/news item.

## V5.1 changes
- Header lab display name: 權研究室 / Kwon Laboratory / 권 연구실. The official affiliation remains in the footer.
- Removed the internal bibliography consolidation note in all three languages; all 55 records and filters are unchanged.
- Slightly increased text size and kept the affiliation visible on smaller screens.

## V5.2 SEO Edition

- All 39 content pages have language-specific page titles and descriptions, absolute self-canonical URLs, reciprocal ja/en/ko and x-default alternates, Open Graph/Twitter metadata, and JSON-LD.
- `sitemap.xml` lists the canonical 39 pages. The three legacy `research-life.html` redirects and the Google verification file are excluded.
- Existing CSS, scripts, images, visible page bodies and publication data are unchanged. Directory URLs are canonical for each home page; existing relative navigation stays compatible with offline use.
- Upload this update at the repository root without deleting existing files. Preserve `googlebedb5172aba847cb.html` already on GitHub; it is not replaced by this update.
- Once GitHub Pages deployment is successful, submit `sitemap.xml` to the verified URL-prefix property in Google Search Console.
- Do not treat `/sail-lab/robots.txt` as a host-level robots file; only `/robots.txt` at the origin controls that host.


## V5.3.1 - Publication narratives, V5.2 layout restored
- Restores the exact V5.2 stylesheet and header layout at all viewport widths.
- Retains every V5.3 publication summary (55 entries in each language) and corresponding research-page summary. No new publication text changes.
- Stylesheet URL version is 5.3.1 to avoid stale V5.3 styles in browser caches.
- All bibliographic metadata, DOI links, filters, images, and V5.2 SEO settings remain unchanged.
- Upload the update ZIP contents to the existing repository root. Compatible with both V5.2 and V5.3. Keep the live Google verification HTML file; it is not included in this local-source backup.
- Sitemap URLs have not changed; no resubmission is required solely for this release.

## V5.3.2 - Language-aware typography
- The previous common font stack preferred Noto Sans KR ahead of Noto Sans JP. This release explicitly uses language-specific CJK fallbacks (Japanese for ja, Korean for ko), retaining Inter and Segoe UI for Latin text. English pages retain Latin-first typography.
- Original Japanese bibliographic headings, author lines and journal lines in English/Korean pages are annotated as Japanese when identifiable from their text. No text, publication data, font sizes, layout rules, SEO, or sitemap changes.
- No new font files or external webfont dependencies. Actual font availability depends on the device; install a Japanese system font if none is available.
- The stylesheet URL is versioned 5.3.2 on all 39 pages. Upload the update ZIP at the repository root; preserve the live Google verification file (not included in this local backup). No sitemap resubmission needed for this typography-only release.
