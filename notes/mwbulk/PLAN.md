# Encyclopedia: what is done and what is next

## Done
- 26,104 entries, each a verbatim substring of its islamqa.info page (answer + question + title + datePublished all checked in code).
- Split into the 30 existing chapters by `split.py` (in this folder). Chapter totals and byte counts in `index.json` (built alongside the chapters).
- Prebuilt title index: `mw-index.js.gz` (26,104 titles, 35,137 tokens, 4.27 MB raw / 1.44 MB gz).
  Shape: `window.MWIDX={ch:[{k,n,f,b}], t:[[id,title,chapterIdx]], x:{token:[idx...]}}`.
- Measured in headless Chrome on this corpus: parse 38 ms; per-keystroke linear scan 35-38 ms;
  token-map build 84 ms; token lookup 6-14 ms. On a phone multiply by ~3-5, so the token map
  MUST be built at build time and shipped, never on the device.

## Next: app side
1. Ship `mw-index.js` as a lazy asset loaded only when the encyclopedia screen opens
   (`lazyData(...)`, same three-state guard as the other data files).
2. Keep `data/mawsuah.js` (509 entries) as a shipped chapter so nothing regresses offline.
3. Chapter files are NOT bundled. Fetch on first open and cache on the device.
   URL must use the app's own release tag, never `latest`:
   `https://github.com/youssef-adhkar/adhkar-app/releases/download/<APP_TAG>/ch-NN.json`
   `app.js` currently hardcodes `UPDATE_JSON_URL` with `releases/latest/download/latest.json`
   at line ~10371; add an `APP_TAG` constant next to it and bump it with each release.
4. States for a chapter: not downloaded (offer download), downloading (progress), failed
   (visible error + retry), ready. A 404 must show the failure, never a spinner.
5. Search = token lookup in the shipped index only. No per-keystroke normalisation of the
   whole corpus. Result card says whether the chapter is already on the device.
6. Encyclopedia search needs the same ابن/بن and عبد العزيز/عبدالعزيز normalisation the
   library already has (v20.26, app.js ~1307) - it is not applied there yet.

## Numbers to take after wiring
- search latency on the full index, chapter open, cold start, app size.
- Baseline before the encyclopedia (measured, headless Chrome, 3 runs, median):
  home screen ready 176 ms, first contentful paint 112-136 ms, 22 requests, 1.97 MB served
  at boot. Assets folder 42 MB total, of which 35 MB is data. Phone is ~3-5x slower: estimate,
  not a measurement.

## Publishing
Chapter files go up as release assets TOGETHER with the APK, after the user approves the build.
No content-only release. Do not force-push to purge the oversized blob in history; noted in README.md.
