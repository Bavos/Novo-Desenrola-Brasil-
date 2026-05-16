import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import type {SceneData} from "../types";

type Props = {
  statistic: SceneData["statistics"][number];
  colors: SceneData["colors"];
  index: number;
};

export const StatisticCard: React.FC<Props> = ({statistic, colors, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: frame - index * 8, fps, config: {damping: 16, stiffness: 115}});
  const float = Math.sin(frame / 18 + index) * 10;

  return (
    <div
      style={{
        width: 292,
        minHeight: 332,
        padding: 30,
        borderRadius: 38,
        background: `linear-gradient(155deg, rgba(255,255,255,0.22), rgba(255,255,255,0.08)), radial-gradient(circle at top right, ${(index === 1 ? colors.yellow : colors.green)}44, transparent 44%)`,
        border: "1px solid rgba(255,255,255,0.20)",
        boxShadow: `0 30px 80px rgba(0,0,0,0.30), 0 0 44px ${(index === 1 ? colors.yellow : colors.green)}24`,
        backdropFilter: "blur(16px)",
        transform: `translateY(${interpolate(enter, [0, 1], [90, float])}px) rotate(${interpolate(enter, [0, 1], [5 - index * 4, 0])}deg)`,
        opacity: enter,
        fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <div style={{color: index === 1 ? colors.yellow : colors.green, fontSize: 72, fontWeight: 950, letterSpacing: -3, lineHeight: 0.9}}>
        {statistic.value}
      </div>
      <div style={{marginTop: 26, color: colors.white, fontSize: 34, lineHeight: 1.05, fontWeight: 840, letterSpacing: -1}}>
        {statistic.label}
      </div>
      <p style={{margin: "18px 0 0", color: "rgba(255,255,255,0.66)", fontSize: 23, lineHeight: 1.25, fontWeight: 520}}>
        {statistic.detail}
      </p>
    </div>
  );
};
