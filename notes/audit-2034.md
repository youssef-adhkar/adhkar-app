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

## F5 answered: how the app writes a file to public storage

- `Bridge.saveBackupFile(String)` posts to `MainActivity.saveBackupFile(String)` on the UI thread. That is the system create-document flow (the user picks the folder), already working for backups. It is not a MediaStore write, and it does not return a path.
- `Bridge.openBackupFile()` posts a runnable (`Bridge$22`) that opens a document picker.
- There is no MediaStore method in `Bridge`. A "save the video to Downloads/Movies and show the folder" button needs a new native method (MediaStore.Downloads insert + write + return the public path), added in smali and built the same way as the other native edits. The create-document flow is the fallback that needs no native change.

## v20.35 (versionCode 78, sha256 366ed956…221570)

Measurement screen in settings: version and code, raw `dlHas('ch-01.json.gz')`, `dlStatus` during an attempt, storage quota and usage, the ch-01 download with bytes/entries/ms and the error text, and a 3 s 1080p60 encode with the codec, frames pushed, whether flush resolved and the elapsed time, plus a copy button.

Harness run of the screen itself: card renders, button wired, `dlHas` returns `""`, ch-01 3,444,138 B → 7,563,227 chars → 2,245 entries (expected 2,245) in 454 ms, encode codec `vp09.00.41.08`, 180 frames pushed, flush resolved, 3,987 ms. A software VP9 encode of 3 s of 1080p60 taking 4 s is a strong candidate for the stall on his phone; his own numbers decide.

## Next run

1. Read his diagnostics output when it arrives (that is the whole point of 20.35). Until it arrives, do not change the encyclopedia mechanism again.
2. Save-to-device: add the MediaStore native method, then the button, the folder path and the open-folder button. Share becomes secondary.
3. Byte-level progress from `dlStatus` on the encyclopedia card.
4. Then the audit batch order.

## v20.37 (versionCode 80, sha256 3ca62042…2599184)

Shipped: the self-measurement card (runs on the first home render after a new versionCode, stores the text, re-renders home, copy button), the software encode path at 720x1280@30, and the no-aac branch now calls `v17nativeVideo` instead of promising a fallback it never ran.

Harness proof of the auto measurement: card renders by itself; versionInfo name=20.37 code=80; `dlHas(ch-01)` returns `""`; ch-01 403 ms, 7,563,227 chars, 2,245 entries = expected; encode vp09 720x1280@30, 90 frames, flush resolved, 2,207 ms; the whole measurement takes about 3 s.

Deferred with the owner's agreement pending the native work: save to device. `saveBackupFile` is a fixed ACTION_CREATE_DOCUMENT for `application/json` with a fixed title, so it cannot carry an MP4. Plan agreed: a MediaStore.Downloads insert under Downloads/Sakinah named after the ayah, the button opens the file itself with ACTION_VIEW on the content URI and the video mime, the full path shown as selectable text, a plain message when no player exists, and ACTION_CREATE_DOCUMENT as the fallback below API 29. No harness or emulator can exercise native code here, so this ships as its own build with its own first run on his phone.

## Audit counters (app.js 12,342 lines, books.js 1,030)

- 305 empty `catch (...) {}` blocks. Most are deliberate guards around native calls, but the class is the one that has cost us five builds: a failure that produces no message.
- 13 `new Promise(` sites, and 83 `.then(` against 43 `.catch(`: chains that can settle as a rejection with nobody listening.
- 0 `await` (the code is ES5 style), so every async path is a hand-built chain.
- Triage order: the sites on user-visible paths first (share/export, encyclopedia download, update check, prayer alarms and notifications, storage), then the rest. Each entry in the findings list needs file, line, what can end silently, and severity before any fix.

## 20.38 (versionCode 81) - save and open a real video file

