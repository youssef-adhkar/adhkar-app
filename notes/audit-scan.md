# Mechanical scan of app.js (generated, not a verdict)

Script: `notes/scan.py` (brace-depth walk over app.js, no AST). Run against app.js at 12,438 lines, version 20.39 working tree.

## What this is

Two classes of silent failure, with the function each site sits in:

- **Empty catch**: `catch (e) {}` with nothing inside. 333 sites, 160 distinct functions.
- **`.then(` with no `.catch(` in the same statement**: 67 sites, 35 distinct functions. This one is a heuristic: a statement is taken from the `.then(` line to the first line ending in `;`, capped at 40 lines. A long chain that does carry a `.catch(` past the cap will show up here falsely. Each entry needs the chain read before it is called a defect.

## Empty catches on user-visible paths (57 sites)

Filter: function name matches dl|export|share|save|video|pray|notify|store|load|update|mwb|kh|wird|aud|native.

```
   34  had2Load
   35  had2Load
  190  load
  195  store
  196  store
  352  loadBool
  356  storeBool
 1547  shareAyahImage
 1565  shareAyah
 2561  loadLoc
 2893  diagVideo
 3024  backupShare
 3035  doRestore
 3041  doRestore
 3052  restoreFile
 3342  shareHadith
 4164  shareCard
 4534  shShareText
 4572  pgShare
 4637  audPreload
 4657  audMeasure
 4658  audMeasure
 4801  audMark
 4853  audNext
 4865  audNext
 4873  audStop
 5023  wirdFajrToggle
 5519  dlScope
 5548  audStart
 5592  dlWatch
 5596  dlWatch
 5598  dlWatch
 5628  renderAudio
 6666  syShareStill
 6668  syShareStill
 6669  syShareStill
 7196  v16shareHadith
 7310  pgShare
 8383  v17loadFont
 8384  v17loadFont
 8385  v17loadFont
 8394  v17loadFont
 8431  v17nativeVideo
 8438  v17nativeVideo
 8753  audioRemote
 8965  mwbDB
 9138  mwbRestore
 9170  mwbStart
 9195  mwbDlOne
 9196  mwbDlOne
 9318  mwbSrc
 9319  mwbSrc
 9666  wtLoad
 9667  wtLoad
 9668  wtLoad
 9968  v19Export
11009  vpExportClip
```

## Heaviest empty-catch owners

```
110  (top)
  5  pagePrefetch
  4  go
  4  v17loadFont
  4  v17compose2
  4  updSheet
  3  lzGet
  3  togglePref
  3  showViewer
  3  qSearchOpen
  3  dlWatch
  3  syShareStill
  3  brBind
  3  wtLoad
  2  had2Load
  2  lazyData
  2  store
  2  seasonNow
  2  openUrl
  2  renderSettings
```

## `.then(` chains with no visible `.catch(` on user paths

```
functions: diagVideo, diagSave, audMeasure, v17encAudio, v17loadFont, mwbPut, mwbGet, mwbDel, mwbVerify, mwbFail, mwbStart, mwbRun, mwbCommit, mwbFind, mwbDelete, mwbTap, vpPickAudio, vpShareTap, vpExportClip

 2870  diagVideo
 2886  diagVideo
 2891  diagVideo
 2930  diagSave
 2937  diagSave
 2952  diagSave
 4649  audMeasure
 8286  v17encAudio
 8389  v17loadFont
 8972  mwbPut
 8982  mwbGet
 8991  mwbDel
 9006  mwbVerify
 9010  mwbVerify
 9144  mwbFail
 9159  mwbStart
 9250  mwbRun
 9261  mwbCommit
 9271  mwbFind
 9273  mwbFind
 9274  mwbFind
 9299  mwbDelete
 9310  mwbTap
10652  vpPickAudio
10750  vpShareTap
10765  vpShareTap
10826  vpExportClip
10829  vpExportClip
10839  vpExportClip
10876  vpExportClip
10882  vpExportClip
10940  vpExportClip
10942  vpExportClip
11023  vpExportClip
```

## Next

Read each chain in the export/share path first (vpExportClip, vpShareTap, diagSave, diagVideo), then the download and prayer paths, and record a real finding per site: file, line, what can end silently, severity. Nothing in this file is a finding yet.
