import React from 'react';
import {Composition} from 'remotion';
import {BenchmarkVideo, TypographyTest, MotionShowcase01} from './Video';

export const Root: React.FC = () => (
  <>
    <Composition id="Benchmark" component={BenchmarkVideo} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="TypographyTest" component={TypographyTest} durationInFrames={180} fps={30} width={1080} height={1920} />
    <Composition id="MotionShowcase01" component={MotionShowcase01} durationInFrames={450} fps={30} width={1080} height={1920} />
  </>
);
