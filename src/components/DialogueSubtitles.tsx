import React, { useMemo } from "react";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { REELS_SAFE_ZONE } from "../lib/safeZone";

const { fontFamily } = loadFont("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

export type DialogueWordToken = {
  text: string;
  clean: string;
  sceneId: string;
  speaker: "paijo" | "tole";
  startMs: number;
  endMs: number;
  highlight: "default" | "accent" | "punch";
};

type DialogueChunk = {
  speaker: "paijo" | "tole";
  words: DialogueWordToken[];
  startMs: number;
  endMs: number;
};

function groupWordsIntoChunks(words: DialogueWordToken[]): DialogueChunk[] {
  const chunks: DialogueChunk[] = [];
  let current: DialogueWordToken[] = [];
  let charCount = 0;

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const prev = current[current.length - 1];

    const speakerChanged = prev && prev.speaker !== w.speaker;
    const sceneChanged = prev && prev.sceneId !== w.sceneId;
    const longPause = prev && w.startMs - prev.endMs > 300;
    const prevEndsSentence = prev && /[.?!]$/.test(prev.text);
    const wouldOverflow = current.length >= 4 || charCount + w.text.length > 26;

    if (
      current.length > 0 &&
      (speakerChanged || sceneChanged || longPause || prevEndsSentence || wouldOverflow)
    ) {
      chunks.push({
        speaker: current[0].speaker,
        words: current,
        startMs: current[0].startMs,
        endMs: current[current.length - 1].endMs,
      });
      current = [];
      charCount = 0;
    }

    current.push(w);
    charCount += w.text.length + 1;
  }

  if (current.length > 0) {
    chunks.push({
      speaker: current[0].speaker,
      words: current,
      startMs: current[0].startMs,
      endMs: current[current.length - 1].endMs,
    });
  }

  return chunks;
}

export const DialogueSubtitles: React.FC<{
  readonly captions: DialogueWordToken[];
}> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = (frame / fps) * 1000;

  const chunks = useMemo(() => groupWordsIntoChunks(captions), [captions]);

  const activeChunk = chunks.find((c, idx) => {
    const nextStart = chunks[idx + 1]?.startMs ?? c.endMs + 700;
    const holdUntil = Math.min(c.endMs + 280, nextStart - 10);
    return timeMs >= c.startMs - 50 && timeMs <= holdUntil;
  });

  if (!activeChunk) return null;

  const chunkAgeMs = Math.max(0, timeMs - (activeChunk.startMs - 50));
  const popScale = interpolate(chunkAgeMs, [0, 90], [0.93, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const isPaijo = activeChunk.speaker === "paijo";
  const badgeBg = isPaijo ? "#f59e0b" : "#38bdf8";
  const badgeText = isPaijo ? "#1f1200" : "#062133";
  const activeColor = isPaijo ? "#fde047" : "#7dd3fc";

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 20 }}>
      <div
        style={{
          position: "absolute",
          bottom: REELS_SAFE_ZONE.bottomCaptions,
          left: REELS_SAFE_ZONE.left,
          width: REELS_SAFE_ZONE.cardWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
          scale: String(popScale),
        }}
      >
        <div
          style={{
            backgroundColor: badgeBg,
            color: badgeText,
            fontFamily,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.8,
            padding: "5px 18px",
            borderRadius: 999,
            boxShadow: "0 4px 14px rgba(0, 0, 0, 0.48)",
          }}
        >
          {isPaijo ? "PAIJO" : "TOLE"}
        </div>

        <div
          style={{
            width: "fit-content",
            maxWidth: "100%",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            columnGap: 18,
            rowGap: 8,
            padding: "10px 26px",
            borderRadius: 22,
            backgroundColor: "rgba(15, 18, 24, 0.62)",
            boxShadow: "0 10px 26px rgba(0, 0, 0, 0.42)",
          }}
        >
          {activeChunk.words.map((word, idx) => {
            const isActive =
              timeMs >= word.startMs - 25 && timeMs <= word.endMs + 45;
            const isSpoken = timeMs >= word.startMs - 25;

            let color = "#ffffff";
            if (isActive) {
              color = word.highlight === "punch" ? "#fb923c" : activeColor;
            } else if (isSpoken && word.highlight === "punch") {
              color = "#fed7aa";
            } else if (isSpoken) {
              color = isPaijo ? "#fef3c7" : "#e0f2fe";
            }

            const wordScale = isActive
              ? interpolate(
                  timeMs,
                  [word.startMs - 25, word.startMs + 55],
                  [1.0, 1.06],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                )
              : 1.0;

            return (
              <span
                key={`${word.startMs}_${idx}`}
                style={{
                  display: "inline-block",
                  padding: "0 3px",
                  fontFamily,
                  fontSize: 48,
                  fontWeight: 800,
                  lineHeight: 1.18,
                  letterSpacing: -0.4,
                  color,
                  scale: String(wordScale),
                  WebkitTextStroke: "3.5px #111318",
                  paintOrder: "stroke fill",
                  textShadow: "0 5px 16px rgba(0, 0, 0, 0.9)",
                }}
              >
                {word.text}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