- Native: new `Saver.smali` with static `save(Activity, name, base64, mime)` returning a single string `OK|<uri>|Download/Sakinah/<name>` or `ERR|<step>|<msg>`. Steps reported separately: decode, insert, stream, write, publish, verify. MediaStore.Downloads on API 29+, `Environment.DIRECTORY_DOWNLOADS` + setDestinationInExternalPublicDir below 29 (the same branch). `is_pending=1` during the write; the row is deleted when the stream is null or the final size does not match what was written, and the failing step is named.
- Native: static `open(Activity, uri, mime)` -> `ACTION_VIEW` on the content URI with the video mime type (not the folder), returning `""` on success or `ERR|no-player|none` when no activity resolves, so the page can say plainly that no player is installed.
- Bridge: two `@JavascriptInterface` delegators, `saveVideo` and `openVideo`, each wrapped in try/catch returning `ERR|bridge|exception` rather than throwing across the bridge.
- Page: "احفظ فيديو تجربة" on the diagnostics card builds a 3 s 720x1280@30 webm, base64s it, calls `saveVideo`, shows the returned path as selectable text and an "افتح الفيديو" button calling `openVideo`.
- Harness (page side, stubbed bridge): button present, `App.diagSave()` produced a 1,133,563-char base64 webm, called `saveVideo` with name `sakinah-test-<ts>.webm` and mime `video/webm`, parsed `OK|content://test/9|Download/Sakinah/<name>` and rendered the path plus the open button; clicking it called `openVideo('content://test/9','video/webm')` and an empty reply left the no-player message hidden. The native half is compiled and signed but cannot be executed in this environment: its first real run is on the phone, which is why the button sits on the diagnostics card and not on the preview screen.

## 20.39 (unpublished, batched) - encyclopedia download shows movement

- The bar moved only when a whole chapter finished, and one chapter takes a minute or more, so the card looked frozen. It now reads the in-flight file's percentage from the downloader (`dlStatus`) every 700 ms and adds the partial bytes to the finished ones: `MWB.cur` holds the part being downloaded, `mwbShown()` folds its share into the total, and a new line under the bar names the part (`باب N من ٣٠ · NN٪`).
- When the downloader reports no percentage for the file, the line shows the part name with no number rather than a made-up one. The watcher stops itself when the state leaves `downloading`, and `mwbFail` stops it too.
- Harness: sampled the card every 350 ms during a stubbed download that reports 15% steps. The bar percent and the megabyte count moved inside each part (for example ٦٪ ٢.٦ ميجا -> ٧٪ ٣.١ -> ٨٪ ٣.٤ across part 1), and the part line read `باب ١ من ٣٠ · ٧٥٪` then `باب ٢ من ٣٠` before the downloader had a percentage, then `باب ٢ من ٣٠ · ٣٠٪`. No invented numbers.
- Regression, 30 chapters, harness stubbed: clean run 31 starts / 31 done / 0 errors (one part was re-kicked by the 5 s retry), stale-files run 30 starts / 30 done / 60 deletes / 0 errors. Both reached the ready state.

## Full-read findings, video export path (20.39 working tree)

Read: vpShareTap 10747-10779, vpCap 10701-10731, vpGate 10732-10746, vpExportClip 10781-11151 (audio half 10826-10880), diagSave 2927-2987.

**F6 (high) - the recitation audio can fail and the export still ships a silent video.** Three separate places turn an audio failure into silence with nobody told:
- `v17raw(pp.seg.audio).catch(function () { return null; })` at 10834 and `v17pcm(...).catch(function () { return null; })` at 10835: a segment whose audio fails to fetch or decode becomes null.
- After that, `if (!packets.length) return null;` at 10858 and `.then(function (ab1) { return (ab1 && ab1.packets) ? ab1 : (ab1 ? v17encAudio(ab1, AOPT) : null); })` at 10876 hand a null audio track onward.
- The whole audio chain ends in `.catch(function () { return vpSilence(durMs); })` at 10872, which substitutes a silent track of the full duration for any failure.
Downstream `mp4Audio` is simply false (10880), so the file is produced as webm with no sound. The user gets a finished video with the right ayahs and no recitation, and nothing on screen says the sound failed. This is the class the user will not accept: the output changed and the app kept quiet about it.
Fix direction: count failed segments, and if any segment failed, stop before encoding and say which part failed, or at minimum name the silence in the result before the file is handed over. The `vpSilence` substitution should be reserved for a reciter who genuinely has no audio, which is already a known state, not for a failed download.

**F7 (to verify next) - font failure may silently change the rendered script.** `v17loadFont()` (8383-8394, four empty catches) is awaited at 10879 before encoding, but nothing in the chain reacts to a font that did not load. If it resolves regardless, the export renders ayahs in a fallback font, which is the same silent-output-change class as F6.

