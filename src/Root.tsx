import React from 'react';
import {Composition} from 'remotion';
import {BenchmarkVideo} from './Video';

export const Root: React.FC = () => (
  <Composition id="Benchmark" component={BenchmarkVideo} durationInFrames={300} fps={30} width={1080} height={1920} />
);
