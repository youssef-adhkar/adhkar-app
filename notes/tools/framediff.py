"""Measure real motion in a rendered clip: per-frame changed-pixel fraction.

Usage: python3 framediff.py clip.mp4 [threshold]
Prints every frame pair whose changed-pixel fraction exceeds the threshold (a "pop"),
and every run of frames below it (a "freeze"). A smooth clip should show a small
non-zero change on almost every frame, with no single frame doing all the work.
"""
import sys, subprocess, numpy as np
W, H = 270, 480
src = sys.argv[1]; thr = float(sys.argv[2]) if len(sys.argv) > 2 else 0.010
raw = subprocess.run(['ffmpeg','-v','error','-i',src,'-vf',f'scale={W}:{H},format=gray','-f','rawvideo','-'],
                     capture_output=True).stdout
a = np.frombuffer(raw, np.uint8)
n = a.size // (W*H); a = a[:n*W*H].reshape(n, H, W).astype(np.int16)
d = (np.abs(np.diff(a, axis=0)) > 8).mean(axis=(1, 2))
print(f'frames={n} dur={n/60:.2f}s median_change={np.median(d):.5f}')
pops = [(i+1)/60 for i in np.where(d > thr)[0]]
print('pops (>%.3f of the frame in one frame): %d' % (thr, len(pops)))
print('  ' + ' '.join('%.3f' % t for t in pops))
runs = []; cur = None
for i, v in enumerate(d):
    if v <= 0.0008:
        cur = [i+1, i+1] if cur is None else [cur[0], i+1]
    else:
        if cur: runs.append(cur); cur = None
if cur: runs.append(cur)
long = [(a_, b_) for a_, b_ in runs if b_-a_+1 >= 6]
print('frozen runs >=6 frames: %d' % len(long))
for a_, b_ in long: print('  %.3f -> %.3f  (%.3fs)' % (a_/60, b_/60, (b_-a_+1)/60))