### Cleared, not defects (read, not assumed)
- `vpShareTap` line 10750 `vpCap().then(...)` has no `.catch`, but `vpCap` cannot reject: both codec probes carry `.catch(function () { return false; })` and feed a `Promise.all` of non-rejecting promises. If the callback itself throws, the 45 s watchdog was already armed at 10764, so a named toast still reaches the user. Latent, not live.
- `diagSave` line 2930 chain: ends in `.catch` at 2985 that writes `save ERR` to the diagnostics card and toasts. Fine.
- `vpExportClip`'s other flagged `.then(` sites all sit inside the chain that ends at 11017 with `.catch(function (e) {...})`. The scan's heuristic flagged them because it stops at the first `;`.

**F7 confirmed (medium) - a font that never loads still lets the export run, in whatever face the browser falls back to.** `v17loadFont()` (8375-8402) always resolves: every font job is attached as `document.fonts.load(f).then(tick, tick)` so a rejection ticks the same as a success, and a `setTimeout(fin, 4000)` resolves the promise unconditionally after four seconds. Both callers (8487 native video, 10876 page export) proceed on resolution and never ask whether the face actually arrived. So a failed load produces a video whose ayahs are not in Amiri Quran or the chosen script, with nothing on screen about it. Same class as F6: the output changed and the app stayed quiet.
Fix direction: after the loads settle, ask `document.fonts.check('400 132px "Amiri Quran"')` (and the chosen reciter face) and, when false, stop before the first frame with one plain sentence naming the problem, rather than exporting in a fallback face.

## F6 and F7 fixed and exercised (batched, not published)

**F6.** In `vpExportClip` the per-segment audio fetch now retries once and, if it still fails, the export stops before encoding: `audioFails` is counted in the job map (10826-10841), the `Promise.all` callback throws a `audio-missing` error before any packets are built, the silence substitution at 10872 re-throws that code instead of swallowing it, and the export's own catch returns `{err, code}` so the caller can say the right thing. `vpShareTap` shows: 'الصوت ما نزلش كامل، فمفيش فيديو اتبعت. جرّب تاني والنت شغال.'
Only segments that actually have an audio URL and no estimated timing (`!pp.seg.est && pp.seg.audio`) are counted, so the phone path where timing is estimated is untouched.

**F7.** `vpFontProbe()` asks `document.fonts.check` for the two faces the app ships and loads ('400 132px "Amiri Quran"', '700 132px "QuranCard"') after `v17loadFont()` settles, and the export stops with `font-missing` if either is unusable. `vpShareTap` shows: 'خط الآيات ما اتحمّلش، فمفيش فيديو اتبعت. اقفل التطبيق وافتحه وجرّب تاني.' Theme faces (e.g. Noto Naskh, which reports false in this browser because it is not a bundled face) are deliberately not probed, because the browser substitutes them by design and blocking on that would break a working export.

**Harness evidence (export harness, /tmp/cdp/exp39.js, derived from clip8.js, APP=/tmp/mwp):**
- audio blocked at fetch: stops in 2 s, `{err:'الصوت ما نزلش كامل', code:'audio-missing', bytes:0}`. No file.
- audio present: 3 segments, 270 frames, mp3 passthrough, webm 4,315,490 bytes, `ayah-2-1-3.webm`, no error. Identical size to the run before the F7 patch, so the guard costs nothing on the normal path.
- `document.fonts.check` forced false: stops in 2 s at stage `font`, `{err:'خط الآيات ما اتحمّلش', code:'font-missing', bytes:0}`. No file.
- Caveat: the font failure was forced by overriding `document.fonts.check`, not by removing a real font file; the real check reads true for both bundled faces in this browser.

**Harness defect found while testing this.** This export harness builds its segment audio URLs as `http://127.0.0.1:<port>/tone.wav` and its server never had a `tone.wav`. Every earlier run of this harness therefore exported a silent track and still reported a finished file, so any earlier "export produced a file" result from it was a silent export. A real 2 s tone was added at the harness page root to get the success branch.

