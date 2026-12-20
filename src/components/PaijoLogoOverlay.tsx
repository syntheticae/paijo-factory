import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { REELS_SAFE_ZONE } from "../lib/safeZone";

export type PaijoLogoOverlayProps = {
  /** Frame when closing fade-out begins. */
  readonly fadeOutStartFrame?: number;
  /** Render box size in px (default REELS_SAFE_ZONE.logoSize). */
  readonly size?: number;
};

/**
 * Top-left Paijo brand badge (`logo_paijo.png`).
 * Rendered with objectFit="contain" and NO circular overflow clip so Paijo's
 * black peci protruding above the yellow circle stays completely intact.
 */
export const PaijoLogoOverlay: React.FC<PaijoLogoOverlayProps> = ({
  fadeOutStartFrame,
  size = REELS_SAFE_ZONE.logoSize,
}) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut =
    fadeOutStartFrame !== undefined
      ? interpolate(frame, [fadeOutStartFrame, fadeOutStartFrame + 10], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const opacity = fadeIn * fadeOut;
  if (opacity <= 0) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      <div
        style={{
          position: "absolute",
          top: REELS_SAFE_ZONE.logoTop,
          left: REELS_SAFE_ZONE.logoLeft,
          width: size,
          height: size,
          opacity,
        }}
      >
        <Img
          src={staticFile("logo_paijo.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            filter: "drop-shadow(0 8px 18px rgba(0, 0, 0, 0.45))",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
