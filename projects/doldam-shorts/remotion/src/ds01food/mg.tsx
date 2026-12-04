import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

// 돌담 숏츠 모션그래픽 부품 — 화면 아래쪽 1/3(가운데 자막 아래)에 크게, 어르신 가독성 우선
export const MG_TOP = 1230; // 그래픽 기준 y(1080×1920)
const GREEN = '#2E8B57';
const RED = '#D9534F';
const YELLOW = '#FFD84A';

const useEnter = (delay = 0, damping = 12) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping, stiffness: 170}});
};

// 배지: 화면 폭(약 960px)을 넘지 않도록 글자 크기 자동 축소
const textEm = (n: React.ReactNode): number => {
  let em = 0;
  React.Children.forEach(n, (c) => {
    if (typeof c === 'string') for (const ch of c) em += /[\s·,.→?!]/.test(ch) ? 0.35 : 1.0;
    else if (c) em += 1.3; // 아이콘
  });
  return em;
};
const Pill: React.FC<{children: React.ReactNode; bg: string; color?: string; size?: number}> = ({children, bg, color = '#fff', size = 74}) => {
  const fs = Math.min(size, Math.floor(860 / Math.max(textEm(children), 1)));
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 20 * (fs / size), background: bg, color, borderRadius: 999, padding: `${Math.round(22 * fs / size)}px ${Math.round(46 * fs / size)}px`, fontFamily: 'Pretendard', fontWeight: 900, fontSize: fs, letterSpacing: -1, boxShadow: '0 10px 30px rgba(0,0,0,0.35)', whiteSpace: 'nowrap', maxWidth: 1000}}>{children}</div>
  );
};

