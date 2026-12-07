# The ayah video "freezes" between ayat: measured cause

Clip examined: the multi-ayah sample the user watched (26.12 s, 1567 frames, 60 fps, H.264 + AAC).

## What the file itself is fine on
- Container timing is uniform: every frame is 16.67 ms, no gap, no duplicated PTS.
- So the freeze is not a muxing or timestamp problem.

## What the pixels show
Measured with `notes/tools/framediff.py` (changed-pixel fraction between consecutive frames):

- All motion in the clip happens in **single frames**. The frames on either side of every
  change are bit-identical (change = 0.00000).
- 12 pops in 26 s: 5.417, 7.183, 8.133, 12.65, 14.05, 16.283, 17.5, 18.55, 20.033, 21.15,
  22.633, 24.2.
- The two biggest are exactly the ayah boundaries: 5.417 (3.6% of the frame changes at once)
  and 14.05 (6.8%).

## Cause
There is no transition animation between ayat. At the boundary the outgoing ayah jumps to a
small line at the top and the incoming ayah appears in its final state, in one frame. Between
boundaries the word highlight also switches instantly instead of fading.

Ayah 1 (الم) is a single word and holds the screen alone for 4.8 s with nothing moving, so the
first transition reads as a hang rather than a cut.

## Fix, in the native renderer (`AyahVideo.drawFrame`, android/smali)
1. Word highlight: fade in over ~240 ms and scale 1.06 -> 1.0, matching the in-app preview
   (`vpFrame` in app.js), instead of switching state in one frame.
2. Ayah boundary: animate over ~350 ms - outgoing ayah scales down and moves to the top line,
   incoming ayah rises and fades in. The layouts and word rects are already prebuilt, so this
   is interpolation only, no new allocation per frame.
3. Clamp a short ayah's hold to its own audio duration so a one-word ayah cannot sit still
   for five seconds.

## Verification owed
Export the same three-ayah clip after the fix and run `framediff.py` on it: the pops should
become many small per-frame changes and the long frozen runs should disappear. Do not claim a
fix from reading the diff.

## Second defect found in the same path (product, not pixels)
The exporter already fakes word timing for reciters that have none: when `quran-align`
returns no timings the words carry -1 and the clip spreads the ayah's duration across them
so the gold highlight still walks (see `vpExportClip` in app.js, around the `timesArr` /
`vpTimes` block). A reciter with no real timing therefore looks exactly like one with it.

Required change: if the reciter has no word timings, colour the whole ayah as one unit over
its own audio duration and show one short line saying word timing is not available for that
reciter. Two tiers must be visible to the user, never inferred.
