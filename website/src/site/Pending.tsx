import type { ReactNode } from 'react'

/**
 * Marks copy that is not written yet, and says what it waits on. An empty
 * section that says it is empty is honest; one that looks finished is not.
 * Every Pending is cleared in the release review before anything merges to main.
 */
export default function Pending({ what, source, children }: { what: string; source: string; children?: ReactNode }) {
  return (
    <div className="pending" role="note">
      <span className="pending-label">Copy pending</span>
      <span className="pending-what">{what}</span>
      <span className="pending-source">From: {source}</span>
      {children}
    </div>
  )
}
