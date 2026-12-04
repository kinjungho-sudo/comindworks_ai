import React from 'react';
import {Composition, Still} from 'remotion';
import {SmokeTest} from './SmokeTest';
import {StyleFrame, StyleFrameProps} from './StyleFrame';
import {DS01Food, DURATION as DS01F_DUR, FPS as DS01F_FPS} from './ds01food/DS01Food';

const defaults: StyleFrameProps = {tone: 'morning', kind: 'Q'};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="SmokeTest" component={SmokeTest} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="DS01Food" component={DS01Food} durationInFrames={DS01F_DUR} fps={DS01F_FPS} width={1080} height={1920} />
    <Still id="StyleFrame" component={StyleFrame} width={1080} height={1920} defaultProps={defaults} />
  </>
);
