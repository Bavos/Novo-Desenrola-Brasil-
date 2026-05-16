import React from "react";
import type {SceneData} from "../types";

type Props = {
  sources: SceneData["sources"];
};

export const FooterSource: React.FC<Props> = ({sources}) => (
  <div
    style={{
      position: "absolute",
      left: 52,
      bottom: 42,
      display: "flex",
      flexDirection: "column",
      gap: 5,
      maxWidth: 760,
      color: "rgba(255,255,255,0.54)",
      fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      fontSize: 22,
      letterSpacing: 0.2,
      lineHeight: 1.16,
      textShadow: "0 8px 24px rgba(0,0,0,0.35)",
      zIndex: 20,
    }}
  >
    <span>{sources.text}</span>
    <span style={{fontSize: 14, opacity: 0.44}}>{sources.links.join(" • ")}</span>
  </div>
);
