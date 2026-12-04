import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
export const SmokeTest: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 14}});
  return (
    <AbsoluteFill style={{background: '#F4F1EA', justifyContent: 'center', alignItems: 'center', fontFamily: 'Pretendard'}}>
      <div style={{fontSize: 96, fontWeight: 800, color: '#1F4A34', opacity: s, transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`}}>
        돌담 Q&A 렌더 시험
      </div>
    </AbsoluteFill>
  );
};
