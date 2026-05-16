import React from "react";
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import sceneData from "../data/sceneData.json";
import {AnimatedBackground} from "./components/AnimatedBackground";
import {FooterSource} from "./components/FooterSource";
import {Headline} from "./components/Headline";
import {NewsCard} from "./components/NewsCard";
import {StatisticCard} from "./components/StatisticCard";
import {WarningBox} from "./components/WarningBox";
import type {SceneData} from "./types";

const data = sceneData as SceneData;
const fontFamily = "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

const SceneShell: React.FC<{children: React.ReactNode; align?: "center" | "top"}> = ({children, align = "center"}) => (
  <AbsoluteFill
    style={{
      display: "flex",
      justifyContent: align === "center" ? "center" : "flex-start",
      alignItems: "center",
      paddingTop: align === "top" ? 190 : 0,
      zIndex: 3,
    }}
  >
    {children}
  </AbsoluteFill>
);

const BenefitsScene: React.FC = () => (
  <SceneShell>
    <div style={{width: 980, fontFamily}}>
      <p style={{margin: "0 0 30px 18px", color: data.colors.yellow, fontSize: 28, fontWeight: 900, letterSpacing: 2.2}}>
        {data.copy.benefitsTitle}
      </p>
      <div style={{display: "flex", gap: 22, justifyContent: "center"}}>
        {data.statistics.map((statistic, index) => (
          <StatisticCard key={statistic.label} statistic={statistic} colors={data.colors} index={index} />
        ))}
      </div>
    </div>
  </SceneShell>
);

const EligibilityScene: React.FC = () => (
  <SceneShell>
    <NewsCard title={data.copy.participationTitle} items={data.eligibility} colors={data.colors} />
  </SceneShell>
);

const SimulatorScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 18, stiffness: 110}});
  const progress = interpolate(frame, [22, 118], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});

  return (
    <SceneShell>
      <div style={{width: 930, fontFamily, transform: `translateY(${interpolate(enter, [0, 1], [80, 0])}px)`, opacity: enter}}>
        <div style={{marginBottom: 28, color: data.colors.yellow, fontSize: 24, fontWeight: 900, letterSpacing: 2.6}}>{data.copy.simulatorKicker}</div>
        <h2 style={{margin: 0, color: data.colors.white, fontSize: 70, lineHeight: 0.98, letterSpacing: -3.2, fontWeight: 950}}>
          {data.simulator.title}
        </h2>
        <div
          style={{
            marginTop: 46,
            borderRadius: 46,
            overflow: "hidden",
            background: "linear-gradient(150deg, rgba(255,255,255,0.18), rgba(255,255,255,0.075))",
            border: "1px solid rgba(255,255,255,0.18)",
            boxShadow: "0 42px 120px rgba(0,0,0,0.34)",
            backdropFilter: "blur(18px)",
          }}
        >
          <div style={{padding: "28px 34px", background: "rgba(0,0,0,0.18)", display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <span style={{color: data.colors.white, fontSize: 27, fontWeight: 850}}>{data.simulator.panelTitle}</span>
            <span style={{padding: "10px 16px", borderRadius: 999, background: `${data.colors.green}26`, color: data.colors.green, fontSize: 20, fontWeight: 850}}>{data.simulator.status}</span>
          </div>
          <div style={{padding: 38, display: "grid", gap: 24}}>
            {[
              [data.simulator.labels.originalDebt, data.simulator.originalDebt, data.colors.white],
              [data.simulator.labels.estimatedDiscount, data.simulator.estimatedDiscount, data.colors.green],
              [data.simulator.labels.installment, data.simulator.installment, data.colors.yellow],
            ].map(([label, value, color], index) => (
              <div key={label} style={{display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 26px", borderRadius: 28, background: "rgba(0,0,0,0.22)", border: "1px solid rgba(255,255,255,0.10)"}}>
                <span style={{color: "rgba(255,255,255,0.66)", fontSize: 24, fontWeight: 650}}>{label}</span>
                <span style={{color, fontSize: index === 1 ? 48 : 38, fontWeight: 950, letterSpacing: -1.6}}>{value}</span>
              </div>
            ))}
            <div style={{height: 18, borderRadius: 999, background: "rgba(255,255,255,0.12)", overflow: "hidden", marginTop: 10}}>
              <div style={{width: `${progress * 100}%`, height: "100%", borderRadius: 999, background: `linear-gradient(90deg, ${data.colors.green}, ${data.colors.yellow})`, boxShadow: `0 0 30px ${data.colors.green}`}} />
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

const FinalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 16, stiffness: 100}});

  return (
    <SceneShell>
      <div style={{width: 940, textAlign: "center", fontFamily, transform: `scale(${interpolate(enter, [0, 1], [0.88, 1])})`, opacity: enter}}>
        <div style={{display: "inline-flex", padding: "15px 22px", borderRadius: 999, background: `${data.colors.green}20`, color: data.colors.green, border: `1px solid ${data.colors.green}55`, fontSize: 24, fontWeight: 950, letterSpacing: 2.2}}>
          {data.copy.ctaKicker}
        </div>
        <h2 style={{margin: "34px 0 0", color: data.colors.white, fontSize: 92, lineHeight: 0.93, letterSpacing: -4.4, fontWeight: 950, textShadow: "0 24px 90px rgba(0,0,0,0.42)"}}>
          {data.headlines.final}
        </h2>
        <div style={{margin: "46px auto 0", width: 760, padding: 24, borderRadius: 34, background: "rgba(255,255,255,0.13)", border: "1px solid rgba(255,255,255,0.18)", color: data.colors.yellow, fontSize: 34, fontWeight: 900}}>
          {data.copy.ctaSupport}
        </div>
      </div>
    </SceneShell>
  );
};

export const MainVideo: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: data.colors.deepBlue}}>
    <AnimatedBackground colors={data.colors} />

    <Sequence from={0} durationInFrames={120}>
      <SceneShell>
        <Headline label={data.headlines.label} title={data.headlines.main} colors={data.colors} />
      </SceneShell>
    </Sequence>

    <Sequence from={120} durationInFrames={150}>
      <BenefitsScene />
    </Sequence>

    <Sequence from={270} durationInFrames={180}>
      <EligibilityScene />
    </Sequence>

    <Sequence from={450} durationInFrames={180}>
      <SceneShell>
        <WarningBox warning={data.warning} colors={data.colors} />
      </SceneShell>
    </Sequence>

    <Sequence from={630} durationInFrames={180}>
      <SimulatorScene />
    </Sequence>

    <Sequence from={810} durationInFrames={90}>
      <FinalScene />
    </Sequence>

    <FooterSource sources={data.sources} />
  </AbsoluteFill>
);