### Update check and install path: read, no defect found
Read: `updInfo` 11794, `App.updatePayload` 11926, `App.updateProgress` 11945, `App.updateDone` 11952, `App.checkUpdatesNow` 11978, `App.updateCheckFailed` 11995, `App.updateInstallBlocked` 12004. Native side: `Updates.smali` (fetch helper loops six attempts with connect and read timeouts and catches `Exception`), `Updates$3.smali` (download thread calls `updateDone(-2)` on a hash mismatch and `updateDone(...)` on completion).
- The manifest is refused unless `sha256` is 64 hex characters, and an offer is kept until the installed code catches up.
- A mismatch has its own sentence (the file will not install), a plain failure has its own, and the install-permission case says so and opens the settings screen instead of firing an intent that would bounce.
- The manual check has a 9 s watchdog that distinguishes "you are on the latest version" from "no answer came back", which was the old lie.
- A stalled download cannot hang the sheet silently: the native fetch has read and connect timeouts and a six-attempt loop, so it always ends in a `updateDone` call the page turns into a message with a retry button.
- `updInfo`'s empty catch returns `{code:0}` when `versionInfo()` is corrupt, which makes the app *more* likely to offer an update, not less. Not a silent-harmful path.

## Published 20.41 (versionCode 82)

Batch of three: encyclopedia download progress (20.39), export stop on missing audio (F6), export stop on missing ayah font (F7), plus 20.38's save/open button. sha256 ab8a207edd822560f14399e3126c826847860205c7800842a39aaa5ae04bd228, feed fetched and APK re-downloaded and hashed after upload. Manifest decoded from the built APK to confirm versionCode 82 and versionName 20.41 before publishing.
Release tooling: `/tmp/rel.py` now computes the sha256 from the APK file (VER, CODE, APK, NOTES env vars). The hardcoded-sha template produced a wrong feed twice today; the feed was corrected both times before any report.

### Prayer times and notifications: page side read, no defect found yet
Read: `adhanKey` 3165, `renderAdhanScreen` 3169, `adhanStop` 3194, `adhanPost` 3200, `testAdhan` 3206, `PERM_ROWS` and `permState` 3211-3225, `renderSetup` 3226.
- Every native call in this area has a visible fallback: `adhanStop` closes the native screen or removes the overlay, `adhanPost` opens the native post-prayer screen or falls back to the overlay, `testAdhan` toasts when the native test ran and renders the screen when it did not. No silent dead control.
- Permission state comes from `permStatus()`; a parse failure returns `{}`, which shows every row as not granted. That errs toward asking him again rather than hiding a missing permission, so it is visible, not silent.
- Exact-alarm capability is checked in `Bridge.smali` (`canScheduleExactAlarms` at 7126) and surfaced as the "التنبيهات الدقيقة" row with its own explanation and allow button.
- What this read cannot settle: whether an alarm that fails to be set is reported anywhere, because the scheduling is native. That needs the native side read (`Scheduler.smali`, `NotifyReceiver.smali`, `V11.smali`), which is the next step here rather than a page-side fix.

### Regression check on the shipped 20.41 assets
Auto-measure harness against /tmp/mwp after the 20.39/20.40 patches: ch-01 403 ms, 7,563,227 chars, 2,245 entries (expected 2,245); codec vp09.00.41.08, 720x1280@30, 90 frames pushed, flush resolved in 1,418 ms. No regression from the export guards or the progress line.

## 20.42 (versionCode 83) - export rewritten to MediaRecorder, download diagnostics

**Export.** One path, one button. `vpRecTap` records with the device's own `MediaRecorder` over `canvas.captureStream(30)` at 720x1280 (720x720 for 1:1), with the audio taken from an `Audio` element through `createMediaElementSource` into a `MediaStreamDestination` - no `fetch()` anywhere in the export. Segments play in order through that one element; the draw loop follows the wall clock and paints `vpBase`/`vpFrame` per frame. Segment duration uses the same rule the old path used (`VS.dur * 1000`, else the last word's end time, else 6000 ms), and a zero or unknown total stops before recording with a sentence instead of hanging.
- `FLAG_KEEP_SCREEN_ON` for the duration through a new bridge method `keepOn(boolean)`.
- Leaving the app while recording stops it with a message; the screen says before it starts that recording takes as long as the ayah and to keep the app open.
- On stop: blob → base64 → `saveVideo` (MediaStore, Sakinah folder) as the primary action, with "افتح الفيديو" and "شارك" beside it. Every failure names its step: no recorder, no audio connection, recorder refused, empty recording, save failed.
- The WebCodecs path (`vpExportClip`, `vpShareTap`) is still in the file, unreachable from any button, kept because a webm-only share may turn out to be a problem and the mp4 path is the fallback we would return to.

