import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {MgLabel, MgCompare, MgPin, LightSweep} from './mg';

// DS02(후보) 「한방병원과 한의원, 뭐가 다를까요?」 저화질 초안
// 구성은 DS01 v4와 같음: ① 시작 썸네일 ② 본편 ③ 돌담 소개 15초(DS01과 같은 사진·내레이션) ④ 로고

export const FPS = 30;
const S = (t: number) => Math.round(t * FPS);
const YELLOW = '#FFD84A';

const TITLE_LEN = 1.5;
const MAIN_OFF = TITLE_LEN;
const MAIN_END = MAIN_OFF + 31.42;
const INTRO_FROM = MAIN_END + 0.4;
const INTRO_VOICE = INTRO_FROM + 0.2;
const INTRO_LEN = 14.6;
const LOGO_FROM = INTRO_FROM + INTRO_LEN;
const LOGO_LEN = 3.0;
export const TOTAL = LOGO_FROM + LOGO_LEN;
export const DURATION = S(TOTAL);

type Move = 'in' | 'out' | 'left' | 'right' | 'up';
type Shot = {src: string; from: number; to: number; move?: Move; fit?: 'contain'};
type Cap = {text: string[]; from: number; to: number};

// 본편(시간은 내레이션 기준 — Adam Stone, WhisperX 문장 시작)
const MAIN: Shot[] = [
  {src: 'ds02/clean/t01.png', from: 0.0, to: 4.0, move: 'in'},
  {src: 'ds02/clean/t02.png', from: 4.0, to: 8.8, move: 'in'},
  {src: 'ds02/clean/t03.png', from: 8.8, to: 13.5, move: 'right'},
  {src: 'ds02/clean/t04.png', from: 13.5, to: 20.2, move: 'in'},
  {src: 'ds02/clean/t05.png', from: 20.2, to: 26.5, move: 'out'},
  {src: 'ds01kr/clean/s11.png', from: 26.5, to: 31.8, move: 'in'}, // t06은 의사 얼굴이 보여 제외
];
const MAIN_CAPS: Cap[] = [
  {text: ['한방병원 vs 한의원', '[뭐가 다를까?]'], from: 0.0, to: 4.0},
  {text: ['둘 다 한의사 진료', '의료법상 [종류가 달라요]'], from: 4.0, to: 8.8},
  {text: ['한의원은', '[외래 진료] 중심'], from: 8.8, to: 13.5},
  {text: ['한방병원은', '[입원 병상]을 갖춘 병원급'], from: 13.5, to: 20.2},
  {text: ['통원이 힘들 땐', '[입원 가능한 곳]'], from: 20.2, to: 26.5},
  {text: ['어디가 맞을지는', '[의료진과 상의]'], from: 26.5, to: 31.4},
];

const INTRO: Shot[] = [
  {src: 'ds01kr/doldam/hm-forest-overview-2400.jpg', from: 0.0, to: 2.45, move: 'right'},
  {src: 'ds01kr/doldam/hm-exterior-front-2400.jpg', from: 2.45, to: 4.9, move: 'in'},
  {src: 'ds01kr/doldam/hm-entrance-stone-1400.jpg', from: 4.9, to: 7.3, move: 'left'},
  {src: 'ds01kr/doldam/room-ward-mountain-1400.jpg', from: 7.3, to: 9.75, move: 'in'},
  {src: 'ds01kr/doldam/meal-01-1400.jpg', from: 9.75, to: 12.2, move: 'out', fit: 'contain'},
  {src: 'ds01kr/doldam/hm-forest-stairs-1400.jpg', from: 12.2, to: 14.6, move: 'up'},
];
const INTRO_CAPS: Cap[] = [
  {text: ['경남 양산 · 대운산 자락', '[돌담한방병원]'], from: 0.0, to: 4.4},
  {text: ['수술·항암·방사선 치료는', '다니시던 병원에서 [그대로]'], from: 4.4, to: 8.9},
  {text: ['그 사이 식사·체력·통증 관리', '[곁에서 함께] 돕습니다'], from: 8.9, to: 13.8},
];

const line = (s: string) =>
  s.split(/(\[[^\]]+\])/).map((p, i) => (p.startsWith('[') ? <span key={i} style={{color: YELLOW}}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>));

