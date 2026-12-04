import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

// DS01 「암 환자, 먹으면 안 되는 음식이 따로 있을까요?」 저화질 초안
// 형식 v3: 내레이션 + 실사 B롤(무료 소재·드리미나) + 가운데 자막 + 끝 로고
// 시간(초)은 임시 내레이션(Daniel) WhisperX 문장 시작 시각 기준

export const FPS = 30;
const S = (t: number) => Math.round(t * FPS);

type Shot = {src: string; from: number; to: number; startAt?: number; vertical?: boolean; pos?: string};
const SHOTS: Shot[] = [
  {src: 'c1_10421.mp4', from: 0.0, to: 2.0, startAt: 2},
  {src: 'c1_41235.mp4', from: 2.0, to: 4.1, startAt: 4, vertical: true},
  {src: 'c2_21338.mp4', from: 4.1, to: 6.6, startAt: 3.5},
  {src: 'c1_10431.mp4', from: 6.6, to: 9.2, startAt: 3},
  {src: 'c3_dreamina.mp4', from: 9.2, to: 13.3, startAt: 0.3, vertical: true},
  {src: 'c4_49371.mp4', from: 13.3, to: 15.5, startAt: 4},
  {src: 'c4_43925.mp4', from: 15.5, to: 17.7, startAt: 6},
  {src: 'c5_32518.mp4', from: 17.7, to: 20.0, startAt: 3},
  {src: 'c5_43011.mp4', from: 20.0, to: 22.3, startAt: 4.0},
  {src: 'c5_46663.mp4', from: 22.3, to: 26.0, startAt: 3},
  {src: 'c6_901.mp4', from: 26.0, to: 28.2, startAt: 0.5, pos: '28% 50%'},
  {src: 'c6_20509.mp4', from: 28.2, to: 30.2, startAt: 6, pos: '72% 50%'},
  {src: 'c6_17540.mp4', from: 30.2, to: 32.8, startAt: 4},
];

// 가운데 자막: [ ] 안은 노랑 강조
const CAPS: {text: string[]; from: number; to: number; big?: boolean}[] = [
  {text: ['암 환자,', '먹으면 안 되는 음식', '[있을까?]'], from: 0.0, to: 4.1, big: true},
  {text: ['정해진 [금지 음식]은', '거의 없습니다'], from: 4.1, to: 9.2},
  {text: ['치료 중엔', '[잘 먹는 것]이 먼저'], from: 9.2, to: 13.3},
  {text: ['단백질·열량 골고루', '[조금씩 자주]'], from: 13.3, to: 17.7},
  {text: ['면역 떨어진 시기엔', '[익히지 않은 음식]', '피하기'], from: 17.7, to: 26.0},
  {text: ['즙·건강식품은', '먼저 [의료진과 상의]'], from: 26.0, to: 32.6},
];

export const END_FROM = 32.8;
export const TOTAL = 36.5;
export const DURATION = S(TOTAL);

const YELLOW = '#FFD84A';
const line = (s: string) =>
  s.split(/(\[[^\]]+\])/).map((p, i) => (p.startsWith('[') ? <span key={i} style={{color: YELLOW}}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>));

const Clip: React.FC<{shot: Shot}> = ({shot}) => {
  const f = useCurrentFrame();
  const len = S(shot.to - shot.from);
  const z = interpolate(f, [0, len], [1.0, 1.06]); // 천천히 확대
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <OffthreadVideo src={staticFile(`ds01food/${shot.src}`)} startFrom={S(shot.startAt ?? 0)} muted
        style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: shot.pos ?? '50% 50%', transform: `scale(${z})`}} />
      {/* 자막 가독용 가운데 어둡게 */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 40% at 50% 50%, rgba(0,0,0,0.42), rgba(0,0,0,0.08) 70%)'}} />
    </AbsoluteFill>
  );
};

const Caption: React.FC<{c: (typeof CAPS)[number]}> = ({c}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 15, stiffness: 160}});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingRight: 60, paddingLeft: 60}}>
      <div style={{textAlign: 'center', fontFamily: 'Pretendard', fontWeight: 900, color: '#fff', fontSize: c.big ? 96 : 82, lineHeight: 1.22, letterSpacing: -2,
        WebkitTextStroke: '3px rgba(0,0,0,0.85)', paintOrder: 'stroke fill', textShadow: '0 6px 24px rgba(0,0,0,0.55)',
        opacity: s, transform: `translateY(${interpolate(s, [0, 1], [28, 0])}px) scale(${interpolate(s, [0, 1], [0.96, 1])})`}}>
        {c.text.map((l, i) => <div key={i}>{line(l)}</div>)}
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 18], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const z = interpolate(f, [0, S(TOTAL - END_FROM)], [1.04, 1.0]);
  return (
    <AbsoluteFill>
      <Img src={staticFile('rest/rest01.png')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(6px) brightness(1.08)', transform: `scale(${z})`}} />
      <AbsoluteFill style={{background: `rgba(250,247,240,${0.78 * a})`}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 34, opacity: a}}>
        <Img src={staticFile('ds01food/logo.svg')} style={{width: 640, transform: `translateY(${(1 - a) * 20}px)`}} />
        <div style={{fontFamily: 'Pretendard', fontWeight: 700, fontSize: 40, color: '#2A5D44'}}>양산 · 대운산 자락 암재활 한방병원</div>
        <div style={{position: 'absolute', bottom: 360, left: 110, right: 170, textAlign: 'center', fontFamily: 'Pretendard', fontWeight: 500, fontSize: 26, lineHeight: 1.5, color: '#4A4F4B'}}>
          일반 정보이며 진료 상담이 아닙니다. 몸 상태는 사람마다 다르니 식사는 담당 의료진과 상의하세요. · AI 음성
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const DS01Food: React.FC = () => {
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
      <Sequence from={S(END_FROM)} durationInFrames={S(TOTAL - END_FROM)}>
        <EndCard />
      </Sequence>
      <Audio src={staticFile('ds01food/narration.mp3')} />
      <Audio src={staticFile('ds01food/music.mp3')} volume={() => musicVol} />
    </AbsoluteFill>
  );
};
