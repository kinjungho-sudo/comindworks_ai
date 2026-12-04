import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, FONT} from '../brand/tokens';
import {TopQuestion, Stage, Caption3, BottomName, Paper, F3} from '../format/Frame3';

// DS01 콘티 v2 — episodes/DS01-항암중쉬기/script-v2.md 와 같은 컷·시간(초)
export const DS01_CUTS = [
  {id: 1, start: 0.0, end: 4.5, caption: '많이들 궁금해하시는 질문'},
  {id: 2, start: 4.5, end: 7.0, caption: '[꼭 그렇지는] 않습니다'},
  {id: 3, start: 7.0, end: 13.0, caption: '괜찮은 날엔 [몇 분 걷기]부터'},
  {id: 4, start: 13.0, end: 17.5, caption: '숨참·어지러움 → [바로 멈추고 쉬기]'},
  {id: 5, start: 17.5, end: 26.5, caption: '이런 날은 쉬고 [병원에 먼저] 알리기'},
  {id: 6, start: 26.5, end: 32.5, caption: '얼마나·어떻게는 [담당 의료진과] 상의'},
  {id: 7, start: 32.5, end: 36.0, caption: ''},
];
export const DS01_FPS = 30;
export const DS01_DURATION = Math.round(36.0 * DS01_FPS);

const ease = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});

// 컷 1·2: 하루 24칸
const DayGrid: React.FC<{lf: number; cut: number}> = ({lf, cut}) => {
  const filled = cut === 1 ? Math.floor(ease(lf, 6, 90, 0, 20)) : 20;
  const moveOn = cut === 2 ? Math.floor(ease(lf, 8, 40, 0, 3.99)) : 0;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 30, flexDirection: 'column'}}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 108px)', gap: 18}}>
        {Array.from({length: 24}).map((_, i) => {
          const isMove = cut === 2 && i >= 17 && i < 17 + moveOn;
          const on = i < filled;
          return <div key={i} style={{height: 108, borderRadius: 28, background: isMove ? C.gold : on ? C.green : C.paper, boxShadow: on || isMove ? 'none' : `inset 0 0 0 4px ${C.greenTint}`, transform: isMove ? 'scale(1.06)' : undefined}} />;
        })}
      </div>
      <div style={{display: 'flex', gap: 40, fontFamily: FONT.sans, fontWeight: 600, fontSize: 32, color: C.inkSoft}}>
        <span><span style={{display: 'inline-block', width: 26, height: 26, borderRadius: 8, background: C.green, marginRight: 10, verticalAlign: -3}} />누워 있는 시간</span>
        {cut === 2 && <span><span style={{display: 'inline-block', width: 26, height: 26, borderRadius: 8, background: C.gold, marginRight: 10, verticalAlign: -3}} />움직이는 시간</span>}
      </div>
    </AbsoluteFill>
  );
};