const kb = (move: Move, p: number) => {
  switch (move) {
    case 'in': return `scale(${1.02 + 0.08 * p})`;
    case 'out': return `scale(${1.10 - 0.08 * p})`;
    case 'left': return `scale(1.10) translateX(${3 - 6 * p}%)`;
    case 'right': return `scale(1.10) translateX(${-3 + 6 * p}%)`;
    case 'up': return `scale(1.10) translateY(${3 - 6 * p}%)`;
  }
};

const Clip: React.FC<{shot: Shot}> = ({shot}) => {
  const f = useCurrentFrame();
  const len = S(shot.to - shot.from);
  const p = interpolate(f, [0, len], [0, 1], {extrapolateRight: 'clamp'});
  const fadeIn = interpolate(f, [0, 6], [0, 1], {extrapolateRight: 'clamp'});
  const slide = interpolate(f, [0, 9], [5, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden', opacity: fadeIn, transform: `translateX(${slide}%)`}}>
      {shot.fit === 'contain' ? (
        <>
          <Img src={staticFile(shot.src)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(28px) brightness(0.7)', transform: 'scale(1.15)'}} />
          <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
            <Img src={staticFile(shot.src)} style={{width: '100%', objectFit: 'contain', transform: `scale(${1.0 + 0.04 * p})`, boxShadow: '0 20px 60px rgba(0,0,0,0.45)'}} />
          </AbsoluteFill>
        </>
      ) : (
        <Img src={staticFile(shot.src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: kb(shot.move ?? 'in', p)}} />
      )}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 95% 38% at 50% 50%, rgba(0,0,0,0.45), rgba(0,0,0,0.06) 72%)'}} />
    </AbsoluteFill>
  );
};

const Caption: React.FC<{c: Cap; size?: number}> = ({c, size = 86}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 15, stiffness: 160}});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingRight: 70, paddingLeft: 60}}>
      <div style={{textAlign: 'center', fontFamily: 'Pretendard', fontWeight: 900, color: '#fff', fontSize: size, lineHeight: 1.22, letterSpacing: -2,
        WebkitTextStroke: '3px rgba(0,0,0,0.85)', paintOrder: 'stroke fill', textShadow: '0 6px 24px rgba(0,0,0,0.55)',
        opacity: s, transform: `translateY(${interpolate(s, [0, 1], [28, 0])}px) scale(${interpolate(s, [0, 1], [0.96, 1])})`}}>
        {c.text.map((l, i) => <div key={i} style={{fontSize: fitSize(l, size), whiteSpace: 'nowrap'}}>{line(l)}</div>)}
      </div>
    </AbsoluteFill>
  );
};

// 한 줄이 화면 안(약 920px)에 들어가도록 글자 크기 자동 조절 — 한글 1자≈1em, 공백·기호≈0.35em
const fitSize = (s: string, base: number, maxW = 920) => {
  const plain = s.replace(/[\[\]]/g, '');
  let em = 0;
  for (const ch of plain) em += /[\s·,.→?!]/.test(ch) ? 0.35 : /[A-Za-z0-9]/.test(ch) ? 0.6 : 1.0;
  return Math.min(base, Math.floor(maxW / Math.max(em, 1)));
};

