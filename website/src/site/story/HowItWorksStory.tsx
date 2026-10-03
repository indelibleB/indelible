import { lazy, type ReactNode } from 'react'
import ScrollStory from './ScrollStory'
import { IMAGERY } from '../copy'

// indelible.Imagery's How it works, in 3D: one claim at one house. The illustrated cards it replaces
// are its fallback, with reduced motion or no WebGL.
const HowItWorksScene = lazy(() => import('./HowItWorksScene'))

export default function HowItWorksStory({ fallback }: { fallback: ReactNode }) {
  return <ScrollStory beats={IMAGERY.steps.story} Scene={HowItWorksScene} label="How it works, as one claim" className="story-how" fallback={fallback} />
}
