import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {MgMostlyOk, MgMealFirst, MgProtein, MgStamp, MgQuestion, MgConsult, MgPin, LightSweep} from './mg';

// DS01 「암 환자, 먹으면 안 되는 음식이 따로 있을까요?」 저화질 초안 v3
// 구성: ① 시작 썸네일 제목(1.5초) ② 본편(한국 어르신·한식 장면, 가운데 자막) ③ 돌담한방병원 소개(병원 사진 6장 + 소개 내레이션) ④ 로고
// 드리미나 이미지는 위쪽 110px을 잘라 'AI' 표시 제거(clean/)

export const FPS = 30;
const S = (t: number) => Math.round(t * FPS);
const YELLOW = '#FFD84A';

const TITLE_LEN = 1.5; // ① 썸네일 제목
const MAIN_OFF = TITLE_LEN; // ② 본편 시작(내레이션 0초 = 이 시각)
const MAIN_END = MAIN_OFF + 32.6; // 본편 내레이션 끝
const INTRO_FROM = MAIN_END + 0.3; // ③ 소개 시작
const INTRO_VOICE = INTRO_FROM + 0.2;
const INTRO_LEN = 15.0;
const LOGO_FROM = INTRO_FROM + INTRO_LEN; // ④ 로고
const LOGO_LEN = 3.0;
export const TOTAL = LOGO_FROM + LOGO_LEN;
export const DURATION = S(TOTAL);

type Move = 'in' | 'out' | 'left' | 'right' | 'up';
type Shot = {src: string; from: number; to: number; move?: Move; video?: boolean; startAt?: number};

// 본편(시간은 본편 내레이션 기준, MAIN_OFF 더해서 배치)
const MAIN: Shot[] = [
  {src: 'clean/s01.png', from: 0.0, to: 4.1, move: 'in'},
  {src: 'clean/s02.png', from: 4.1, to: 6.8, move: 'up'},
  {src: 'clean/c3_dreamina.mp4', from: 6.8, to: 9.2, video: true, startAt: 0.3},
  {src: 'clean/s04.png', from: 9.2, to: 13.3, move: 'right'},
  {src: 'clean/s05.png', from: 13.3, to: 15.5, move: 'in'},
  {src: 'clean/s06.png', from: 15.5, to: 17.7, move: 'left'},
  {src: 'clean/s07.png', from: 17.7, to: 20.4, move: 'in'},
  {src: 'clean/s08.png', from: 20.4, to: 23.0, move: 'out'},
  {src: 'clean/s09.png', from: 23.0, to: 26.0, move: 'in'},
  {src: 'clean/s10.png', from: 26.0, to: 29.0, move: 'right'},
  {src: 'clean/s11.png', from: 29.0, to: 32.9, move: 'in'},
];
const MAIN_CAPS: Cap[] = [
  {text: ['암 환자,', '먹으면 안 되는 음식', '[있을까?]'], from: 0.0, to: 4.1},
  {text: ['정해진 [금지 음식]은', '거의 없습니다'], from: 4.1, to: 9.2},
  {text: ['치료 중엔', '[잘 먹는 것]이 먼저'], from: 9.2, to: 13.3},
  {text: ['단백질·열량 골고루', '[조금씩 자주]'], from: 13.3, to: 17.7},
  {text: ['면역 떨어진 시기엔', '[익히지 않은 음식]', '피하기'], from: 17.7, to: 26.0},
  {text: ['즙·건강식품은', '먼저 [의료진과 상의]'], from: 26.0, to: 32.6},
];

// 소개(시간은 INTRO_FROM 기준) — 돌담한방병원 홈페이지 사진
const INTRO: Shot[] = [
  {src: 'doldam/hm-forest-overview-2400.jpg', from: 0.0, to: 2.5, move: 'right'},
  {src: 'doldam/hm-exterior-front-2400.jpg', from: 2.5, to: 5.0, move: 'in'},
  {src: 'doldam/hm-entrance-stone-1400.jpg', from: 5.0, to: 7.5, move: 'left'},
  {src: 'doldam/room-ward-mountain-1400.jpg', from: 7.5, to: 10.0, move: 'in'},
  {src: 'doldam/meal-01-1400.jpg', from: 10.0, to: 12.5, move: 'out'},
  {src: 'doldam/hm-forest-stairs-1400.jpg', from: 12.5, to: 15.0, move: 'up'},
];
// 소개 자막(시간은 소개 내레이션 기준, INTRO_VOICE 더해서 배치)
const INTRO_CAPS: Cap[] = [
  {text: ['경남 양산 · 대운산 자락', '[돌담한방병원]'], from: 0.0, to: 4.4},
  {text: ['수술·항암·방사선 치료는', '다니시던 병원에서 [그대로]'], from: 4.4, to: 9.3},
  {text: ['그 사이 식사·체력·통증 관리', '[곁에서 함께] 돕습니다'], from: 9.3, to: 14.6},
];

