import { lazy, type ReactNode } from 'react'
import ScrollStory from './ScrollStory'
import { INFRASTRUCTURE } from '../copy'

// indelible.Infrastructure's use case, in 3D: one vegetation record on one utility corridor, an
// illustration. The three illustrated cards it replaces are its fallback, with reduced motion or no WebGL.
const load = () => import('./UtilityScene')
const UtilityScene = lazy(load)

export default function UtilityStory({ fallback }: { fallback: ReactNode }) {
  return <ScrollStory beats={INFRASTRUCTURE.useCase.story} Scene={UtilityScene} prefetch={load} label="The use case, as one vegetation record" className="story-how" fallback={fallback} />
}
