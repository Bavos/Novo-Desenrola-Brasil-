import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import type {SceneData} from "../types";

type Props = {
  title: string;
  items: string[];
  colors: SceneData["colors"];
  startFrame?: number;
};

export const NewsCard: React.FC<Props> = ({title, items, colors, startFrame = 0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: frame - startFrame, fps, config: {damping: 17, stiffness: 105}});

  return (
    <section
      style={{
        width: 940,
        padding: 38,
        borderRadius: 44,
        background: "linear-gradient(145deg, rgba(255,255,255,0.18), rgba(255,255,255,0.07))",
        border: "1px solid rgba(255,255,255,0.20)",
        boxShadow: "0 36px 90px rgba(0,0,0,0.32)",
        backdropFilter: "blur(18px)",
        transform: `translateY(${interpolate(enter, [0, 1], [70, 0])}px)`,
        opacity: enter,
        fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <h2 style={{margin: 0, color: colors.white, fontSize: 58, lineHeight: 1, letterSpacing: -2.2}}>{title}</h2>
      <div style={{display: "grid", gap: 22, marginTop: 34}}>
        {items.map((item, index) => {
          const itemEnter = spring({frame: frame - startFrame - index * 7, fps, config: {damping: 18, stiffness: 120}});
          return (
            <div
              key={item}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                padding: "24px 26px",
                borderRadius: 30,
                background: "rgba(2, 10, 35, 0.38)",
                border: "1px solid rgba(255,255,255,0.14)",
                transform: `translateX(${interpolate(itemEnter, [0, 1], [48, 0])}px)`,
                opacity: itemEnter,
              }}
            >
              <span
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 16,
                  display: "grid",
                  placeItems: "center",
                  color: colors.deepBlue,
                  background: index % 2 === 0 ? colors.green : colors.yellow,
                  fontWeight: 950,
                  fontSize: 24,
                  boxShadow: `0 0 32px ${(index % 2 === 0 ? colors.green : colors.yellow)}66`,
                }}
              >
                ✓
              </span>
              <span style={{color: colors.white, fontSize: 38, fontWeight: 780, letterSpacing: -0.8}}>{item}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