type Cap = {text: string[]; from: number; to: number};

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
      {shot.video ? (
        <OffthreadVideo src={staticFile(`ds01kr/${shot.src}`)} startFrom={S(shot.startAt ?? 0)} muted style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1 + 0.05 * p})`}} />
      ) : (
        <Img src={staticFile(`ds01kr/${shot.src}`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: kb(shot.move ?? 'in', p)}} />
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
        {c.text.map((l, i) => <div key={i}>{line(l)}</div>)}
      </div>
    </AbsoluteFill>
  );
};

// ① 시작 썸네일 제목
const TitleCard: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 13, stiffness: 180}});
  return (
    <AbsoluteFill>
      <Img src={staticFile('ds01kr/clean/s01.png')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.1)', filter: 'brightness(0.38) blur(2px)'}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: '0 40px'}}>
        <div style={{textAlign: 'center', fontFamily: 'Pretendard', fontWeight: 900, color: '#fff', lineHeight: 1.12, letterSpacing: -4,
          WebkitTextStroke: '5px rgba(0,0,0,0.9)', paintOrder: 'stroke fill', textShadow: '0 10px 36px rgba(0,0,0,0.7)',
          transform: `scale(${interpolate(s, [0, 1], [0.86, 1])})`, opacity: s}}>
          <div style={{fontSize: 120}}>암 환자,</div>
          <div style={{fontSize: 126}}>먹으면 안 되는</div>
          <div style={{fontSize: 126}}>음식</div>
          <div style={{fontSize: 150, color: YELLOW}}>따로 있을까?</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// 오른쪽 위 끝 로고
const TopLogo: React.FC = () => (
  <div style={{position: 'absolute', right: 28, top: 34, padding: '12px 20px', borderRadius: 36, background: 'rgba(255,255,255,0.92)', boxShadow: '0 4px 14px rgba(0,0,0,0.18)'}}>
    <Img src={staticFile('ds01kr/logo.svg')} style={{width: 230, display: 'block'}} />
  </div>
);

// ④ 로고 마무리
const LogoEnd: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 16], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{background: '#FAF7F0'}}>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 34, opacity: a}}>
        <Img src={staticFile('ds01kr/logo.svg')} style={{width: 680, transform: `translateY(${(1 - a) * 20}px)`}} />
        <div style={{fontFamily: 'Pretendard', fontWeight: 700, fontSize: 42, color: '#2A5D44'}}>양산 · 대운산 자락 암재활 한방병원</div>
        <div style={{position: 'absolute', bottom: 360, left: 110, right: 170, textAlign: 'center', fontFamily: 'Pretendard', fontWeight: 500, fontSize: 26, lineHeight: 1.5, color: '#4A4F4B'}}>
          일반 정보이며 진료 상담이 아닙니다. 몸 상태는 사람마다 다르니 식사는 담당 의료진과 상의하세요.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const DS01Kr: React.FC = () => {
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
      <Sequence from={0} durationInFrames={S(TITLE_LEN)}><TitleCard /></Sequence>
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
      {/* 모션그래픽(본편 시간 + MAIN_OFF) */}
      <Sequence from={S(MAIN_OFF + 4.3)} durationInFrames={S(4.8)}><MgMostlyOk /></Sequence>
      <Sequence from={S(MAIN_OFF + 9.3)} durationInFrames={S(3.9)}><MgMealFirst /></Sequence>
      <Sequence from={S(MAIN_OFF + 13.4)} durationInFrames={S(4.2)}><MgProtein /></Sequence>
      <Sequence from={S(MAIN_OFF + 17.9)} durationInFrames={S(2.4)}><MgStamp kind="raw" /></Sequence>
      <Sequence from={S(MAIN_OFF + 20.5)} durationInFrames={S(2.4)}><MgStamp kind="raw" /></Sequence>
      <Sequence from={S(MAIN_OFF + 23.1)} durationInFrames={S(2.8)}><MgStamp kind="cooked" /></Sequence>
      <Sequence from={S(MAIN_OFF + 26.1)} durationInFrames={S(2.8)}><MgQuestion /></Sequence>
      <Sequence from={S(MAIN_OFF + 29.1)} durationInFrames={S(3.6)}><MgConsult /></Sequence>
      <Sequence from={S(INTRO_FROM + 0.1)} durationInFrames={S(2.3)}><MgPin /></Sequence>
      {/* 구간 전환 빛 */}
      <Sequence from={S(TITLE_LEN - 0.25)} durationInFrames={S(0.5)}><LightSweep len={S(0.5)} /></Sequence>
      <Sequence from={S(INTRO_FROM - 0.25)} durationInFrames={S(0.5)}><LightSweep len={S(0.5)} /></Sequence>
      <Sequence from={S(LOGO_FROM - 0.25)} durationInFrames={S(0.5)}><LightSweep len={S(0.5)} /></Sequence>
      <Sequence from={0} durationInFrames={S(LOGO_FROM)}><TopLogo /></Sequence>
      <Sequence from={S(LOGO_FROM)} durationInFrames={S(LOGO_LEN)}><LogoEnd /></Sequence>
      <Sequence from={S(MAIN_OFF)}><Audio src={staticFile('ds01kr/narration_trim.mp3')} /></Sequence>
      <Sequence from={S(INTRO_VOICE)}><Audio src={staticFile('ds01kr/intro_trim.mp3')} /></Sequence>
      <Audio src={staticFile('ds01kr/music.mp3')} volume={() => musicVol} />
    </AbsoluteFill>
  );
};
