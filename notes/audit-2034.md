# Audit and fix plan, from v20.34 (2026-12-07)

State: 20.34 published (versionCode 77, sha256 c9e62b00…e30776b1). Nothing else is published until the harness has exercised a batch.

## Batches (fixed order)

1. Video export end to end: save to device, open-folder button, share secondary, encoder timing measured on a real clip.
2. Encyclopedia download: partial-file fix, byte progress from dlStatus, all 30 chapters fetched and committed in the harness.
3. Audit one area at a time: promises/callbacks that can end without a message; audio and recitation; prayer times, alarms, notifications (app closed, device asleep); data loading for books, hadith, seerah, search; settings and persistence; storage limits and the out-of-space path; RTL and layout at the sizes actually used.

Rules: same signature, versionCode above 77, raise the feed, report version/versionCode/sha256. Never call something fixed on his phone before his own result says so.

## Findings so far

### F1. dlHas returns a path, not a size (settled, no change needed)
Read from the published APK's `Bridge.smali`:
- absent → `""`; present → `getAbsolutePath()`; condition `exists() && length() > 0`.
- So `if (!have) kick()` does fire and the download does start. The "dlHas returns a size so kick never runs" theory is refuted.

### F2. A partial file wedges a chapter permanently (cause of the 30/30 failure)
- Since 20.31 the length test is `> 0`, so any partial file counts as present.
- `dlStart` also returns early when `dlHas` is non-empty, so a partial file blocks a fresh download.
- The poll then resolves at once, `mwRead` fails on the truncated gzip, the retry repeats the same instant failure, and every chapter is counted failed within minutes.
- Fixed in 20.34: the file is validated after download, deleted when it fails validation, re-fetched once; each chapter is stored under its final key as soon as it validates; a failed run no longer clears what succeeded; the message names the chapter and the step.

### F3. The card shows 0.0 of 61.5 while chapter 1 is coming down
- `MWB.got` only advances per finished chapter. The native side already exposes `dlStatus()` → `[{name, pct}]` for in-flight downloads, and nothing uses it. Use it for the bar. (Batch 2.)

### F4. Video export could hang with no message (cause of the 5th build's silence)
- The progress bar is drawn inside `draw()` and only updates when the fraction jumps 5%, so the last update lands at 95%: a full-looking bar does not mean the encode finished.
- `vpEncode` resolves only after `enc.flush()`; the `error` callback covers a thrown encoder error, not a silent stall. A stalled encoder leaves the promise pending: no resolve, no reject, no toast, and nothing after it (including the 20.33 FileReader timeout) is ever reached.
- Fixed in 20.34: encoder watchdog (10 s without an output → reject naming the frame), 12 s flush timeout, queue-spin guard, try/catch in the output callback, and an export watchdog in `vpShareTap` (45 s) naming the last stage from `__vpStage`/`__vpN`.

### F5. Native methods available for public storage (unverified)
`saveBackupFile(String)` and `openBackupFile()` exist in `Bridge`. Whether they write to public storage (MediaStore Downloads/Movies) has not been read yet. Read them before adding a new native method for "save video".

## Harness status

- Page render works. The download path runs end to end for the first chapters: ch-01 fetched 3,444,138 B, decompressed to 7,563,227 chars, stored, native file deleted, then ch-02. Measured in `mwdiag34.js`.
- A full 30-chapter run does not finish inside one 105 s call. The runner needs to append progress to a file (`fs.appendFileSync`) each poll so a killed run still leaves numbers, and the call budget has to be split.
- Two of my own harness defects cost a round and are fixed: the card selector was wrong, and the stale-file stub re-armed the fake file after each delete so every chapter failed because of the stub, not the app.
- Not yet measured: the 30-chapter completion, the encoder timing on a 3 s 1080p60 clip, the flush resolution.

## Next run, in order

1. Make the harness log to disk, then run the 30-chapter test on 20.34 (clean, then with stale files) and record the counts.
2. Diagnostics screen in settings: HTTP status, bytes, elapsed, whether progress fired; frames pushed, flush resolved, elapsed for a 3 s 1080p60 clip; WebView version.
3. Read `saveBackupFile`/`openBackupFile`, then add the save-to-device button with the folder path and an open-folder button.

## Harness resume (added after the 20.34 measurement)

A full 30-chapter run needs about five minutes of harness time (10 s per chapter in headless Chrome; 9 of 30 completed in 95 s, monotonic, zero errors). One call is capped at 120 s, so the run is now resumable: pass `PROFILE=/tmp/cdp/ud-mw-main` and the browser profile (and its IndexedDB) survives between calls, so each call skips the chapters already stored and continues. Three or four calls finish the set, and the counts land in `/tmp/h34.progress`.

## Harness results on 20.34 (measured)

- Clean path: 30/30 chapters, `done=true`, start=30 del=30 done=30 err=0, 26.7 s.
- Stale files on device (the 20.33 failure state): 30/30, start=30 del=60 done=30 err=0, ~20 s. Each bad file is detected, deleted, re-downloaded, validated, stored, and the transport file removed after the store.
- Same test on the 20.33 assets: start=0 del=0, nothing downloaded and nothing cleaned. That is the wedge he saw.
- Harness hygiene: kill leftover Chrome between runs. 125 zombie browsers took the load average to 18 and made a 30-chapter run look like 1 chapter per call.
- Still owed: the video measurement path (3 s 1080p60: frames pushed, whether flush resolved, elapsed).
