import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {C, FONT, LAYOUT, TONES, ToneId} from './tokens';

type T = (typeof TONES)[ToneId];

// 종이 결(점 무늬) — 배경 위 아주 옅게
export const Grain: React.FC<{opacity: number; dark?: boolean}> = ({opacity, dark}) => (
  <AbsoluteFill style={{
    opacity,
    backgroundImage: `radial-gradient(${dark ? '#000' : C.inkSoft} 1.2px, transparent 1.4px)`,
    backgroundSize: '7px 7px',
  }} />
);

// 시리즈 꼬리표 + (첫 컷만) 지역·병원명
export const SeriesTag: React.FC<{t: T; label: string; showLocation?: boolean; locationColor?: string}> = ({t, label, showLocation, locationColor}) => (
  <div style={{position: 'absolute', left: LAYOUT.side, top: LAYOUT.safeTop - 10, display: 'flex', alignItems: 'center', gap: 18}}>
    <div style={{background: t.tagBg, color: t.tagText, fontFamily: FONT.sans, fontWeight: 700, fontSize: 30, padding: '8px 22px', borderRadius: 40}}>{label}</div>
    {showLocation && <div style={{fontFamily: FONT.sans, fontWeight: 600, fontSize: 28, color: locationColor ?? t.textSoft}}>양산 돌담한방병원</div>}
  </div>
);

// 강조어를 [대괄호]로 표시하면 글자 뒤에 띠를 깐다
const withHighlight = (s: string, t: T) =>
  s.split(/(\[[^\]]+\])/).map((p, i) =>
    p.startsWith('[') ? (
      <span key={i} style={{background: `linear-gradient(transparent 58%, ${t.highlight} 58%)`, color: t.highlightText === C.ink ? undefined : t.highlightText, padding: '0 4px'}}>{p.slice(1, -1)}</span>
    ) : (
      <span key={i}>{p}</span>
    ),
  );

// 질문(명조) — 자막 띠 위치에
export const QuestionText: React.FC<{t: T; lines: string[]}> = ({t, lines}) => (
  <div style={{position: 'absolute', left: LAYOUT.side, right: LAYOUT.safeRight + 20, top: LAYOUT.captionTop + 40, fontFamily: FONT.serif, fontWeight: 800, fontSize: 92, lineHeight: 1.3, color: t.text, letterSpacing: -2}}>
    {lines.map((l, i) => <div key={i}>{withHighlight(l, t)}</div>)}
  </div>
);

// 자막(고딕) — 같은 띠 위치, boxed=true면 녹색 박스에 흰 글자(그림 위)
export const Caption: React.FC<{t: T; lines: string[]; boxed?: boolean}> = ({t, lines, boxed}) => (
  <div style={{position: 'absolute', left: LAYOUT.side, right: LAYOUT.safeRight + 20, top: LAYOUT.captionTop + 40, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10}}>
    {lines.map((l, i) => (
      <div key={i} style={{
        fontFamily: FONT.sans, fontWeight: 700, fontSize: 64, lineHeight: 1.35, letterSpacing: -1,
        color: boxed ? C.paper : t.text,
        background: boxed ? 'rgba(42,93,68,0.92)' : undefined,
        padding: boxed ? '6px 22px' : undefined, borderRadius: boxed ? 14 : undefined,
      }}>{boxed ? l.replace(/[[\]]/g, '') : withHighlight(l, t)}</div>
    ))}
  </div>
);

// 하루 24칸 시계(누워 있는 시간 lit칸)
export const DayGrid: React.FC<{t: T; lit: number; label: string}> = ({t, lit, label}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 880, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 104px)', gap: 16, padding: 40, borderRadius: 48, background: t.off === C.greenTint ? C.ivory : 'rgba(0,0,0,0.12)'}}>
      {Array.from({length: 24}).map((_, i) => (
        <div key={i} style={{height: 104, borderRadius: 26, background: i < lit ? t.on : t.off, boxShadow: i < lit ? 'none' : `inset 0 0 0 3px ${t.on}22`}} />
      ))}
    </div>
    <div style={{fontFamily: FONT.sans, fontWeight: 600, fontSize: 34, color: t.textSoft}}>{label}</div>
  </div>
);

