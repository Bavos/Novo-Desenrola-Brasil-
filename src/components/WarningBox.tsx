import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import type {SceneData} from "../types";

type Props = {
  warning: SceneData["warning"];
  colors: SceneData["colors"];
};

export const WarningBox: React.FC<Props> = ({warning, colors}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 14, stiffness: 125}});
  const pulse = interpolate(Math.sin(frame / 7), [-1, 1], [0.82, 1]);

  return (
    <div
      style={{
        width: 900,
        padding: "58px 48px",
        borderRadius: 52,
        background: `linear-gradient(145deg, rgba(255,176,0,0.24), rgba(255,56,100,0.16)), rgba(3,10,31,0.62)`,
        border: `2px solid ${colors.alert}66`,
        boxShadow: `0 40px 120px rgba(0,0,0,0.35), 0 0 ${70 * pulse}px ${colors.alert}55`,
        backdropFilter: "blur(18px)",
        transform: `scale(${interpolate(enter, [0, 1], [0.86, 1])})`,
        opacity: enter,
        fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: 136,
          height: 136,
          margin: "0 auto 30px",
          borderRadius: 42,
          display: "grid",
          placeItems: "center",
          color: colors.deepBlue,
          background: `linear-gradient(135deg, ${colors.yellow}, ${colors.alert})`,
          fontSize: 74,
          fontWeight: 950,
          boxShadow: `0 0 60px ${colors.alert}88`,
        }}
      >
        !
      </div>
      <h2 style={{margin: 0, color: colors.white, fontSize: 82, lineHeight: 0.95, letterSpacing: -3.5, fontWeight: 950}}>{warning.title}</h2>
      <p style={{margin: "26px 0 0", color: colors.yellow, fontSize: 47, lineHeight: 1, fontWeight: 860, letterSpacing: -1.4}}>{warning.subtitle}</p>
    </div>
  );
};
