# v11 Sakinah 45 s — rebuild kit

Everything needed to rebuild the film from scratch. No mp4 or wav is included; both are regenerated.

## Requirements
- Python 3.10 with numpy and Pillow 12+ built with RAQM (Arabic shaping), plus ffmpeg with libx264 and aac.
- Fonts are in ./fonts (Noto Naskh Arabic Regular/Bold instanced from the OFL variable font, Cairo, Amiri, Reem Kufi).

## Layout
- film.py      the whole 45 s film. Scene functions, SHOTS timeline, gold-bar wipes, camera push.
- sample.py    shared drawing primitives: background, text layers, reveal masks, spine layers, headline layers.
- audio.py     generates the sound bed (pulse, cut ticks, risers, bells, chord) at 48 kHz.
- extra.py     optional: the hadith / end-card stills and crops used for review.
- STATE_v11.md timeline, decisions, gotchas.

## Rebuild, in order
    # 1. sound bed
    python3 audio.py                                   # -> audio_raw.wav (45.0 s)
    ffmpeg -y -i audio_raw.wav -af "volume=5.75dB,alimiter=limit=0.645:level=false:attack=4:release=80" -ar 48000 audio_m.wav

    # 2. picture, 2700 frames, in 5 chunks (about 60-90 s each)
    python3 film.py seg 0    540 seg_000.mp4
    python3 film.py seg 540  540 seg_001.mp4
    python3 film.py seg 1080 540 seg_002.mp4
    python3 film.py seg 1620 540 seg_003.mp4
    python3 film.py seg 2160 540 seg_004.mp4

    # 3. assemble + mux
    printf "file 'seg_000.mp4'\nfile 'seg_001.mp4'\nfile 'seg_002.mp4'\nfile 'seg_003.mp4'\nfile 'seg_004.mp4'\n" > list.txt
    ffmpeg -y -f concat -safe 0 -i list.txt -i audio_m.wav -c:v copy -c:a aac -b:a 192k -shortest final_v11.mp4

    # 4. WhatsApp copy
    ffmpeg -y -i final_v11.mp4 -vf scale=720:1280:flags=lanczos -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p -r 60 -c:a aac -b:a 96k -movflags +faststart wa_v11.mp4

## Targets
1080x1920, 60 fps, 2700 frames, 45.000 s, h264. Master is about 7.8 MB; the 720p copy about 2.4 MB.
Loudness: -14 LUFS integrated, true peak at or under -1 dBTP, measured with:
    ffmpeg -hide_banner -i final_v11.mp4 -af loudnorm=print_format=json -f null -
Last measured on the delivered master: -14.4 LUFS, -1.2 dBTP.

## Gotchas that cost time
- Never draw a translucent fill straight onto the RGBA frame: PIL replaces the pixel instead of blending. Use blit_rect() or scrim(), which composite a layer.
- seal_ring() and naskh() blow up at very small sizes; the animation clamps them.
- loudnorm in linear mode overshoots true peak after AAC; the recipe above uses a static gain plus alimiter with level=false. alimiter without level=false auto-levels and makes it louder.
- To change one beat, re-render only its frame range: frames = seconds x 60. e.g. the search beat is 31.5-35.5 s = frames 1890-2130.
