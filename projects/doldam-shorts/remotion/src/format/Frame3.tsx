import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../brand/tokens';

// 형식 v2 3단 구성 좌표 (docs/format-v2.md 1장)
export const F3 = {
  side: 72,
  right: 140,
  tagTop: 250,
  titleTop: 312,
  stageTop: 580,
  stageBottom: 1260,
  stageX: 48,
  captionTop: 1296,
  nameTop: 1500,
};

const hl = (s: string, color: string, band?: string) =>
  s.split(/(\[[^\]]+\])/).map((p, i) =>
    p.startsWith('[') ? (
      <span key={i} style={band ? {background: `linear-gradient(transparent 56%, ${band} 56%)`, padding: '0 4px'} : {color}}>{p.slice(1, -1)}</span>
    ) : (
      <span key={i}>{p}</span>
    ),
  );

// 위 질문 제목(영상 내내 고정)
export const TopQuestion: React.FC<{tag: string; lines: string[]}> = ({tag, lines}) => (
  <>
    <div style={{position: 'absolute', left: F3.side, top: F3.tagTop, background: C.green, color: C.paper, fontFamily: FONT.sans, fontWeight: 700, fontSize: 30, padding: '7px 22px', borderRadius: 40}}>{tag}</div>
    <div style={{position: 'absolute', left: F3.side, right: F3.right, top: F3.titleTop, fontFamily: FONT.sans, fontWeight: 800, fontSize: 82, lineHeight: 1.28, letterSpacing: -2.5, color: C.ink}}>
      {lines.map((l, i) => <div key={i}>{hl(l, C.green)}</div>)}
    </div>
  </>
);

// 가운데 무대(카드). dark=true면 그림 위(쉼 컷)
export const Stage: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = C.ivory}) => (
  <div style={{position: 'absolute', left: F3.stageX, right: F3.stageX, top: F3.stageTop, height: F3.stageBottom - F3.stageTop, borderRadius: 40, background: bg, overflow: 'hidden'}}>
    {children}
  </div>
);

// 무대 아래 자막 — 문장 시작 프레임 from 기준으로 올라오며 등장
export const Caption3: React.FC<{text: string; from: number}> = ({text, from}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - from, fps, config: {damping: 16, stiffness: 140}});
  return (
    <div style={{position: 'absolute', left: F3.side, right: F3.right, top: F3.captionTop, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
      fontFamily: FONT.sans, fontWeight: 700, fontSize: 58, lineHeight: 1.3, letterSpacing: -1.5, color: C.ink,
      opacity: s, transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`}}>
      <div>{hl(text, C.ink, C.goldLight)}</div>
    </div>
  );
};

// 아래 병원 이름(고정)
export const BottomName: React.FC = () => (
  <div style={{position: 'absolute', left: F3.side, right: F3.right, top: F3.nameTop, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14}}>
    <svg width="34" height="34" viewBox="0 0 34 34"><path d="M4 26 L12 12 L18 20 L23 13 L30 26 Z" fill={C.green} /></svg>
    <div style={{fontFamily: FONT.serif, fontWeight: 800, fontSize: 38, color: C.green, letterSpacing: -1}}>양산 돌담한방병원</div>
  </div>
);

export const Paper: React.FC = () => (
  <AbsoluteFill style={{background: C.paper}}>
    <AbsoluteFill style={{opacity: 0.05, backgroundImage: `radial-gradient(${C.inkSoft} 1.2px, transparent 1.4px)`, backgroundSize: '7px 7px'}} />
  </AbsoluteFill>
);
