import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import type {SceneData} from "../types";

type Props = {
  label: string;
  title: string;
  colors: SceneData["colors"];
  compact?: boolean;
};

export const Headline: React.FC<Props> = ({label, title, colors, compact = false}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 18, stiffness: 95}});
  const shine = interpolate(frame % 90, [0, 44, 90], [-20, 120, 180]);

  return (
    <div
      style={{
        transform: `translateY(${interpolate(enter, [0, 1], [80, 0])}px) scale(${interpolate(enter, [0, 1], [0.94, 1])})`,
        opacity: enter,
        padding: compact ? "0 48px" : "0 62px",
        fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          padding: "13px 20px",
          borderRadius: 999,
          background: "rgba(255,255,255,0.12)",
          border: "1px solid rgba(255,255,255,0.18)",
          color: colors.yellow,
          fontSize: 24,
          fontWeight: 800,
          letterSpacing: 2.2,
          textTransform: "uppercase",
          boxShadow: "0 18px 48px rgba(0,0,0,0.22)",
        }}
      >
        <span style={{width: 14, height: 14, borderRadius: "50%", background: colors.green, boxShadow: `0 0 24px ${colors.green}`}} />
        {label}
      </div>
      <h1
        style={{
          position: "relative",
          margin: "30px 0 0",
          maxWidth: 940,
          color: colors.white,
          fontSize: compact ? 82 : 108,
          lineHeight: 0.92,
          letterSpacing: -5,
          fontWeight: 950,
          textWrap: "balance",
          textShadow: `0 20px 70px rgba(0,0,0,0.42), 0 0 42px ${colors.blue}55`,
          overflow: "hidden",
        }}
      >
        {title}
        <span
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(100deg, transparent ${shine - 32}%, rgba(255,255,255,0.65) ${shine}%, transparent ${shine + 18}%)`,
            mixBlendMode: "screen",
          }}
        />
      </h1>
    </div>
  );
};
