import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {TONES, ToneId, C} from './brand/tokens';
import {Grain, SeriesTag, QuestionText, Caption, DayGrid, SignalStack, RestScene, EndCard, SourceLine} from './brand/parts';

export type FrameKind = 'Q' | 'D' | 'R' | 'E';
export type StyleFrameProps = {tone: ToneId; kind: FrameKind; restImage?: string};

// S5 스타일 프레임: 톤 3안 × 4장(질문 / 도식 / 쉼 / 끝)
export const StyleFrame: React.FC<StyleFrameProps> = ({tone, kind, restImage}) => {
  const t = TONES[tone];
  const label = '돌담 Q&A · 항암 중 생활';
  if (kind === 'R') {
    return (
      <AbsoluteFill style={{background: C.night}}>
        <RestScene src={restImage ? staticFile(restImage) : undefined} tint={tone === 'morning' ? '#1F2A22' : C.night} />
        <SeriesTag t={t} label={label} />
        <Caption t={t} lines={['얼마나·어떻게 움직일지는', '[담당 의료진]과 상의하세요']} boxed />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: t.bg}}>
      <Grain opacity={t.grain} dark={tone !== 'morning'} />
      {kind !== 'E' && <SeriesTag t={t} label={label} showLocation={kind === 'Q'} />}
      {kind === 'Q' && (
        <>
          <QuestionText t={t} lines={['항암 중엔', '[누워서 쉬기만]', '해야 할까요?']} />
          <DayGrid t={t} lit={20} label="하루 24시간 중 누워 있는 시간" />
        </>
      )}
      {kind === 'D' && (
        <>
          <Caption t={t} lines={['이런 날은', '[쉬어 가세요]']} />
          <SignalStack t={t} items={['열이 날 때', '몹시 기운이 없을 때', '평소와 다른 통증']} on={1} />
          <SourceLine t={t} text="증상이 있으면 치료받는 병원 의료진에게 먼저 알리세요" />
        </>
      )}
      {kind === 'E' && <EndCard t={t} />}
    </AbsoluteFill>
  );
};
