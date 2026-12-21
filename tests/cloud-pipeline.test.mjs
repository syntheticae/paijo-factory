import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { checkPublicRepoSafety } = require("../scripts/preflight-public-repo.js");
const {
  encryptFile,
  decryptFile,
  packAndEncryptDir,
  decryptAndUnpackDir,
} = require("../scripts/artifact-crypto.js");
const { classifyArtifactDest, buildByteChunks } = require("../scripts/pull_episode.js");

const REPO_ROOT = path.resolve(import.meta.dirname, "..");

test("artifact-crypto roundtrip file & dir + tamper rejection", async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pj-test-crypto-"));
  try {
    const src = path.join(tmp, "sample.bin");
    const enc = path.join(tmp, "sample.enc");
    const dec = path.join(tmp, "sample.dec");
    const payload = Buffer.from("Paijo-PureThreeJsPixar-AES256GCM-test-payload-12345");
    fs.writeFileSync(src, payload);

    await encryptFile(src, enc, "super-secret-passphrase-123456");
    await decryptFile(enc, dec, "super-secret-passphrase-123456");
    assert.deepEqual(fs.readFileSync(dec), payload);

    await assert.rejects(
      () => decryptFile(enc, path.join(tmp, "bad.dec"), "wrong-passphrase-123456"),
      /auth failed|decrypt/i
    );

    const tampered = path.join(tmp, "tampered.enc");
    const bytes = fs.readFileSync(enc);
    bytes[bytes.length - 1] ^= 0xff;
    fs.writeFileSync(tampered, bytes);
    await assert.rejects(
      () => decryptFile(tampered, path.join(tmp, "tampered.dec"), "super-secret-passphrase-123456"),
      /auth failed|decrypt/i
    );

    const srcDir = path.join(tmp, "pack_src");
    const outDir = path.join(tmp, "pack_out");
    const dirEnc = path.join(tmp, "dir.tar.enc");
    fs.mkdirSync(srcDir, { recursive: true });
    fs.writeFileSync(path.join(srcDir, "a.txt"), "alpha");
    fs.writeFileSync(path.join(srcDir, "b.txt"), "beta");
    await packAndEncryptDir(srcDir, dirEnc, "super-secret-passphrase-123456");
    const files = await decryptAndUnpackDir(dirEnc, outDir, "super-secret-passphrase-123456");
    assert.deepEqual(files, ["a.txt", "b.txt"]);
    assert.equal(fs.readFileSync(path.join(outDir, "b.txt"), "utf8"), "beta");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("preflight-public-repo blocks forbidden files, oversized blobs, and secrets", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pj-test-preflight-"));
  try {
    execFileSync("git", ["init"], { cwd: tmp, stdio: "ignore" });
    fs.writeFileSync(path.join(tmp, "clean.js"), "console.log('ok');\n");
    execFileSync("git", ["add", "clean.js"], { cwd: tmp, stdio: "ignore" });
    assert.equal(checkPublicRepoSafety(tmp).ok, true);

    const fakeSheetId = ["1zgii9g", "FbAjKuZ3YFUzyYcdDjo9pfhhw9L9PTxLfrGM"].join("_");
    const fakeVpsHost = ["blueprint", "vps"].join("-");
    const fakeKey = ["AIza", "SyAbCdEfGhIjKlMnOpQrStUvWxYz12345"].join("");

    fs.mkdirSync(path.join(tmp, "Final"), { recursive: true });
    fs.writeFileSync(path.join(tmp, "Final", "Konten-57.mp4"), "fake");
    fs.writeFileSync(path.join(tmp, ".env"), "SECRET=123\n");
    fs.writeFileSync(path.join(tmp, "leak.js"), `const id = '${fakeSheetId}'; const k = '${fakeKey}';\n`);
    fs.writeFileSync(path.join(tmp, "vps.js"), `const host = '${fakeVpsHost}';\n`);
    fs.writeFileSync(path.join(tmp, "big.bin"), Buffer.alloc(5 * 1024 * 1024 + 10));
    execFileSync("git", ["add", "-f", "Final/Konten-57.mp4", ".env", "leak.js", "vps.js", "big.bin"], {
      cwd: tmp,
      stdio: "ignore",
    });

    const bad = checkPublicRepoSafety(tmp);
    assert.equal(bad.ok, false);
    assert.ok(bad.violations.some((v) => v.includes("Final/Konten-57.mp4")));
    assert.ok(bad.violations.some((v) => v.includes(".env")));
    assert.ok(bad.violations.some((v) => v.includes("Google API key")));
    assert.ok(bad.violations.some((v) => v.includes("Spreadsheet ID")));
    assert.ok(bad.violations.some((v) => v.includes("Private VPS alias")));
    assert.ok(bad.violations.some((v) => v.includes("5 MB")));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("pull_episode helpers classify destinations and build byte chunks", () => {
  assert.equal(classifyArtifactDest("episode-ep57-mp4", "/mp4", "/proof"), "/mp4");
  assert.equal(classifyArtifactDest("episode-ep57-proof", "/mp4", "/proof"), "/proof");
  assert.equal(classifyArtifactDest("episode-ep57-stills-s0", "/mp4", "/proof"), "/proof");
  const chunks = buildByteChunks(5, 2);
  assert.deepEqual(chunks, [
    { index: 0, start: 0, end: 1, size: 2 },
    { index: 1, start: 2, end: 3, size: 2 },
    { index: 2, start: 4, end: 4, size: 1 },
  ]);
});

test("plan_render_shards covers 0..totalFrames-1 contiguously for 6 and 8 shards on ep56", () => {
  const pyBin =
    process.platform === "win32" && fs.existsSync("C:\\Users\\afa\\AppData\\Local\\Python\\bin\\python.exe")
      ? "C:\\Users\\afa\\AppData\\Local\\Python\\bin\\python.exe"
      : process.platform === "win32"
      ? "python"
      : "python3";

  for (const shards of [6, 8]) {
    const raw = execFileSync(
      pyBin,
      [
        path.join(REPO_ROOT, "scripts", "plan_render_shards.py"),
        "--episode",
        "ep56",
        "--composition",
        "PaijoEp56",
        "--konten",
        "56",
        "--shards",
        String(shards),
        "--mode",
        "full",
        "--smoke-test",
      ],
      { cwd: REPO_ROOT, encoding: "utf8" }
    );
    const plan = JSON.parse(raw);
    assert.equal(plan.outputFilename, "SmokeTest_Ep56.mp4");
    assert.equal(plan.shards.length, shards);
    assert.equal(plan.stills.length, 7);
    assert.equal(plan.shards[0].startFrame, 0);
    assert.equal(plan.shards.at(-1).endFrame, plan.totalFrames - 1);
    const sum = plan.shards.reduce((acc, s) => acc + s.frameCount, 0);
    assert.equal(sum, plan.totalFrames);
    for (let i = 1; i < plan.shards.length; i++) {
      assert.equal(plan.shards[i].startFrame, plan.shards[i - 1].endFrame + 1);
    }
  }
});

test("brain lock-manager and validate-metadata enforce hard Paijo safety invariants", async () => {
  const brainLockPath = path.join(REPO_ROOT, "brain", "scripts", "lock-manager.js");
  const brainMetaPath = path.join(REPO_ROOT, "brain", "scripts", "validate-metadata.js");
  if (!fs.existsSync(brainLockPath) || !fs.existsSync(brainMetaPath)) return;

  const { pathToFileURL } = await import("node:url");
  const lockMod = await import(pathToFileURL(brainLockPath).href);
  const metaMod = await import(pathToFileURL(brainMetaPath).href);

  const tmpBrain = fs.mkdtempSync(path.join(os.tmpdir(), "pj-test-brain-"));
  try {
    const stateDir = path.join(tmpBrain, "state");
    fs.mkdirSync(stateDir, { recursive: true });
    fs.writeFileSync(
      path.join(stateDir, "lock.json"),
      JSON.stringify({ locked: false, maxPendingEpisodes: 2, staleAfterMinutes: 180 })
    );
    fs.writeFileSync(
      path.join(stateDir, "pending_runs.json"),
      JSON.stringify({ schemaVersion: 1, runs: [{ deliveryStatus: "parked_on_vps" }] })
    );

    const acq = lockMod.checkAndAcquire({ owner: "remote-1", brainRoot: tmpBrain });
    assert.equal(acq.acquired, true);

    const blocked = lockMod.checkAndAcquire({ owner: "remote-2", brainRoot: tmpBrain });
    assert.equal(blocked.acquired, false);
    assert.equal(blocked.reason, "LOCKED_ACTIVE");

    const refreshed = lockMod.refreshQueue({ note: "synced", brainRoot: tmpBrain });
    assert.equal(refreshed.locked, true);
    assert.equal(refreshed.owner, "remote-1");
    assert.equal(refreshed.pendingEpisodes, 1);

    const released = lockMod.releaseLock({ status: "completed", note: "done", brainRoot: tmpBrain });
    assert.equal(released.locked, false);

    fs.writeFileSync(
      path.join(stateDir, "pending_runs.json"),
      JSON.stringify({
        schemaVersion: 1,
        runs: [{ deliveryStatus: "pending_vps_park" }, { deliveryStatus: "parked_on_vps" }],
      })
    );
    const capped = lockMod.checkAndAcquire({ owner: "remote-3", brainRoot: tmpBrain });
    assert.equal(capped.acquired, false);
    assert.equal(capped.reason, "QUEUE_CAP_REACHED");
  } finally {
    fs.rmSync(tmpBrain, { recursive: true, force: true });
  }

  const goodMeta = {
    kontenNumber: 57,
    episode: "ep57",
    file: "Konten-57",
    sheetRow: 58,
    sheetTab: "Paijo",
    lighting: "Morning",
    caption: "Satir lucu Paijo dan Tole hari ini! #Paijo #KomediIndonesia",
    konsep: "Satir baru Paijo & Tole (Ep 57, 54.0s).",
  };
  assert.equal(metaMod.validateEpisodeMetadata(goodMeta).ok, true);
  assert.equal(metaMod.validateEpisodeMetadata({ ...goodMeta, kontenNumber: 56, file: "Konten-56", sheetRow: 57 }).ok, false);
  assert.equal(metaMod.validateEpisodeMetadata({ ...goodMeta, caption: "x".repeat(501) }).ok, false);
  assert.equal(metaMod.validateEpisodeMetadata({ ...goodMeta, posting: "Posting" }).ok, false);
  assert.equal(metaMod.validateEpisodeMetadata({ ...goodMeta, sheetTab: ["Harusnya", "Horror"].join(" ") }).ok, false);
});

test("preflight-public-repo enforces v5.1 anti-bloat, Ep 64+ single-location, tempo cap, active FLAC cap, and allows PixarExtras3D", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pj-test-v51-"));
  try {
    execFileSync("git", ["init"], { cwd: tmp, stdio: "ignore" });
    fs.mkdirSync(path.join(tmp, "src", "three"), { recursive: true });
    fs.mkdirSync(path.join(tmp, "scripts"), { recursive: true });
    fs.mkdirSync(path.join(tmp, "public", "audio", "active"), { recursive: true });

    // Clean v5.1 sculpted modules + grandfathered Ep 63 (2-Act) + <=100-line director must PASS
    fs.writeFileSync(path.join(tmp, "src", "three", "PixarExtras3D.tsx"), "export const PixarExtra3D = () => null;\n");
    fs.writeFileSync(path.join(tmp, "src", "three", "PixarWorldProps3D.tsx"), "export const PixarVillageCar3D = () => null;\n");
    fs.writeFileSync(
      path.join(tmp, "src", "three", "SceneDirectorEp63.tsx"),
      "import { EpisodeSatireDirector3D } from './EpisodeSatireDirector3D';\nexport const SceneDirectorEp63 = () => <EpisodeSatireDirector3D blockingMode=\"two_act_journey\" act2Environment={<div />} />;\n"
    );
    execFileSync("git", ["add", "."], { cwd: tmp, stdio: "ignore" });
    assert.equal(checkPublicRepoSafety(tmp).ok, true);

    const longDir = Array.from({ length: 110 }, (_, i) => `// line ${i}`).join("\n");
    fs.writeFileSync(path.join(tmp, "src", "three", "SceneDirectorEp58.tsx"), longDir);
    fs.writeFileSync(
      path.join(tmp, "src", "three", "SceneDirectorEp64.tsx"),
      "import { EpisodeSatireDirector3D } from './EpisodeSatireDirector3D';\nexport const SceneDirectorEp64 = () => <EpisodeSatireDirector3D blockingMode=\"two_act_journey\" act2Environment={<div />} />;\n"
    );
    fs.writeFileSync(
      path.join(tmp, "src", "three", "BadEnv.tsx"),
      "export const Foo = () => <WargaFiguran3D />;\n"
    );
    fs.writeFileSync(path.join(tmp, "src", "three", "VillageWorldExtras3D.tsx"), "export const x = 1;\n");
    fs.writeFileSync(
      path.join(tmp, "scripts", "generate_ep62_audio.py"),
      "run_episode_audio_pipeline('ep62', 'Konten-62', [], lambda *a: None, tempo=1.34)\n"
    );
    for (const n of [58, 59, 60]) {
      fs.writeFileSync(path.join(tmp, "public", "audio", "active", `ep${n}_dialogue.flac`), "flac");
    }

    execFileSync("git", ["add", "."], { cwd: tmp, stdio: "ignore" });
    const res = checkPublicRepoSafety(tmp);
    assert.equal(res.ok, false);
    assert.ok(res.violations.some((v) => v.includes("100-line limit")));
    assert.ok(res.violations.some((v) => v.includes("EpisodeSatireDirector3D")));
    assert.ok(res.violations.some((v) => v.includes("Mid-episode location swap") && v.includes("SceneDirectorEp64.tsx")));
    assert.ok(res.violations.some((v) => v.includes("WargaFiguran3D")));
    assert.ok(res.violations.some((v) => v.includes("VillageWorldExtras3D.tsx")));
    assert.ok(res.violations.some((v) => v.includes("tempo=1.34")));
    assert.ok(res.violations.some((v) => v.includes("Too many active FLAC")));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("tts_pipeline enforces MAX_ALLOWED_TEMPO=1.22 and aligns leading <laugh> after burst", () => {
  const pyBin =
    process.platform === "win32" && fs.existsSync("C:\\Users\\afa\\AppData\\Local\\Python\\bin\\python.exe")
      ? "C:\\Users\\afa\\AppData\\Local\\Python\\bin\\python.exe"
      : process.platform === "win32"
      ? "python"
      : "python3";
  const script = `
import math, pathlib, sys, tempfile, wave, struct
sys.path.insert(0, r"${path.join(REPO_ROOT, "scripts").replace(/\\/g, "\\\\")}")
import tts_pipeline

# 1) Tempo cap check
try:
    tts_pipeline.run_episode_audio_pipeline("ep99", "Konten-99", [], lambda *a: None, tempo=1.25)
    raise AssertionError("Expected ValueError for tempo > 1.22")
except ValueError as exc:
    assert "1.22" in str(exc), str(exc)

# 2) Leading <laugh> alignment check (1.2s laugh burst + 0.1s silence + 0.8s speech)
sr = 48000
samples = []
for i in range(int(sr * 1.2)):
    samples.append(int(0.45 * math.sin(2 * math.pi * 280 * i / sr) * 32767))
for i in range(int(sr * 0.1)):
    samples.append(0)
for i in range(int(sr * 0.8)):
    samples.append(int(0.45 * math.sin(2 * math.pi * 220 * i / sr) * 32767))
with tempfile.TemporaryDirectory() as td:
    wav_p = pathlib.Path(td) / "test.wav"
    with wave.open(str(wav_p), "wb") as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sr)
        wf.writeframes(struct.pack("<" + "h" * len(samples), *samples))
    aligned = tts_pipeline.align_words_energy_guided("Halo dunia", wav_p, tts_text="<laugh> Halo dunia")
    assert len(aligned) == 2
    assert aligned[0]["display"] == "Halo"
    assert aligned[0]["startMs"] >= 1100.0, f"expected >= 1100ms, got {aligned[0]['startMs']}"
print("TTS_GUARD_OK")
`;
  const out = execFileSync(pyBin, ["-c", script], { encoding: "utf8" }).trim();
  assert.equal(out, "TTS_GUARD_OK");
});
