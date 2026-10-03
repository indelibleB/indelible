import { lazy } from 'react'
import ScrollStory, { type Beat } from './ScrollStory'

const StoryScene = lazy(() => import('./StoryScene'))

// The home page's general story, version 2 (Steward, 1 October 2026): into a
// camera, down to the sensor where light becomes data (the blob is the photon),
// then a moment kept. Copy is a draft for the Steward's review.
const BEATS: Beat[] = [
  { at: 0.0, title: 'Every photograph begins as light.', line: 'Follow it in.' },
  { at: 0.09, title: 'Through the lens,', line: 'into the camera.' },
  { at: 0.2, title: 'At the sensor,', line: 'light becomes data.' },
  { at: 0.33, title: 'Something happens once.', line: 'This is the record of it.' },
  { at: 0.45, title: 'Then it is copied, changed and retold.' },
  { at: 0.54, title: 'Until nobody can say which came first.' },
  { at: 0.63, title: 'So make the record where it happens,', line: 'and hold it in a structure everyone can see.' },
  { at: 0.82, title: 'Anyone can look inside.', line: 'Nothing changes without it showing.' },
  { at: 0.9, title: 'That is indelible.', line: 'Two endeavors build on it.' },
]

export default function HomeStory() {
  return <ScrollStory beats={BEATS} Scene={StoryScene} label="The story" />
}