// 컷 3·4: 집 평면도 + 점선 경로
const PATH = 'M 210 470 L 210 330 L 470 330 L 470 190 L 760 190';
const PATH_LEN = 140 + 260 + 140 + 290;
const FloorPlan: React.FC<{lf: number; cut: number}> = ({lf, cut}) => {
  const drawn = cut === 3 ? ease(lf, 10, 120) : 1;
  const stopAt = 0.62;
  const shown = cut === 4 ? stopAt : drawn;
  const stopS = cut === 4 ? ease(lf, 12, 30) : 0;
  const chairS = cut === 4 ? ease(lf, 50, 70) : 0;
  // 경로 위 현재 위치(멈춤 지점)
  const pt = (t: number) => {
    let d = t * PATH_LEN;
    const segs = [[210, 470, 210, 330], [210, 330, 470, 330], [470, 330, 470, 190], [470, 190, 760, 190]];
    for (const [x1, y1, x2, y2] of segs) {
      const L = Math.hypot(x2 - x1, y2 - y1);
      if (d <= L) return [x1 + ((x2 - x1) * d) / L, y1 + ((y2 - y1) * d) / L];
      d -= L;
    }
    return [760, 190];
  };
  const [px, py] = pt(shown);
  return (
    <AbsoluteFill>
      <svg width="984" height="680" viewBox="0 0 984 680">
        {/* 방 칸 */}
        <g fill={C.paper} stroke={C.line} strokeWidth="6">
          <rect x="90" y="370" width="250" height="200" rx="18" />
          <rect x="340" y="250" width="270" height="320" rx="18" />
          <rect x="610" y="110" width="290" height="180" rx="18" />
        </g>
        <g fontFamily="Pretendard" fontWeight="700" fontSize="30" fill={C.inkSoft}>
          <text x="120" y="420">방</text><text x="370" y="300">거실</text><text x="640" y="160">복도</text>
        </g>
        <path d={PATH} stroke={C.gold} strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray="2 26" strokeDashoffset={0}
          style={{strokeDasharray: `2 26`}} pathLength={PATH_LEN} opacity={0.35} />
        <path d={PATH} stroke={C.green} strokeWidth="12" fill="none" strokeLinecap="round" pathLength={PATH_LEN}
          strokeDasharray={`${shown * PATH_LEN} ${PATH_LEN}`} />
        <circle cx={px} cy={py} r="24" fill={cut === 4 ? C.rest : C.green} />
        {cut === 4 && (
          <g opacity={stopS} transform={`translate(${px + 40} ${py - 110})`}>
            <rect width="190" height="80" rx="40" fill={C.rest} />
            <text x="95" y="53" textAnchor="middle" fontFamily="Pretendard" fontWeight="800" fontSize="38" fill={C.paper}>잠깐 멈춤</text>
          </g>
        )}
        {cut === 4 && (
          <g opacity={chairS} transform={`translate(680 360) scale(${0.85 + 0.15 * chairS})`}>
            <rect x="-30" y="-30" width="230" height="250" rx="30" fill={C.paper} />
            <rect x="30" y="0" width="22" height="110" rx="8" fill={C.green} />
            <rect x="30" y="62" width="110" height="22" rx="8" fill={C.green} />
            <rect x="118" y="62" width="22" height="60" rx="8" fill={C.green} />
            <rect x="30" y="62" width="22" height="60" rx="8" fill={C.green} />
            <text x="85" y="180" textAnchor="middle" fontFamily="Pretendard" fontWeight="800" fontSize="34" fill={C.green}>앉아서 쉬기</text>
          </g>
        )}
      </svg>
      {cut === 3 && (
        <div style={{position: 'absolute', right: 56, bottom: 44, display: 'flex', alignItems: 'center', gap: 16, background: C.paper, borderRadius: 30, padding: '16px 26px', opacity: ease(lf, 60, 80)}}>
          <svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="24" fill="none" stroke={C.green} strokeWidth="6" /><path d="M28 14 V28 L38 34" stroke={C.green} strokeWidth="6" fill="none" strokeLinecap="round" /></svg>
          <span style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 40, color: C.green}}>몇 분부터</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// 컷 5: 신호 3개 + 연락 카드
const Signals: React.FC<{lf: number}> = ({lf}) => {
  const items = ['열이 날 때', '몹시 기운이 없을 때', '평소와 다른 통증'];
  const onAt = [12, 60, 108];
  const phoneS = ease(lf, 170, 195);
  return (
    <AbsoluteFill style={{padding: '50px 54px', gap: 24, display: 'flex', flexDirection: 'column'}}>
      {items.map((it, i) => {
        const s = ease(lf, onAt[i], onAt[i] + 8);
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 30, padding: '26px 32px', borderRadius: 32, background: s > 0.5 ? C.paper : 'transparent', border: `4px solid ${s > 0.5 ? 'transparent' : C.line}`}}>
            <div style={{width: 84, height: 84, borderRadius: 42, flex: 'none', background: s > 0.5 ? C.rest : C.greenTint, transform: `scale(${0.92 + 0.08 * s})`, boxShadow: s > 0.5 ? `0 0 0 ${14 * s}px ${C.rest}33` : 'none'}} />
            <div style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 52, color: s > 0.5 ? C.ink : C.inkSoft}}>{it}</div>
          </div>
        );
      })}
      <div style={{marginTop: 10, display: 'flex', alignItems: 'center', gap: 24, padding: '24px 32px', borderRadius: 32, background: C.green, opacity: phoneS, transform: `translateY(${(1 - phoneS) * 30}px)`}}>
        <svg width="64" height="64" viewBox="0 0 64 64"><path d="M18 8 h10 l4 14 -7 5 a34 34 0 0 0 14 14 l5 -7 14 4 v10 a6 6 0 0 1 -6 6 A46 46 0 0 1 12 14 a6 6 0 0 1 6 -6 z" fill={C.paper} /></svg>
        <div style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 48, color: C.paper}}>치료받는 병원에 먼저</div>
      </div>
    </AbsoluteFill>
  );
};

