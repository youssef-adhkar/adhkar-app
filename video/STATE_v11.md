# v11 — 45 s cut, round 2 DELIVERED 3:28 PM

## Delivered
- /downloads/v11/final_v11.mp4 — h264 1080x1920, 60 fps, 2700 frames, 45.000 s, 7,766,837 B
- /downloads/v11/wa_v11.mp4 — 720x1280, 60 fps, 2700 frames, 2,393,257 B
- Loudness measured on master: -14.4 LUFS, TP -1.2 dBTP
- Proof in /downloads/v11/fin/: contact_sheet.jpg (1 fps), seal_3x.png, hadith_100.png

## Timeline (SHOTS in film.py)
0-1 open | 1-3 headline | 3-5 books | 5-9.5 daily | 9.5-14.5 dhikr |
14.5-18 pray | 18-24.5 hadith | 24.5-31.5 sirah | 31.5-35.5 search |
35.5-39.5 phone | 39.5-45 end card

## Round-2 changes (Main's five notes)
1. End card 11.5 s -> 5.5 s (39.5-45), recovered 6 s to dhikr +2, prayer +1.5, hadith +1.5, search +1.
2. Seal ring redrawn as two true circles on a 4x layer (seal_ring()), constant stroke, concentric.
3. Middle beats scaled up: dhikr word 150, prayer title 76 / arc 205 / rows 56 / times 60, hadith 118 px.
4. Search rows: filled panel + 2px outline + gold dot.
5. No narration, ever, per Main.

## Render recipe
`python3 film.py seg <start> <n> out.mp4` (~0.12 s/frame, 540 frames per call).
Segments: seg_000 0-540, seg_001 540-1080, seg_002 1080-1620, seg_003 1620-2160, seg_004 2160-2700.
concat list.txt + audio_m.wav -> final_v11.mp4; 720p copy: scale=720:1280 crf 23 veryfast aac 96k.
Audio: audio.py -> audio_raw.wav, then volume=5.75dB + alimiter=limit=0.645:level=false -> audio_m.wav.
Gotchas: never draw translucent fills straight onto the RGBA frame (use blit_rect/scrim); seal_ring and naskh() crash at tiny scales (clamped).

## Open
- Last 2 s of the end card is a still hold with only the slow push. Main flagged it; a light sweep is a one-scene re-render if he asks.
- v10 master still at /downloads/v10/final.mp4 — do not delete.