const TitleCard: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 13, stiffness: 180}});
  return (
    <AbsoluteFill>
      <Img src={staticFile('ds02/clean/t04.png')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.1)', filter: 'brightness(0.38) blur(2px)'}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '0 40px'}}>
        <div style={{textAlign: 'center', fontFamily: 'Pretendard', fontWeight: 900, color: '#fff', lineHeight: 1.12, letterSpacing: -4,
          WebkitTextStroke: '5px rgba(0,0,0,0.9)', paintOrder: 'stroke fill', textShadow: '0 10px 36px rgba(0,0,0,0.7)',
          transform: `scale(${interpolate(s, [0, 1], [0.86, 1])})`, opacity: s}}>
          <div style={{fontSize: 130}}>한방병원</div>
          <div style={{fontSize: 90, color: YELLOW}}>vs</div>
          <div style={{fontSize: 130}}>한의원</div>
          <div style={{fontSize: 140, color: YELLOW, marginTop: 10}}>뭐가 다를까?</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const TopLogo: React.FC = () => (
  <div style={{position: 'absolute', right: 28, top: 34, padding: '12px 20px', borderRadius: 36, background: 'rgba(255,255,255,0.92)', boxShadow: '0 4px 14px rgba(0,0,0,0.18)'}}>
    <Img src={staticFile('ds01kr/logo.svg')} style={{width: 230, display: 'block'}} />
  </div>
);

const LogoEnd: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 16], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{background: '#FAF7F0'}}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 34, opacity: a}}>
        <Img src={staticFile('ds01kr/logo.svg')} style={{width: 680, transform: `translateY(${(1 - a) * 20}px)`}} />
        <div style={{fontFamily: 'Pretendard', fontWeight: 700, fontSize: 42, color: '#2A5D44'}}>양산 · 대운산 자락 암재활 한방병원</div>
        <div style={{position: 'absolute', bottom: 360, left: 110, right: 170, textAlign: 'center', fontFamily: 'Pretendard', fontWeight: 500, fontSize: 26, lineHeight: 1.5, color: '#4A4F4B'}}>
          일반 정보이며 진료 상담이 아닙니다. 진료 방법은 담당 의료진과 상의하세요.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const DS02: React.FC = () => {
  const f = useCurrentFrame();
  const speak = 0.11;
  const musicVol = interpolate(
    f,
    [0, S(0.4), S(TITLE_LEN), S(TITLE_LEN + 0.4), S(LOGO_FROM - 0.3), S(LOGO_FROM + 0.3), S(TOTAL - 0.8), S(TOTAL)],
    [0, 0.3, 0.3, speak, speak, 0.3, 0.3, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Sequence from={0} durationInFrames={S(TITLE_LEN) + 8}><TitleCard /></Sequence>
      {MAIN.map((sh, i) => (
        <Sequence key={`m${i}`} from={S(MAIN_OFF + sh.from)} durationInFrames={S(sh.to - sh.from) + 8}><Clip shot={sh} /></Sequence>
      ))}
      {INTRO.map((sh, i) => (
        <Sequence key={`i${i}`} from={S(INTRO_FROM + sh.from)} durationInFrames={S(sh.to - sh.from) + 8}><Clip shot={sh} /></Sequence>
      ))}
      {MAIN_CAPS.map((c, i) => (
        <Sequence key={`mc${i}`} from={S(MAIN_OFF + c.from)} durationInFrames={S(c.to - c.from)}><Caption c={c} /></Sequence>
      ))}
      {INTRO_CAPS.map((c, i) => (
        <Sequence key={`ic${i}`} from={S(INTRO_VOICE + c.from)} durationInFrames={S(c.to - c.from)}><Caption c={c} size={80} /></Sequence>
      ))}
      {/* 모션그래픽 */}
      <Sequence from={S(MAIN_OFF + 4.2)} durationInFrames={S(4.5)}><MgLabel text="둘 다 한의사가 진료" /></Sequence>
      <Sequence from={S(MAIN_OFF + 9.0)} durationInFrames={S(4.5)}><MgCompare step={1} /></Sequence>
      <Sequence from={S(MAIN_OFF + 13.5)} durationInFrames={S(6.7)}><MgCompare step={2} /></Sequence>
      <Sequence from={S(MAIN_OFF + 20.5)} durationInFrames={S(6.0)}><MgLabel text="통원이 힘들 땐 → 입원" tone="dark" icon="none" /></Sequence>
      <Sequence from={S(MAIN_OFF + 26.7)} durationInFrames={S(4.7)}><MgLabel text="지금 상태에 맞게 상의" /></Sequence>
      <Sequence from={S(INTRO_FROM + 0.1)} durationInFrames={S(2.3)}><MgPin /></Sequence>
      <Sequence from={S(TITLE_LEN - 0.25)} durationInFrames={S(0.5)}><LightSweep len={S(0.5)} /></Sequence>
      <Sequence from={S(INTRO_FROM - 0.25)} durationInFrames={S(0.5)}><LightSweep len={S(0.5)} /></Sequence>
      <Sequence from={S(LOGO_FROM - 0.25)} durationInFrames={S(0.5)}><LightSweep len={S(0.5)} /></Sequence>
      <Sequence from={0} durationInFrames={S(LOGO_FROM)}><TopLogo /></Sequence>
      <Sequence from={S(LOGO_FROM)} durationInFrames={S(LOGO_LEN)}><LogoEnd /></Sequence>
      <Sequence from={S(MAIN_OFF)}><Audio src={staticFile('ds02/narration_trim.mp3')} /></Sequence>
      <Sequence from={S(INTRO_VOICE)}><Audio src={staticFile('ds02/intro_final.mp3')} /></Sequence>
      <Audio src={staticFile('ds01kr/music.mp3')} volume={() => musicVol} />
    </AbsoluteFill>
  );
};
