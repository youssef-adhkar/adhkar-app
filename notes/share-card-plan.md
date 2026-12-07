# Share-as-hadith card: make it the same family as the video

Main's instruction: the share card background must match the video family, so the app looks
like one thing.

## What the card is today (`syCanvas` in app.js, ~line 5989)
A different design from the video: a green gradient with a pattern, a cream paper panel inset
with a gold rounded frame, the surah/ayah line in Cairo, then the ayah in Amiri Quran on the
paper. It shares colours with the old night theme but not the composition.

## What to do
Draw the card with the same pieces the video uses, so a card and a video frame read as the
same product:
- background, pattern, frame and wordmark: reuse `vpBase(...)` with the currently selected
  preset (`VS.th`) and the card's own size, instead of the hand-built gradient + paper panel.
- the ayah: same `vpWrap`/`vpBalance` fitting the video uses, so line breaking matches.
- the surah name and the ayah number ring: keep them, they are already in vpBase.
- do NOT draw the progress track or the reciter line on a still card.

## Constraints
- The card is 1080x1350 (4:5), not 9:16, so any preset must lay out at that height too.
- `vpBase` expects a plan object (`d.surah`, `d.reciter`) and a segment with `label`; build a
  minimal one for the card rather than forking the function.
- Visual verification is mandatory: render the card for at least two presets (night and day)
  and look at the images before claiming it is done.
