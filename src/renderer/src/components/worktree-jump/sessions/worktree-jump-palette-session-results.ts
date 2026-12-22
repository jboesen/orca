import type { AiVaultSearchHit } from '../../../../../shared/ai-vault/search/ai-vault-search-types'
import {
  matchPaletteExtraFields,
  type PaletteExtraResult
} from '@/components/cmd-j/palette-extra-results'
import {
  getRuntimePathBasename,
  normalizeRuntimePathForComparison
} from '../../../../../shared/file-access/cross-platform-path'

export const PALETTE_SESSION_MIN_QUERY_LENGTH = 2

export type PaletteSessionWorkspace = { id: string; path: string; displayName: string }

export function paletteSessionQueryReady(query: string): boolean {
  return query.trim().length >= PALETTE_SESSION_MIN_QUERY_LENGTH
}

/** The session's own workspace: its native chat owner, else the workspace whose path is the session cwd. */
export function resolvePaletteSessionWorkspace(
  hit: Pick<AiVaultSearchHit, 'structuredSession' | 'cwd'>,
  workspaces: readonly PaletteSessionWorkspace[]
): PaletteSessionWorkspace | null {
  const ownerId = hit.structuredSession?.workspaceId
  if (ownerId) {
    const owner = workspaces.find((workspace) => workspace.id === ownerId)
    if (owner) {
      return owner
    }
  }
  if (!hit.cwd) {
    return null
  }
  const cwd = normalizeRuntimePathForComparison(hit.cwd.trim())
  return (
    workspaces.find(
      (workspace) =>
        workspace.path && normalizeRuntimePathForComparison(workspace.path.trim()) === cwd
    ) ?? null
  )
}

/** Title and branch matches rank like other palette rows; body-only hits keep the index's order after them.
 * Quality is capped below exact so a session never leads an exact workspace-name match. */
export function buildPaletteSessionResults(
  hits: readonly AiVaultSearchHit[],
  query: string,
  workspaces: readonly PaletteSessionWorkspace[],
  onSelect: (hit: AiVaultSearchHit, workspace: PaletteSessionWorkspace | null) => void
): PaletteExtraResult[] {
  if (!paletteSessionQueryReady(query)) {
    return []
  }
  const seen = new Set<string>()
  const results: PaletteExtraResult[] = []
  hits.forEach((hit, order) => {
    const id = `session:${hit.executionHostId ?? 'local'}:${hit.agent}:${hit.sessionId}`
    if (seen.has(id)) {
      return
    }
    seen.add(id)
    const workspace = resolvePaletteSessionWorkspace(hit, workspaces)
    const title = hit.title.trim() || hit.sessionId
    const match = matchPaletteExtraFields(
      id,
      [
        { id: 'title', text: title, role: 'primary' },
        ...(hit.branch ? [{ id: 'branch', text: hit.branch, role: 'secondary' as const }] : [])
      ],
      query
    )
    const updatedAt = hit.updatedAt ? Date.parse(hit.updatedAt) : Number.NaN
    const where =
      workspace?.displayName ?? (hit.cwd ? getRuntimePathBasename(hit.cwd) : null) ?? null
    results.push({
      id,
      title,
      titleRanges: match?.rangesByField.get('title') ?? [],
      rank: match?.rank ?? null,
      qualityClass: null,
      lastActiveAt: Number.isFinite(updatedAt) ? updatedAt : null,
      order,
      line: [where, hit.branch && hit.branch !== where ? hit.branch : null]
        .filter(Boolean)
        .join(' · '),
      onSelect: () => onSelect(hit, workspace)
    })
  })
  return results
}
