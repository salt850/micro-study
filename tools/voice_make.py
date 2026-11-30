# Records every reel line with Microsoft's Greek neural voice (Nestoras) → audio/<hash>.mp3
# then writes c/voice_files.js listing what exists. Re-run any time: only missing lines are recorded.
import asyncio, json, os, sys
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE, RATE = "el-GR-NestorasNeural", "-5%"
jobs = json.load(open(os.path.join(ROOT, "tools", "voice_jobs.json"), encoding="utf-8"))
out = os.path.join(ROOT, "audio"); os.makedirs(out, exist_ok=True)

async def one(job, sem, stats):
    fn = os.path.join(out, job["h"] + ".mp3")
    if os.path.exists(fn) and os.path.getsize(fn) > 1000:
        return
    async with sem:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(job["t"], VOICE, rate=RATE).save(fn)
                if os.path.getsize(fn) > 1000:
                    stats["ok"] += 1
                    return
            except Exception:
                await asyncio.sleep(2 + attempt * 3)
        stats["fail"] += 1
        if os.path.exists(fn): os.remove(fn)

async def main():
    sem = asyncio.Semaphore(6); stats = {"ok": 0, "fail": 0}
    await asyncio.gather(*(one(j, sem, stats) for j in jobs))
    have = sorted(f[:-4] for f in os.listdir(out) if f.endswith(".mp3") and os.path.getsize(os.path.join(out, f)) > 1000)
    with open(os.path.join(ROOT, "c", "voice_files.js"), "w", encoding="utf-8") as f:
        f.write("window.VFILES=new Set(" + json.dumps(have) + ");\n")
    print("recorded", stats["ok"], "failed", stats["fail"], "total files", len(have))

asyncio.run(main())
