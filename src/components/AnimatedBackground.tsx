import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import type {SceneData} from "../types";

type Props = {
  colors: SceneData["colors"];
};

export const AnimatedBackground: React.FC<Props> = ({colors}) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 900], [0, 360]);
  const pulse = interpolate(Math.sin(frame / 24), [-1, 1], [0.72, 1]);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background: `radial-gradient(circle at 18% 12%, ${colors.cyan}66 0, transparent 28%), radial-gradient(circle at 82% 20%, ${colors.green}55 0, transparent 24%), linear-gradient(145deg, ${colors.deepBlue} 0%, #08246e 42%, #02112e 100%)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -260,
          background: `conic-gradient(from ${drift}deg, transparent, ${colors.blue}55, transparent, ${colors.green}44, transparent, ${colors.yellow}33, transparent)`,
          filter: "blur(52px)",
          opacity: 0.62,
          transform: `scale(${pulse}) rotate(${drift / 10}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 760,
          height: 760,
          borderRadius: "50%",
          right: -260,
          top: 120,
          border: `2px solid ${colors.white}22`,
          boxShadow: `0 0 90px ${colors.cyan}33 inset, 0 0 100px ${colors.blue}44`,
          transform: `translateY(${Math.sin(frame / 32) * 36}px) rotate(${drift / 5}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -180,
          bottom: 200,
          width: 560,
          height: 560,
          borderRadius: 120,
          background: `linear-gradient(135deg, ${colors.green}24, ${colors.yellow}18)`,
          filter: "blur(6px)",
          transform: `rotate(${-18 + drift / 18}deg)`,
        }}
      />
      {Array.from({length: 9}).map((_, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            left: 80 + (index % 3) * 330,
            top: 240 + Math.floor(index / 3) * 430,
            width: 120,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${colors.white}26, transparent)`,
            transform: `translateX(${Math.sin(frame / 18 + index) * 46}px) rotate(-22deg)`,
            opacity: 0.55,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom, transparent, black 16%, black 84%, transparent)",
        }}
      />
    </AbsoluteFill>
  );
};
