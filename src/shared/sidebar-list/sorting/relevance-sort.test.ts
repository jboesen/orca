import { describe, expect, it } from 'vitest'
import type { Worktree } from '../../worktree/types'
import { lineageEdge, wt } from '../../window-ownership/window-ownership.test-fixture'
import { IDLE } from './smart-attention'
import { NO_LIVE_SMART_SORT_SOURCES, rankWorktreesForSort } from './smart-sort'

function row(
  id: string,
  displayName: string,
  lastActivityAt: number,
  linkedPR: number | null = null
) {
  return { ...wt(id, 'r'), displayName, lastActivityAt, linkedPR }
}

function rank(worktrees: Worktree[], waiting: string[], lineage: Record<string, string> = {}) {
  const worktreeLineageById = Object.fromEntries(
    Object.entries(lineage).map(([id, parent]) => [id, lineageEdge(wt(id, 'r'), wt(parent, 'r'))])
  )
  return rankWorktreesForSort({
    worktrees,
    sortBy: 'relevance',
    latched: false,
    repoMap: new Map(),
    now: 1_000_000,
    sources: {
      ...NO_LIVE_SMART_SORT_SOURCES,
      worktreeLineageById,
      attentionForWorktree: (worktree) =>
        waiting.includes(worktree.id) ? { cls: 1, attentionTimestamp: 1 } : IDLE
    }
  }).sorted.map((worktree) => worktree.id)
}

describe('relevance sort', () => {
  it('orders critical, waiting agent, linked PR, then recency, with Questions last', () => {
    const order = rank(
      [
        row('questions', 'Questions', 900),
        row('old', 'old', 100),
        row('pr', 'pr', 200, 42),
        row('waiting', 'waiting', 50),
        row('recent', 'recent', 800),
        row('critical', '\u{1F534} prod down', 10)
      ],
      ['waiting']
    )
    expect(order).toEqual(['critical', 'waiting', 'pr', 'recent', 'old', 'questions'])
  })

  it('lifts a parent by its descendants without lifting their siblings', () => {
    const order = rank(
      [
        row('parent', 'parent', 10),
        row('child', 'child', 20),
        row('grandchild', 'grandchild', 30, 7),
        row('other', 'other', 500)
      ],
      [],
      { child: 'parent', grandchild: 'child' }
    )
    expect(order).toEqual(['grandchild', 'child', 'parent', 'other'])
  })
})