**Download diagnostics.** `Bridge.mwRead` now returns `ERR|badname`, `ERR|missing` or `ERR|read` instead of an empty string that meant all three. The page turns each into a sentence naming the file. `Bridge$6` checks the gzip magic bytes (`1f 8b`) of the `.part` file before renaming it into place, so a body that is not a gzip chapter can no longer be named as one and pass `dlHas`.

**Harness evidence** (`/tmp/cdp/rec42.js`, real MediaRecorder, real canvas, tone.wav audio, bridge stubbed): the button reads "احفظ الفيديو", the notice line is present, recording progressed 33% → 66% → 100% over the 3 s clip, `saveVideo` received `sakinah-<ts>.webm` with mime `video/webm` and a 1,289,568-char base64 payload, the screen then showed `Download/Sakinah/sakinah-<ts>.webm` with the open and share buttons, `keepOn` went true at the start and false at the end, and there were no JS errors.

**Unproven on device:** the three native changes (mwRead codes, gzip check, keepOn) cannot run here; the save call was stubbed; and the real recitation audio path (a network URL through the element) was replaced in the harness by a local tone.

## F8 (medium-high) - a denied exact-alarm permission silently delays the adhan

Read: every `setExactAndAllowWhileIdle` site in the native code (`Scheduler.smali` 359, 440, 554, 2204, 2411, 2525; `V11.smali` 362, 1030; `NotifyReceiver.smali` 127) and the capability check in `Bridge.smali` 7126-7170.

- Eight of the nine sites are wrapped twice: `setExactAndAllowWhileIdle` first, and on any exception they fall back to `AlarmManager.set(...)`, which is inexact. Doze can defer an inexact alarm by fifteen minutes or much longer, so the adhan arrives late and nothing on screen says the time changed.
- The ninth, `NotifyReceiver.smali:127`, has no fallback at all: if the exact call throws, the alarm is simply never set and the failure is swallowed.
- The permission state itself is exposed (`permStatus().exact`) and shown as a row in the setup screen, but only there. Nothing at the moment of scheduling, and nothing on the home screen, says the adhan may now be late.

Fix shipped in the page (no native risk): the home screen now shows a line and a button when `permStatus().exact === false` - "التنبيهات الدقيقة مش مفعّلة، فالأذان ممكن يتأخر عن وقته لأن النظام بيأجّله" - and the button calls the existing `askPerm('exact')`, which opens the exact-alarm permission.
Harness (`/tmp/cdp/exact43.js`): with `exact:false` the line and the button are present on the home screen; with `exact:true` both are gone; no JS errors.
Still open on the native side (not fixed): the missing fallback in `NotifyReceiver.smali:127`, and recording in `dlStatus`/diagnostics that a fallback to an inexact alarm actually happened, so the app can say which prayer was scheduled inexactly instead of only that the permission is off.

## F9 (medium) - the space check measured the wrong thing (fixed, batched)

The encyclopedia's pre-download check asked `navigator.storage.estimate()` whether there was room for 41 MB. In a WebView that reports the page's origin quota, not the device's free space: the harness shows a quota of 10 GB regardless of the disk. So the check could pass on a nearly full phone and the download would fail later with a generic message. The audio downloads had no device-space check at all, only the app's own 260 MB cap.

