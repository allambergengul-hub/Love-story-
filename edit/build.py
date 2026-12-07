#!/usr/bin/env python3
"""Assemble the "Танец Ирбика" music video from per-scene clips.

Put each generated clip in edit/clips/scene_XX.mp4 (XX = scene id below).
Missing scenes are rendered as labelled placeholders so the timeline
always matches the song. Run:  python3 edit/build.py
"""
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
CLIPS = os.path.join(ROOT, "clips")
TMP = os.path.join(ROOT, "_segments_" + (sys.argv[1].lower() if len(sys.argv) > 1 else "1080"))
OUT = os.path.join(ROOT, "out")
SONG = os.path.join(ROOT, "..", "music", "Танец_Ирбика_+3.mp3")
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

# Resolution: python3 edit/build.py 1080   (default)  or   python3 edit/build.py 4k
RES = (sys.argv[1].lower() if len(sys.argv) > 1 else "1080")
W, H = (3840, 2160) if RES == "4k" else (1920, 1080)
FPS = 30
TAG = "4K" if RES == "4k" else "1080p"

# id, start, end (seconds in the song)
SCENES = [
    ("01", 0.0, 3.0), ("02", 3.0, 8.5), ("03", 8.5, 17.0), ("04", 17.0, 26.0),
    ("05", 26.0, 29.7), ("06", 29.7, 37.0), ("07", 37.0, 40.3), ("08", 40.3, 43.8),
    ("09", 43.8, 48.7), ("10", 48.7, 56.5), ("11", 56.5, 63.5), ("12", 63.5, 69.0),
    ("13", 69.0, 72.5), ("14", 72.5, 75.7), ("15", 75.7, 79.4), ("16", 79.4, 88.3),
    ("17", 88.3, 95.3), ("18", 95.3, 102.3), ("19", 102.3, 107.7), ("20", 107.7, 111.2),
    ("21", 111.2, 118.1), ("22", 118.1, 125.0), ("23", 125.0, 137.4),
    ("24A", 137.4, 146.0), ("24B", 146.0, 156.0),
]

# Per-scene options:
#   mode "fit"  -> speed the whole clip up/down to exactly fill the slot
#   mode "trim" -> play from `offset` at `speed` (default 1.0), cut at slot end
#                  (if the clip is too short it is slowed down to fit)
OPTIONS = {
    "01": {"mode": "fit"},
    "02": {"mode": "trim", "offset": 0.2},
    # shout starts at 6.0s in the clip, song shout at 7.3s -> slow down 0.82x
    "03": {"mode": "trim", "offset": 0.0, "speed": 0.82},
    # singing starts ~1.2s early in the clip -> slow down so it lands on "Ра-та-та"
    "04": {"mode": "trim", "offset": 0.0, "speed": 0.85},
    # face visible from 2.0s -> align with "где поёт река"
    "05": {"mode": "trim", "offset": 0.35},
    # stretching/singing at 4.5s -> align with "утром просыпается"
    "06": {"mode": "trim", "offset": 0.75},
}


def duration(path):
    out = subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "csv=p=0", path]).decode().strip()
    return float(out)


def run(cmd):
    subprocess.run(cmd, check=True)


def frames(start, end):
    return round(end * FPS) - round(start * FPS)


def render_scene(sid, start, end, idx):
    n = frames(start, end)
    target = n / FPS
    out = os.path.join(TMP, f"{idx:02d}_{sid}.mp4")
    clip = os.path.join(CLIPS, f"scene_{sid}.mp4")
    scale = (f"scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,"
             f"crop={W}:{H},setsar=1,unsharp=5:5:0.6:5:5:0.0")
    if os.path.exists(clip):
        opt = OPTIONS.get(sid, {"mode": "trim", "offset": 0.0})
        src = duration(clip)
        offset = opt.get("offset", 0.0)
        avail = src - offset
        user_speed = opt.get("speed", 1.0)
        if opt["mode"] == "fit" or avail / user_speed < target:
            speed = avail / target
            vf = f"trim=start={offset},setpts=(PTS-STARTPTS)/{speed:.5f},fps={FPS},{scale}"
        else:
            vf = (f"trim=start={offset},setpts=(PTS-STARTPTS)/{user_speed:.5f},"
                  f"fps={FPS},{scale}")
        run(["ffmpeg", "-v", "error", "-y", "-i", clip, "-vf", vf, "-an",
             "-frames:v", str(n), "-c:v", "libx264", "-preset", "medium",
             "-crf", "16", "-pix_fmt", "yuv420p", out])
        return True
    label = f"Сахна {sid} — әлі дайын емес"
    vf = (f"drawtext=fontfile={FONT}:text='{label}':fontcolor=white:fontsize=64:"
          f"x=(w-text_w)/2:y=(h-text_h)/2")
    run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i",
         f"color=c=0x2b2d42:s={W}x{H}:r={FPS}", "-vf", vf, "-frames:v", str(n),
         "-c:v", "libx264", "-preset", "veryfast", "-pix_fmt", "yuv420p", out])
    return False


def main():
    os.makedirs(TMP, exist_ok=True)
    os.makedirs(OUT, exist_ok=True)
    done = []
    segs = []
    for i, (sid, s, e) in enumerate(SCENES):
        ok = render_scene(sid, s, e, i)
        done.append((sid, ok))
        segs.append(os.path.join(TMP, f"{i:02d}_{sid}.mp4"))
    lst = os.path.join(TMP, "list.txt")
    with open(lst, "w") as f:
        for p in segs:
            f.write(f"file '{p}'\n")
    full = os.path.join(OUT, f"Танец_Ирбика_монтаж_{TAG}.mp4")
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst,
         "-i", SONG, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-tag:v", "avc1", "-movflags", "+faststart", "-c:a", "aac",
         "-b:a", "256k", "-shortest", full])
    ready = [sid for sid, ok in done if ok]
    print("Дайын сахналар:", ", ".join(ready) or "жоқ")
    print("Шығыс:", full)


if __name__ == "__main__":
    sys.exit(main())
