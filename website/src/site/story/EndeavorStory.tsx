import { lazy } from 'react'
import ScrollStory from './ScrollStory'
import { IMAGERY, INFRASTRUCTURE } from '../copy'

// Each endeavor's own 3D story (Steward, 1 October 2026), each in its own bundle so a page loads
// only its own scene. The captions are in ../copy.ts.
const SCENES = {
  Infrastructure: lazy(() => import('./InfrastructureScene')),
  Imagery: lazy(() => import('./ImageryScene')),
}

export default function EndeavorStory({ endeavor }: { endeavor: 'Infrastructure' | 'Imagery' }) {
  const beats = endeavor === 'Imagery' ? IMAGERY.story : INFRASTRUCTURE.story
  return <ScrollStory beats={beats} Scene={SCENES[endeavor]} label={`The story of indelible.${endeavor}`} className="story-endeavor" />
}
