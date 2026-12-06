import React from 'react';
import {Composition} from 'remotion';
import {BenchmarkVideo} from './Video';
import {ReferenceRebuild} from './ReferenceRebuild';

export const Root: React.FC = () => (
  <>
    <Composition id="Benchmark" component={BenchmarkVideo} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="ReferenceRebuild" component={ReferenceRebuild} durationInFrames={1005} fps={30} width={1080} height={1920} />
  </>
);