// 컷 6: 숲길 쉼 컷
const Rest: React.FC<{lf: number; len: number}> = ({lf, len}) => (
  <AbsoluteFill>
    <Img src={staticFile('rest/rest01.png')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(lf, [0, len], [1.0, 1.07])})`}} />
  </AbsoluteFill>
);

// 컷 7: 끝 카드(무대 자리 전체)
const End: React.FC<{lf: number}> = ({lf}) => {
  const s = ease(lf, 0, 18);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 24, opacity: s}}>
      <svg width="220" height="40" viewBox="0 0 220 40"><path d="M6 28 C 60 8, 150 36, 214 12" stroke={C.gold} strokeWidth="6" fill="none" strokeLinecap="round" /></svg>
      <div style={{fontFamily: FONT.serif, fontWeight: 800, fontSize: 84, color: C.green, letterSpacing: -2}}>양산 돌담한방병원</div>
      <div style={{fontFamily: FONT.sans, fontWeight: 600, fontSize: 36, color: C.inkSoft}}>대운산 자락 암재활 한방병원</div>
      <div style={{marginTop: 20, fontFamily: FONT.sans, fontWeight: 700, fontSize: 42, color: C.ink, background: C.goldLight, padding: '12px 30px', borderRadius: 50}}>자세한 내용은 설명란 글에서</div>
      <div style={{marginTop: 30, width: 760, textAlign: 'center', fontFamily: FONT.sans, fontWeight: 500, fontSize: 26, lineHeight: 1.55, color: C.inkSoft}}>
        일반 정보이며 진료 상담이 아닙니다. 몸 상태는 사람마다 다르니, 치료 일정은 담당 의료진과 먼저 상의하세요. · AI 음성 · 심의필 [번호 자리]
      </div>
    </AbsoluteFill>
  );
};

export const DS01: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const cut = DS01_CUTS.find((c) => t >= c.start && t < c.end) ?? DS01_CUTS[DS01_CUTS.length - 1];
  const lf = f - Math.round(cut.start * fps);
  const len = Math.round((cut.end - cut.start) * fps);
  const enter = spring({frame: lf, fps, config: {damping: 18}});
  const isRest = cut.id === 6;
  return (
    <AbsoluteFill>
      <Paper />
      <TopQuestion tag="돌담 Q&A · 항암 중 생활" lines={['항암 중엔', '[누워서 쉬기만] 해야 할까요?']} />
      <Stage bg={isRest ? C.night : C.ivory}>
        <AbsoluteFill style={{opacity: cut.id === 7 ? 1 : enter, transform: cut.id === 7 ? undefined : `scale(${0.97 + 0.03 * enter})`}}>
          {(cut.id === 1 || cut.id === 2) && <DayGrid lf={lf} cut={cut.id} />}
          {(cut.id === 3 || cut.id === 4) && <FloorPlan lf={lf} cut={cut.id} />}
          {cut.id === 5 && <Signals lf={lf} />}
          {isRest && <Rest lf={lf} len={len} />}
          {cut.id === 7 && <End lf={lf} />}
        </AbsoluteFill>
      </Stage>
      {cut.caption && <Caption3 key={cut.id} text={cut.caption} from={Math.round(cut.start * fps)} />}
      <BottomName />
    </AbsoluteFill>
  );
};