Fix: new bridge method `freeSpace()` (StatFs on the app's own files directory, `getAvailableBytes`, returns "" on any exception), a page helper `devFree()` that returns -1 when it cannot tell, and `mwbStart` uses it before falling back to the old estimate path. The diagnostics card now prints `device free MB` on every run, so his next screenshot carries the real number.
Harness (`/tmp/cdp/space43.js`, native stubbed): with 5 MB free the card says "محتاج ٤٩.٨ ميجا مساحة فاضية، والمتاح ٥ ميجا" and starts nothing; with 500 MB free the download starts (ch-01, ch-02, ch-03 in the log). No JS errors.
Unproven on device: the StatFs call itself, which cannot run here; if it throws, the page falls back to exactly the behaviour he has now.

## F10 — الورد كان مربوطًا بتاريخ ثابت (v20.44)
`wirdBase()` كان يحسب الموضع من `WIRD_EPOCH` (4 ديسمبر 2026) × صفحات اليوم، فكل من ركّب التطبيق يبدأ من حيث يكون التقويم، لا من أول المصحف.
الإصلاح: موضع محفوظ `wirdCursor` + يوم آخر تقييم `wirdEvalDay` + علم الاكتمال `wirdEvalDone` وعدد صفحات اليوم المكتمل `wirdEvalN`. الموضع يتقدم فقط إذا اكتمل اليوم السابق، بمقدار صفحاته، ويلتف عند 603. المستخدم القديم بدون موضع يُزرع له موضع من القيمة القديمة، والتركيب الجديد يبدأ من صفحة 2.
دليل المتصفح (`/tmp/cdp/wird44d.js`, render path: Chrome headless 430x980, app.js من المستودع): تركيب جديد → 0 وصفحات ٢–١٦؛ مستخدم قديم بلا موضع → 45 وصفحات ٤٧–٦١؛ يوم مكتمل → 0→15 وصفحات ١٧–٣١ وسطر «اتقدّم»؛ يوم غير مكتمل → يبقى 15 ونفس الصفحات وسطر «واقف»؛ 600+15 → 12؛ تخطي 9 أيام → تقدّم واحد فقط.
غير مُثبت على الجهاز: زرع الموضع لمستخدم عنده ورد قديم على هاتفه، وتقدم الموضع بين يومين حقيقيين.

## F11 — مشاركة الآية: لو الفيديو فشل بتتحوّل لصورة في السكوت (منخفض-متوسط)
`app.js:6737-6739` في `syShareStill()`: بيطبع «نجهّز الفيديو…» وينادي `makeAyahVideo`؛ لو النداء رمى استثناء الـcatch المفرّغ بيبلعه والكود بينزل على `shareImage` وينشر صورة ثابتة، من غير أي كلمة تقول إن الفيديو ما اتعملش.
الإصلاح المقترح: كل مسار يعلن فشله باسمه (`تعذّر تجهيز الفيديو`)، وما ينزلش على صورة بديلة إلا برسالة صريحة.
دليل: قراءة كود فقط، ما اتشغّلش هارنس لسه.

## F12 — زر «افتح المثبّت» بيسكت لو المثبّت رمى (متوسط)
`app.js:12225-12226` في `updResume()`: `n.installUpdate()` جوّه `try{}catch(e){}` مفرّغ مرتين (في onclick وفي النداء المباشر). لو المثبّت رفض (ملف ناقص، صلاحية التثبيت، FileProvider)، الزر بيفضل مكتوب «افتح المثبّت» وما بيحصلش حاجة ولا رسالة.
الإصلاح المقترح: رسالة باسم الخطوة (`تعذّر فتح المثبّت`)، وزرار «نزّل التحديث تاني».
`installUpdate()` موجود في `Bridge.smali:6290` و`canInstallApk()` في `5538`، فالحالة مش نظرية لو الملف على الجهاز ناقص.

## F13 — الضغط على مدخل في الموسوعة ممكن ما يعملش حاجة (منخفض)
`app.js:9000-9001` في `V16API.mwOpen`: `Android.openUrl` ثم `window.open`، والاتنين في catch مفرّغ. لو الاتنين فشلوا، الضغط على أي مدخل ماله أي أثر ولا رسالة.
الإصلاح المقترح: رسالة «تعذّر فتح الرابط» مع نسخ الرابط، بدل السكوت.

### F11 — محاولة هارنس (مسجّلة عشان اللي بعدي)
المدخل: زر «مشاركة فيديو» في شيت الآية → `App.syncShare()` (`app.js:6701`) → لو مسار التسجيل مش متاح بينزل على `syShareStill` (`app.js:6755`).
اللي اتجرب: فتح المصحف صفحة ٢، ضغط كلمة في الآية، `window.MediaRecorder=undefined` عشان نرغم مسار الصورة، و`Android.makeAyahVideo` بيرمي.
اللي حصل: النداء المباشر `App.syncShare()` بيرجّع «جهّز التلاوة الأول» (SY مش متظبّط)، والضغط على زر «مشاركة فيديو» في الشيت ما ناداش `shareImage` ولا طلّع رسالة في الوقت اللي الهارنس استناه.
المطلوب للوصول: تشغيل «استمع للآية» الأول عشان `SY.from/to/url` يتظبّطوا، أو إعادة هيكلة الحفظ في دالة مستقلة قابلة للنداء. الهارنس: `/tmp/cdp/syfix50.js` (لسه مش موصّل).

## F14 — «ERR|bridge|exception» عند حفظ الفيديو: سبب الجذر والإصلاح (v20.47)
الرسالة اللي وصلت منه: `ERR|bridge|exception`. مصدرها الوحيد `Bridge.saveVideo` (`smali/.../Bridge.smali`) في catch الـThrowable حوالين نداء `Saver.save`.
`Saver.save` نفسه بيلفّ جسمه كله في `try/catch Throwable` وبيرجّع `ERR|<step>|<throwable>`. يعني لو الاستثناء حصل جواه كانت الرسالة هتكون `ERR|insert|java.lang.IllegalArgumentException: …` مش الكلمة المجرّدة. الكلمة المجرّدة معناها إن الاستثناء اترمي **عند نداء الكلاس نفسه**: `Saver` بيستخدم `android.provider.MediaStore$Downloads` و`relative_path` و`is_pending`، ودي حاجات **API 29 (أندرويد ١٠)**. على أقدم من كده الكلاس مش موجود → `NoClassDefFoundError` عند حلّ النداء → ميتلقطش جوه `Saver` → `ERR|bridge|exception`. ونفس الكلمة في `openVideo`.
الإصلاح:
1. `Bridge.saveVideo`: فحص `Build.VERSION.SDK_INT` قبل نداء `Saver.save`؛ لو أقل من 29 بيرجّع `ERR|api|<n>` من غير ما يلمس الكلاس الغايب.
2. `Bridge.saveVideo` و`Bridge.openVideo`: الـcatch بقى يرجّع `ERR|bridge|<Throwable.toString()>` (الكلاس والرسالة) بدل الكلمة المجرّدة.
3. الواجهة: رسالة عربية في سطر شاشة التصدير (`#vpNote`)، والنص التقني في كارت التشخيص بس (`export save`)، وزرار «شارك الفيديو» في `#vpDone` بدل ما نص `ERR|…` ينزل فوق أزرار المشغّل.
التسجيل نفسه سليم: الهارنس بيحفظ 758–830 كيلو بايت في كل تشغيل.
هارنس (Chrome headless، `/tmp/cdp/rec50.js` و`rec51.js`، بستب بيرجّع النتيجة اللي عايزها):
- `ERR|bridge|NoClassDefFoundError…` → تoust «تعذّر حفظ الفيديو (webm)»، السطر العربي في `#vpNote`، وزرار «شارك الفيديو» بس في `#vpDone`، والنص التقني محفوظ لسطر التشخيص. والزرار بيشارك فعلًا (758,904 حرف للجسر).
- `ERR|api|28` → «الحفظ في مجلد التنزيلات محتاج أندرويد ١٠ أو أحدث على الجهاز ده…».
- نتيجة `OK` → بيحفظ زي الأول (830,116 بايت).
متحقق من الـAPK المبني (20.47): اسم الواجهة «Android» في `MainActivity`، و`saveVideo` عليه `@JavascriptInterface`، والفحص `SDK_INT`/`0x1d` موجود جوه `saveVideo`، وصفر نسخ من الكلمة المجرّدة.
غير مُثبت: إن جهازه فعلًا أقل من أندرويد ١٠ — ده استنتاج من شكل الاستثناء، والرسالة الجديدة (`ERR|api|<n>` أو `ERR|bridge|<الكلاس>`) هتقوله على طول.

## F15 — مسار حفظ ثانٍ بنافذة اختيار المكان (SAF) لكل الأجهزة (v20.48)
`Bridge.saveVideo` بقى: لو `SDK_INT >= 29` يجرّب `Saver.save` (MediaStore Downloads)، ولو النتيجة مش `OK` أو رمى استثناء → `Saver.safStart`. ولو أقل من 29 → `safStart` على طول.
`Saver.safStart` بيفتح `ACTION_CREATE_DOCUMENT` بنوع الفيديو واسم افتراضي، وبيحفظ الاسم والبايتات والنوع في حقول ثابتة، ويرجّع `PENDING`. `Saver.safFinish` بياخد نتيجة النافذة، بيفكّ الـbase64، بيكتب في الـURI اللي المستخدم اختاره، وينضّف الحالة، ويرجّع `OK|<uri>|<name>` أو `ERR|saf|<سبب>`.
`MainActivity.onActivityResult` بقى بيلتقط requestCode 1، بينادي `safFinish`، وبيرجّع النتيجة للصفحة بـ`javascript:App.vpSavedResult('...')`.
الواجهة: `PENDING` → «اختار مكان حفظ الفيديو من النافذة اللي فتحت.»؛ والنتيجة بقت بتتعالج في دالة واحدة `vpSaveDone` للاتنين (MediaStore وSAF): نجاح → اسم الملف + «افتح الفيديو» + «شارك»؛ فشل أو إلغاء → سطر عربي + «شارك الفيديو».
هارنس الصفحة (`/tmp/cdp/rec52.js`، بست بيرجّع `PENDING`):
- `PENDING` → سطر «اختار مكان حفظ الفيديو…»، ومفيش نتيجة في مكان النتيجة.
- بعدها `App.vpSavedResult('OK|content://test/9|sakinah-x.webm')` → «الفيديو اتحفظ…» + «افتح الفيديو» + «شارك».
- بعدها `App.vpSavedResult('ERR|saf|cancelled')` → «ما اتحفظش الفيديو. جرّب تاني واختار مكان الحفظ…» + «شارك الفيديو»، والنص التقني محفوظ للتشخيص.
متحقق من الـAPK المبني: `CREATE_DOCUMENT` و`safStart`/`safFinish` جوه `Saver`، وفحص `SDK_INT` + `safStart` جوه `Bridge.saveVideo`، و`onActivityResult` فيه `safFinish` و`vpSavedResult`.
**غير قابل للاختبار هنا**: نافذة اختيار المكان نفسها (`ACTION_CREATE_DOCUMENT`) — محتاجة جهاز/محاكي أندرويد. الهارنس أثبت نص الصفحة وتحليل النتيجة بس.

## F16 — زر التشغيل بيسكت لو الصوت ما اشتغلش (متوسط) — v20.49
`app.js` `audToggle()` (كان سطر واحد): `if (e.paused) e.play(); else e.pause();` — `play()` بيرجّع Promise، ولو اترفض (شبكة مقطوعة أو ملف ناقص) مفيش رسالة ومفيش أي أثر: الزر بيبان شغال وما بيحصلش حاجة. نفس المسار في `audStart()` كان بيعمل `.catch` ويقول «تعذّر تشغيل الصوت»، فالفرق بين الزرارين كان سهو.
الإصلاح: نفس المعالجة في `audToggle`.
هارنس (`/tmp/cdp/aud49.js`، بيفشّل `play()` مرة واحدة زي رابط ميت): قبل الإصلاح → التوست فاضي (سكوت)؛ بعد الإصلاح → «تعذّر تشغيل الصوت. تأكد من الإنترنت»؛ والتشغيل السليم ما بيطلّعش رسالة كدب.

## F12 — زر «افتح المثبّت» بيسكت لو المثبّت رمى (متوسط) — مُصلَح ومُختبر، مش منشور
`app.js` `App.updateDone(1)`: `try { n.installUpdate(); } catch (e) {}` مفرّغ مرتين. لو المثبّت رفض (ملف ناقص، صلاحية، FileProvider)، الزر بيفضل «افتح المثبّت» وما بيحصلش حاجة.
الإصلاح: دالة واحدة `openInst` بتقول «تعذّر فتح المثبّت — نزّل التحديث تاني» بدل السكوت، وهي نفسها اللي على الزر.
هارنس (`/tmp/cdp/upd50.js`: `App.updatePayload` بترقية وهمية، `canInstallApk=true`، `installUpdate` بيرمي): قبل الإصلاح → التوست فاضي؛ بعد الإصلاح → «تعذّر فتح المثبّت — نزّل التحديث تاني». الزر والتسمية زي ما هما.