// 신호 3개 카드(쉬어야 할 신호) — on 인덱스까지 켜짐
export const SignalStack: React.FC<{t: T; items: string[]; on: number}> = ({t, items, on}) => (
  <div style={{position: 'absolute', left: LAYOUT.side + 30, right: LAYOUT.safeRight + 30, top: 820, display: 'flex', flexDirection: 'column', gap: 34}}>
    {items.map((it, i) => {
      const lit = i <= on;
      return (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 34, padding: '34px 38px', borderRadius: 36, background: lit ? (t.bg === C.paper ? C.ivory : 'rgba(255,255,255,0.08)') : 'transparent', border: `3px solid ${lit ? 'transparent' : t.off}`}}>
          <div style={{width: 96, height: 96, borderRadius: 48, flex: 'none', background: lit ? C.rest : t.off, boxShadow: lit ? `0 0 0 14px ${C.rest}33` : 'none'}} />
          <div style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 56, color: lit ? t.text : t.textSoft}}>{it}</div>
        </div>
      );
    })}
  </div>
);

// 쉼 컷 — 회화 이미지 + 위쪽 어둡게(자막 대비)
export const RestScene: React.FC<{src?: string; tint?: string}> = ({src, tint = C.night}) => (
  <AbsoluteFill>
    {src ? <Img src={src} style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.03)'}} />
      : <AbsoluteFill style={{background: `linear-gradient(${C.green}, ${C.greenTint})`, justifyContent: 'center', alignItems: 'center'}}>
          <div style={{fontFamily: FONT.sans, fontSize: 40, color: C.paper, opacity: 0.8, border: `4px dashed ${C.paper}`, padding: 40, borderRadius: 24}}>[드리미나 숲길 이미지 자리]</div>
        </AbsoluteFill>}
    <AbsoluteFill style={{background: `linear-gradient(${tint}CC 0%, ${tint}55 32%, transparent 55%, ${tint}66 100%)`}} />
  </AbsoluteFill>
);

// 출처 줄
export const SourceLine: React.FC<{t: T; text: string}> = ({t, text}) => (
  <div style={{position: 'absolute', left: LAYOUT.side, right: LAYOUT.safeRight, bottom: LAYOUT.safeBottom + 10, fontFamily: FONT.sans, fontWeight: 500, fontSize: 28, color: t.textSoft}}>{text}</div>
);

// 끝 카드
export const EndCard: React.FC<{t: T}> = ({t}) => (
  <AbsoluteFill style={{alignItems: 'center'}}>
    <div style={{position: 'absolute', top: 640, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28}}>
      <svg width="220" height="40" viewBox="0 0 220 40"><path d="M6 28 C 60 8, 150 36, 214 12" stroke={t.accent} strokeWidth="6" fill="none" strokeLinecap="round" /></svg>
      <div style={{fontFamily: FONT.serif, fontWeight: 800, fontSize: 96, color: t.text, letterSpacing: -2}}>양산 돌담한방병원</div>
      <div style={{fontFamily: FONT.sans, fontWeight: 600, fontSize: 40, color: t.textSoft}}>대운산 자락 암재활 한방병원</div>
      <div style={{marginTop: 30, fontFamily: FONT.sans, fontWeight: 700, fontSize: 46, color: t.text, background: t.highlight, padding: '14px 34px', borderRadius: 50}}>자세한 내용은 설명란 글에서</div>
    </div>
    <div style={{position: 'absolute', left: 100, right: 180, bottom: LAYOUT.safeBottom + 10, fontFamily: FONT.sans, fontWeight: 500, fontSize: 28, lineHeight: 1.55, color: t.textSoft, textAlign: 'center'}}>
      일반 정보이며 진료 상담이 아닙니다. 몸 상태는 사람마다 다르니,<br />치료 일정은 담당 의료진과 먼저 상의하세요.<br />AI 음성 · 심의필 [번호 자리]
    </div>
  </AbsoluteFill>
);
