import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

// DS01 「암 환자, 먹으면 안 되는 음식이 따로 있을까요?」 저화질 초안 v2 — 한국 어르신·한식 장면(드리미나)
// 시간(초)은 임시 내레이션 문장 시작 시각(WhisperX) 기준

export const FPS = 30;
const S = (t: number) => Math.round(t * FPS);

type Move = 'in' | 'out' | 'left' | 'right' | 'up';
type Shot = {src: string; from: number; to: number; move?: Move; video?: boolean; startAt?: number};
const SHOTS: Shot[] = [
  {src: 's01.png', from: 0.0, to: 4.1, move: 'in'},
  {src: 's02.png', from: 4.1, to: 6.8, move: 'up'},
  {src: 'c3_dreamina.mp4', from: 6.8, to: 9.2, video: true, startAt: 0.3},
  {src: 's04.png', from: 9.2, to: 13.3, move: 'right'},
  {src: 's05.png', from: 13.3, to: 15.5, move: 'in'},
  {src: 's06.png', from: 15.5, to: 17.7, move: 'left'},
  {src: 's07.png', from: 17.7, to: 20.4, move: 'in'},
  {src: 's08.png', from: 20.4, to: 23.0, move: 'out'},
  {src: 's09.png', from: 23.0, to: 26.0, move: 'in'},
  {src: 's10.png', from: 26.0, to: 29.0, move: 'right'},
  {src: 's11.png', from: 29.0, to: 32.8, move: 'in'},
];

const CAPS: {text: string[]; from: number; to: number; big?: boolean}[] = [
  {text: ['암 환자,', '먹으면 안 되는 음식', '[있을까?]'], from: 0.0, to: 4.1, big: true},
  {text: ['정해진 [금지 음식]은', '거의 없습니다'], from: 4.1, to: 9.2},
  {text: ['치료 중엔', '[잘 먹는 것]이 먼저'], from: 9.2, to: 13.3},
  {text: ['단백질·열량 골고루', '[조금씩 자주]'], from: 13.3, to: 17.7},
  {text: ['면역 떨어진 시기엔', '[익히지 않은 음식]', '피하기'], from: 17.7, to: 26.0},
  {text: ['즙·건강식품은', '먼저 [의료진과 상의]'], from: 26.0, to: 32.6},
];

export const END_FROM = 32.8;
export const TOTAL = 36.6;
export const DURATION = S(TOTAL);
const YELLOW = '#FFD84A';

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
  const fadeIn = interpolate(f, [0, 5], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden', opacity: fadeIn}}>
      {shot.video ? (
        <OffthreadVideo src={staticFile(`ds01kr/${shot.src}`)} startFrom={S(shot.startAt ?? 0)} muted style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1 + 0.05 * p})`}} />
      ) : (
        <Img src={staticFile(`ds01kr/${shot.src}`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: kb(shot.move ?? 'in', p)}} />
      )}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 95% 38% at 50% 50%, rgba(0,0,0,0.45), rgba(0,0,0,0.06) 72%)'}} />
    </AbsoluteFill>
  );
};

const Caption: React.FC<{c: (typeof CAPS)[number]}> = ({c}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 15, stiffness: 160}});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingRight: 70, paddingLeft: 60}}>
      <div style={{textAlign: 'center', fontFamily: 'Pretendard', fontWeight: 900, color: '#fff', fontSize: c.big ? 98 : 86, lineHeight: 1.22, letterSpacing: -2,
        WebkitTextStroke: '3px rgba(0,0,0,0.85)', paintOrder: 'stroke fill', textShadow: '0 6px 24px rgba(0,0,0,0.55)',
        opacity: s, transform: `translateY(${interpolate(s, [0, 1], [28, 0])}px) scale(${interpolate(s, [0, 1], [0.96, 1])})`}}>
        {c.text.map((l, i) => <div key={i}>{line(l)}</div>)}
      </div>
    </AbsoluteFill>
  );
};

// 왼쪽 위 질문(첫 질문 자막이 끝나면 위로 올라와 끝까지 유지)
const TopQuestion: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 18, stiffness: 120}});
  return (
    <div style={{position: 'absolute', left: 44, top: 250, maxWidth: 640, padding: '18px 26px', borderRadius: 26, background: 'rgba(0,0,0,0.55)',
      opacity: s, transform: `translateY(${interpolate(s, [0, 1], [60, 0])}px)`,
      fontFamily: 'Pretendard', fontWeight: 800, fontSize: 48, lineHeight: 1.28, letterSpacing: -1.5, color: '#fff', whiteSpace: 'nowrap'}}>
      <div>암 환자,</div>
      <div>먹으면 안 되는 음식이</div>
      <div><span style={{color: YELLOW}}>따로 있을까요?</span></div>
    </div>
  );
};

// 오른쪽 위 로고(흰 알약 바탕)
const TopLogo: React.FC = () => (
  <div style={{position: 'absolute', right: 40, top: 258, padding: '14px 22px', borderRadius: 40, background: 'rgba(255,255,255,0.9)', boxShadow: '0 4px 16px rgba(0,0,0,0.18)'}}>
    <Img src={staticFile('ds01kr/logo.svg')} style={{width: 250, display: 'block'}} />
  </div>
);

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [12, 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const z = interpolate(f, [0, S(TOTAL - END_FROM)], [1.0, 1.06]);
  return (
    <AbsoluteFill>
      <Img src={staticFile('ds01kr/s12.png')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`, filter: `blur(${4 * a}px)`}} />
      <AbsoluteFill style={{background: `rgba(250,247,240,${0.8 * a})`}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 34, opacity: a}}>
        <Img src={staticFile('ds01kr/logo.svg')} style={{width: 660, transform: `translateY(${(1 - a) * 20}px)`}} />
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
  const musicVol = interpolate(f, [0, S(1), S(END_FROM), S(END_FROM + 0.5), S(TOTAL - 1), S(TOTAL)], [0, 0.12, 0.12, 0.28, 0.28, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {SHOTS.map((sh, i) => (
        <Sequence key={i} from={S(sh.from)} durationInFrames={S(sh.to - sh.from)}>
          <Clip shot={sh} />
        </Sequence>
      ))}
      {CAPS.map((c, i) => (
        <Sequence key={`c${i}`} from={S(c.from)} durationInFrames={S(c.to - c.from)}>
          <Caption c={c} />
        </Sequence>
      ))}
      <Sequence from={S(4.0)} durationInFrames={S(END_FROM - 4.0)}>
        <TopQuestion />
      </Sequence>
      <Sequence from={0} durationInFrames={S(END_FROM)}>
        <TopLogo />
      </Sequence>
      <Sequence from={S(END_FROM)} durationInFrames={S(TOTAL - END_FROM)}>
        <EndCard />
      </Sequence>
      <Audio src={staticFile('ds01kr/narration_trim.mp3')} />
      <Audio src={staticFile('ds01kr/music.mp3')} volume={() => musicVol} />
    </AbsoluteFill>
  );
};
