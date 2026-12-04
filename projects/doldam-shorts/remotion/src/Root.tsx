import React from 'react';
import {Composition, Still} from 'remotion';
import {SmokeTest} from './SmokeTest';
import {StyleFrame, StyleFrameProps} from './StyleFrame';
import {DS01, DS01_DURATION, DS01_FPS} from './ds01/DS01';

const defaults: StyleFrameProps = {tone: 'morning', kind: 'Q'};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="SmokeTest" component={SmokeTest} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="DS01" component={DS01} durationInFrames={DS01_DURATION} fps={DS01_FPS} width={1080} height={1920} />
    <Still id="StyleFrame" component={StyleFrame} width={1080} height={1920} defaultProps={defaults} />
  </>
);
