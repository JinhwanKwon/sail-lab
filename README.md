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


## V5.4 Research Update — 2026-12-18
- Adds the 17 December 2026 Diagnostics article to Home, Publications (56 records per language), research-asd, research-social, Projects and News in ja/en/ko.
- Uses the published 30-page PDF, including original Figures 1, 3 and 4 (see ASSET_SOURCES.md). Distinguishes movement amount and temporal coupling; documents reuse of the earlier dyads and limits of inference.
- Base: live GitHub main commit 460d4c3004a621bf49e0179a7fda6a18fbe178aa (V5.3.2). CSS, JS, typography, canonical URLs, language alternates, sitemap, existing images and Google verification unchanged. Additive ScholarlyArticle JSON-LD on Publications.
- Upload the update ZIP contents at repository root after approval; never remove existing files. Full ZIP includes the original Google verification file. No GitHub changes have been made.


## V5.4.1 Research Update — 2026-12-18
- Removes the standalone Diagnostics callout from Home (news announcement retained). Replaces the study narrative in Publications, ASD Research and Social Interaction & Synchrony with the approved concise two-paragraph text in ja/en/ko. Updates the Autism & Dyadic Communication project sentence.
- ASD Research: Figures 1, 2, 4; Social Interaction & Synchrony: Figures 2, 4. Responsive figure sizing scoped to these entries. Existing layout, fonts, SEO, sitemap and Google verification retained.
- Update ZIP is cumulative against the live V5.3.2 base; upload only after approval.

## V5.4.2 — Navigation & language selector — 2026-12-19
- All 39 localized content pages use the navigation order Home, Research, Projects, Publications, Members, Teaching, News, Contact. The current-page indicator and all link targets are unchanged.
- JP / EN / KR use the same Latin font stack (Arial first), weight, responsive size and fixed equal button width. Body typography and language-specific fallback fonts remain unchanged.
- CSS version query updated to 5.4.2 on all 39 pages to avoid stale stylesheet caching.
- V5.4.1 research contents, figures, links, sitemap and Google verification retained. Review before publishing; cumulative update ZIP targets the previously verified V5.3.2 base.

## V5.4.3 — High-resolution Figure 4 — 2026-12-19
- Replaces Diagnostics 2026 Figure 4 with author-supplied high-resolution original (4260 × 1860, lossless WebP) for ASD and Social research pages in all three languages. Figure 4 is centered, capped at 700px, responsive, and clickable for full-resolution viewing. Cache-busted asset URL. All other content and design unchanged.
- No deployment until approval.

## V5.4.4 — AI in Medicine benchmark figure — 2026-12-19
- Add published Figure 1 to ASD Research (JA/EN/KO). Figures 1 and 2 are paired on desktop; Figure 3 sits centered below. Existing responsive grid stacks all three on mobile. Figure 1 links to the full-resolution asset. No other page content changed.
- Projects imagery/layout remains unchanged pending approval of the LEL panorama proposal. No deployment.

## V5.4.5 — Projects overview — 2026-12-19
- Places the updated LEL five-area panorama directly before project cards in JA/EN/KO Projects pages. Responsive uncropped image with full-size link, localized alt text and caption. Replaces the mid-page Synchrony Vision block; original published figures retained in dedicated research pages. No changes to project cards, navigation, SEO, sitemap or Google verification. No deployment.

## V5.4.6 — Diagnostics news wording — 2026-12-19
- Updates the Diagnostics 2026 headline in Home and News in JA/EN/KO and the News summary to emphasize nonverbal communication in ASD and the distinction between movement quantity and partner-specific temporal coupling. The approved Japanese wording is retained verbatim; translations preserve its meaning. Scientific summaries, figures and all other content remain unchanged.
