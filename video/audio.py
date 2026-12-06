import numpy as np, wave
SR = 48000
DUR = 45.0
N = int(SR * DUR)
mix = np.zeros((N, 2), np.float64)
rng = np.random.default_rng(7)

def add(sig, t, amp=1.0, pan=0.0):
    i = int(round(t * SR))
    if i < 0: sig = sig[-i:]; i = 0
    n = min(len(sig), N - i)
    if n <= 0: return
    l = amp * (1 - max(0.0, pan) * 0.5)
    r = amp * (1 + min(0.0, pan) * 0.5)
    mix[i:i + n, 0] += sig[:n] * l
    mix[i:i + n, 1] += sig[:n] * r

def env_exp(dur, tau):
    t = np.arange(int(dur * SR)) / SR
    return np.exp(-t / tau)

def kick():
    d = 0.30; t = np.arange(int(d * SR)) / SR
    f = 58 * np.exp(-t * 14) + 42
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * env_exp(d, 0.10)
    return s * (1 - np.exp(-t * 400))

def tick():
    d = 0.012; t = np.arange(int(d * SR)) / SR
    n = rng.normal(0, 1, len(t))
    n = np.diff(np.concatenate([[0], n]))
    return n * np.exp(-t / 0.0025)

def riser(d=0.34):
    t = np.arange(int(d * SR)) / SR
    n = rng.normal(0, 1, len(t))
    n = np.diff(np.concatenate([[0], n]))
    e = (t / d) ** 2.2
    return n * e

def bell():
    d = 1.8; t = np.arange(int(d * SR)) / SR
    s = np.zeros(len(t))
    for f, a in ((660, 1.0), (990, 0.5), (1320, 0.28), (1980, 0.12)):
        s += a * np.sin(2 * np.pi * f * t)
    return s * np.exp(-t / 0.55) / 1.9

def chord():
    d = 5.0; t = np.arange(int(d * SR)) / SR
    s = np.zeros(len(t))
    for f, a in ((220, 1.0), (277.18, 0.7), (329.63, 0.7), (440, 0.45), (554.37, 0.3)):
        s += a * np.sin(2 * np.pi * f * t + rng.random())
    e = np.minimum(1, t / 0.6) * np.exp(-t / 2.2)
    return s * e / 3.0

def sub_pad():
    t = np.arange(N) / SR
    s = np.sin(2 * np.pi * 55 * t) * 0.6 + np.sin(2 * np.pi * 82.5 * t) * 0.25
    lfo = 0.5 + 0.5 * np.sin(2 * np.pi * 0.07 * t)
    return s * lfo

# low bed
add(sub_pad(), 0, 0.055)

# pulse every 0.5 s from 0.9 to 44.5
k = kick()
t = 0.9
while t < 44.6:
    add(k, t, 0.30)
    t += 0.5

CUTS = [1.0, 3.0, 5.0, 9.5, 14.5, 18.0, 24.5, 31.5, 35.5, 39.5]
BEATS = [1.62, 2.52, 3.85, 6.05, 7.05, 8.05, 10.3, 11.6, 13.0,
         15.6, 16.6, 17.4, 18.9, 20.0, 21.3, 22.2, 23.3,
         25.5, 26.5, 27.5, 28.5, 29.5, 30.5, 32.4, 33.3, 34.3,
         36.6, 37.6, 38.6, 40.5, 41.5, 42.3, 43.0]
tk = tick()
for c in CUTS:
    add(tk, c, 0.34)
    add(k, c, 0.34)
for b in BEATS:
    add(tk, b, 0.20)

r = riser()
for w in [3.0, 14.5, 18.0, 24.5, 39.5]:
    add(r, w - 0.34, 0.16)

add(bell(), 21.65, 0.22)
add(bell(), 22.75, 0.13)
add(chord(), 39.45, 0.30)
add(bell(), 42.4, 0.10)

# gentle top roll-off
mix[:, 0] = np.convolve(mix[:, 0], [0.5, 0.5], mode='same')
mix[:, 1] = np.convolve(mix[:, 1], [0.5, 0.5], mode='same')
peak = np.abs(mix).max()
mix = mix / max(peak, 1e-9) * 0.72
pcm = (np.clip(mix, -1, 1) * 32767).astype('<i2')
with wave.open('audio_raw.wav', 'wb') as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR)
    f.writeframes(pcm.tobytes())
print('raw', pcm.shape, round(len(pcm) / SR, 3), 's peak', round(float(peak), 3))
