import { lazy } from 'react'
import ScrollStory, { type Beat } from './ScrollStory'

const StoryScene = lazy(() => import('./StoryScene'))

// The home page's general story, version 2 (Steward, 1 October 2026): into a
// camera, down to the sensor where light becomes data (the blob is the photon),
// then a moment kept. Captions as settled in the review of 6 October 2026
// (docs/products/brand/transcriptions/): one size, no subheadings, plain speech.
const BEATS: Beat[] = [
  { at: 0.0, title: 'Every photograph begins as light passing through the lens.' },
  { at: 0.2, title: 'At the sensor, light becomes data.' },
  { at: 0.33, title: 'Capture. This is the record of it.' },
  { at: 0.45, title: 'Then it is copied, edited and shared,' },
  { at: 0.54, title: 'until the original is lost among the copies.' },
  { at: 0.63, title: 'indelible.\'s answer: make the record where and when it happens.' },
  { at: 0.8, title: 'Create verifiable data structures, permanently comparable against copies.' },
  { at: 0.9, title: 'This is indelible.' },
]

export default function HomeStory() {
  return <ScrollStory beats={BEATS} Scene={StoryScene} label="The story" />
}
