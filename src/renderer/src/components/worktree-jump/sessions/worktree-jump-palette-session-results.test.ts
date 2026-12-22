import { describe, expect, it, vi } from 'vitest'
import type { AiVaultSearchHit } from '../../../../../shared/ai-vault/search/ai-vault-search-types'
import { comparePaletteRankedItems } from '@/lib/workspace/search/palette/cmd-j-section-leadership'
import { buildPaletteSessionResults } from './worktree-jump-palette-session-results'

function hit(
  sessionId: string,
  title: string,
  extra: Partial<AiVaultSearchHit> = {}
): AiVaultSearchHit {
  return {
    agent: 'claude',
    sessionId,
    title,
    cwd: null,
    branch: null,
    updatedAt: '2026-12-01T00:00:00Z',
    messageCount: 3,
    score: 1,
    source: { presence: 'present' },
    evidence: null,
    ...extra
  }
}

const workspaces = [
  { id: 'wt-a', path: '/code/a', displayName: 'Alpha' },
  { id: 'wt-b', path: '/code/b', displayName: 'Beta' }
]

describe('buildPaletteSessionResults', () => {
  it('lists nothing under two characters', () => {
    expect(buildPaletteSessionResults([hit('s', 'x')], 'x', workspaces, vi.fn())).toEqual([])
  })

  it('ranks title matches before body-only hits and never claims a leading quality', () => {
    const results = buildPaletteSessionResults(
      [hit('body', 'unrelated chat'), hit('title', 'deploy rollback plan')],
      'rollback',
      workspaces,
      vi.fn()
    )
    const sorted = [...results].sort((a, b) =>
      comparePaletteRankedItems(
        { rank: a.rank, order: a.order, identity: a.id, activity: undefined },
        { rank: b.rank, order: b.order, identity: b.id, activity: undefined }
      )
    )
    expect(sorted.map((result) => result.title)).toEqual(['deploy rollback plan', 'unrelated chat'])
    expect(results.every((result) => result.qualityClass === null)).toBe(true)
  })

  it('names the owning chat workspace first, else the workspace at the session cwd', () => {
    const onSelect = vi.fn()
    const [owned, byCwd] = buildPaletteSessionResults(
      [
        hit('one', 'first', {
          cwd: '/code/b',
          structuredSession: { sessionId: 'c', workspaceId: 'wt-a' }
        }),
        hit('two', 'second', { cwd: '/code/b/', branch: 'feature' })
      ],
      'chat',
      workspaces,
      onSelect
    )
    expect(owned.line).toBe('Alpha')
    expect(byCwd.line).toBe('Beta · feature')
    byCwd.onSelect()
    expect(onSelect.mock.calls[0][1]).toEqual(workspaces[1])
  })
})