const IconCheck: React.FC<{size?: number; color?: string}> = ({size = 84, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="none" stroke={color} strokeWidth="6" /><path d="M18 33 L28 43 L47 22" stroke={color} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const IconX: React.FC<{size?: number; color?: string}> = ({size = 84, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="none" stroke={color} strokeWidth="6" /><path d="M21 21 L43 43 M43 21 L21 43" stroke={color} strokeWidth="7" strokeLinecap="round" /></svg>
);
const IconClock: React.FC<{size?: number; color?: string}> = ({size = 78, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="none" stroke={color} strokeWidth="6" /><path d="M32 16 V32 L43 39" stroke={color} strokeWidth="6" fill="none" strokeLinecap="round" /></svg>
);
const IconPin: React.FC<{size?: number; color?: string}> = ({size = 60, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 64 64"><path d="M32 4 C19 4 10 14 10 26 C10 42 32 60 32 60 C32 60 54 42 54 26 C54 14 45 4 32 4 Z" fill={color} /><circle cx="32" cy="26" r="9" fill="#2A5D44" /></svg>
);

const Center: React.FC<{children: React.ReactNode; y?: number}> = ({children, y = MG_TOP}) => (
  <AbsoluteFill><div style={{position: 'absolute', top: y, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>{children}</div></AbsoluteFill>
);

// 금지 ✕ → 대부분 OK ✓
export const MgMostlyOk: React.FC = () => {
  const f = useCurrentFrame();
  const x = useEnter(4);
  const xOut = interpolate(f, [40, 52], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const ok = useEnter(50);
  return (
    <Center>
      <div style={{position: 'relative', height: 170, display: 'flex', justifyContent: 'center'}}>
        <div style={{position: 'absolute', opacity: x * xOut, transform: `scale(${interpolate(x, [0, 1], [1.6, 1])}) rotate(-8deg)`}}>
          <Pill bg={RED}><IconX />금지 음식?</Pill>
        </div>
        <div style={{position: 'absolute', opacity: ok, transform: `scale(${interpolate(ok, [0, 1], [0.6, 1])})`}}>
          <Pill bg={GREEN}><IconCheck />대부분 드셔도 됩니다</Pill>
        </div>
      </div>
    </Center>
  );
};

// 식사가 1순위 + 게이지
export const MgMealFirst: React.FC = () => {
  const f = useCurrentFrame();
  const a = useEnter(6);
  const fill = interpolate(f, [14, 70], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <Center>
      <div style={{opacity: a, transform: `translateY(${(1 - a) * 40}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
        <Pill bg="#2A5D44">식사가 1순위</Pill>
        <div style={{width: 720, height: 44, borderRadius: 20, background: 'rgba(255,255,255,0.35)', overflow: 'hidden', boxShadow: '0 6px 18px rgba(0,0,0,0.3)'}}>
          <div style={{width: `${fill * 100}%`, height: '100%', borderRadius: 20, background: `linear-gradient(90deg, ${YELLOW}, #FFB547)`}} />
        </div>
      </div>
    </Center>
  );
};

// 단백질 칩 3개 + 조금씩 자주
export const MgProtein: React.FC = () => {
  const items = ['달걀', '생선', '두부'];
  const tail = useEnter(48);
  return (
    <Center>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
        <div style={{display: 'flex', gap: 18}}>
          {items.map((it, i) => <Chip key={it} label={it} delay={4 + i * 9} />)}
        </div>
        <div style={{opacity: tail, transform: `scale(${interpolate(tail, [0, 1], [0.7, 1])})`}}>
          <Pill bg="#2A5D44" size={70}><IconClock />조금씩 자주</Pill>
        </div>
      </div>
    </Center>
  );
};
const Chip: React.FC<{label: string; delay: number}> = ({label, delay}) => {
  const s = useEnter(delay, 10);
  return (
    <div style={{opacity: s, transform: `translateY(${(1 - s) * 50}px) scale(${interpolate(s, [0, 1], [0.6, 1])})`, background: '#fff', color: '#2A5D44', borderRadius: 999, padding: '18px 44px', fontFamily: 'Pretendard', fontWeight: 900, fontSize: 68, boxShadow: '0 8px 24px rgba(0,0,0,0.3)'}}>{label}</div>
  );
};

// 날것 도장(빨강) / 익혀서(초록)
export const MgStamp: React.FC<{kind: 'raw' | 'cooked'}> = ({kind}) => {
  const f = useCurrentFrame();
  const s = useEnter(6, 9);
  const shake = kind === 'raw' ? Math.sin(Math.max(0, f - 6) * 1.2) * interpolate(f, [6, 20], [6, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  const raw = kind === 'raw';
  return (
    <Center>
      <div style={{opacity: s, transform: `scale(${interpolate(s, [0, 1], [1.8, 1])}) rotate(${(raw ? -10 : 0) + shake}deg)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, border: `8px solid ${raw ? RED : GREEN}`, color: raw ? RED : GREEN, background: 'rgba(255,255,255,0.92)', borderRadius: 26, padding: '20px 44px', fontFamily: 'Pretendard', fontWeight: 900, fontSize: 76, boxShadow: '0 10px 30px rgba(0,0,0,0.35)'}}>
          {raw ? <IconX color={RED} size={88} /> : <IconCheck color={GREEN} size={88} />}
          {raw ? '날것은 잠시 쉬기' : '익혀서 드세요'}
        </div>
      </div>
    </Center>
  );
};

// 즙·건강식품 물음표 말풍선
export const MgQuestion: React.FC = () => {
  const f = useCurrentFrame();
  const s = useEnter(6, 9);
  const bob = Math.sin(f / 6) * 6;
  return (
    <Center>
      <div style={{opacity: s, transform: `translateY(${bob}px) scale(${interpolate(s, [0, 1], [0.5, 1])})`, position: 'relative'}}>
        <div style={{background: YELLOW, color: '#1A1C1A', borderRadius: 44, padding: '22px 44px', fontFamily: 'Pretendard', fontWeight: 900, fontSize: 70, boxShadow: '0 10px 30px rgba(0,0,0,0.35)'}}>몸에 좋다는데, 괜찮을까?</div>
        <div style={{position: 'absolute', left: 80, bottom: -22, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: `26px solid ${YELLOW}`}} />
      </div>
    </Center>
  );
};

// 먼저 상의 ✓
export const MgConsult: React.FC = () => {
  const s = useEnter(8);
  return (
    <Center>
      <div style={{opacity: s, transform: `scale(${interpolate(s, [0, 1], [0.6, 1])})`}}>
        <Pill bg={GREEN}><IconCheck />드시기 전에 먼저 상의</Pill>
      </div>
    </Center>
  );
};

// 위치 핀 배지(소개 첫 사진)
export const MgPin: React.FC = () => {
  const f = useCurrentFrame();
  const drop = useEnter(4, 8);
  const label = interpolate(f, [16, 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <Center y={MG_TOP + 10}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{transform: `translateY(${(1 - drop) * -120}px)`, opacity: drop}}><IconPin size={104} color="#fff" /></div>
        <div style={{clipPath: `inset(0 ${(1 - label) * 100}% 0 0 round 999px)`}}>
          <div style={{background: 'rgba(42,93,68,0.92)', color: '#fff', borderRadius: 999, padding: '18px 40px', fontFamily: 'Pretendard', fontWeight: 900, fontSize: 64, whiteSpace: 'nowrap'}}>경남 양산 · 대운산</div>
        </div>
      </div>
    </Center>
  );
};

// 구간 전환 빛 지나감
export const LightSweep: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, len], [-60, 160]);
  const o = interpolate(f, [0, len * 0.3, len * 0.7, len], [0, 0.85, 0.85, 0]);
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: o, background: `linear-gradient(105deg, transparent ${x - 30}%, rgba(255,255,255,0.9) ${x}%, transparent ${x + 30}%)`}} />
  );
};

// 범용 라벨(아이콘 선택)
export const MgLabel: React.FC<{text: string; tone?: 'green' | 'dark' | 'yellow'; icon?: 'check' | 'clock' | 'none'}> = ({text, tone = 'green', icon = 'check'}) => {
  const s = useEnter(6);
  const bg = tone === 'green' ? GREEN : tone === 'dark' ? '#2A5D44' : YELLOW;
  const color = tone === 'yellow' ? '#1A1C1A' : '#fff';
  return (
    <Center>
      <div style={{opacity: s, transform: `scale(${interpolate(s, [0, 1], [0.6, 1])})`}}>
        <Pill bg={bg} color={color}>{icon === 'check' && <IconCheck color={color} />}{icon === 'clock' && <IconClock color={color} />}{text}</Pill>
      </div>
    </Center>
  );
};

// 비교 카드: 한의원 / 한방병원 (step 1: 왼쪽만, step 2: 오른쪽 강조)
export const MgCompare: React.FC<{step: 1 | 2}> = ({step}) => {
  const l = useEnter(step === 1 ? 6 : 0);
  const r = useEnter(8);
  const Card: React.FC<{title: string; sub: string; on: boolean; s: number; from: number}> = ({title, sub, on, s, from}) => (
    <div style={{width: 430, opacity: s, transform: `translateX(${(1 - s) * from}px)`, background: on ? '#fff' : 'rgba(255,255,255,0.72)', borderRadius: 34, padding: '26px 24px', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.35)', border: on ? `6px solid ${GREEN}` : '6px solid transparent'}}>
      <div style={{fontFamily: 'Pretendard', fontWeight: 900, fontSize: 64, color: '#1A1C1A', letterSpacing: -1}}>{title}</div>
      <div style={{marginTop: 8, fontFamily: 'Pretendard', fontWeight: 800, fontSize: 46, color: on ? GREEN : '#4A4F4B'}}>{sub}</div>
    </div>
  );
  return (
    <Center y={MG_TOP - 20}>
      <div style={{display: 'flex', gap: 28}}>
        <Card title="한의원" sub="외래 진료 중심" on={step === 1} s={step === 1 ? l : 1} from={-80} />
        {step === 2 && <Card title="한방병원" sub="입원 가능" on s={r} from={80} />}
      </div>
    </Center>
  );
};
