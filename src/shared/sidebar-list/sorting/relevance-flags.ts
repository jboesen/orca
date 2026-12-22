import type { Worktree } from '../../worktree/types'
import type { WorktreeLineage } from '../../worktree/lineage-types'
import {
  isCriticalWorkspaceLabel,
  type RelevanceFlags,
  type WorkspaceSortBy
} from '../../workspace-view/workspace-row-sort'
import { getWorktreeSortLabel } from './smart-sort'

function hasLinkedReview(worktree: Worktree): boolean {
  return (
    worktree.linkedPR != null ||
    worktree.linkedGitLabMR != null ||
    worktree.linkedBitbucketPR != null ||
    worktree.linkedAzureDevOpsPR != null ||
    worktree.linkedGiteaPR != null
  )
}

/** Relevance flags per row, with attention and PRs rolled up from lineage descendants to every ancestor. */
export function buildRelevanceFlags(
  worktrees: readonly Worktree[],
  needsAttention: (worktree: Worktree) => boolean,
  lineageById: Readonly<Record<string, WorktreeLineage>> = {}
): Map<string, RelevanceFlags> {
  const flags = new Map<string, RelevanceFlags>()
  for (const worktree of worktrees) {
    flags.set(worktree.id, {
      critical: isCriticalWorkspaceLabel(getWorktreeSortLabel(worktree)),
      needsAttention: false,
      hasPR: false
    })
  }
  for (const worktree of worktrees) {
    const attention = needsAttention(worktree)
    const pr = hasLinkedReview(worktree)
    if (!attention && !pr) {
      continue
    }
    const seen = new Set<string>()
    for (let id: string | undefined = worktree.id; id && !seen.has(id);) {
      seen.add(id)
      const entry = flags.get(id)
      if (entry) {
        entry.needsAttention ||= attention
        entry.hasPR ||= pr
      }
      id = Object.hasOwn(lineageById, id) ? lineageById[id].parentWorktreeId : undefined
    }
  }
  return flags
}

/** Flags only for the Relevance sort; other modes never read them. */
export function relevanceFlagsFor(
  sortBy: WorkspaceSortBy,
  worktrees: readonly Worktree[],
  needsAttention: (worktree: Worktree) => boolean,
  sources: { worktreeLineageById?: Readonly<Record<string, WorktreeLineage>> }
): Map<string, RelevanceFlags> | undefined {
  return sortBy === 'relevance'
    ? buildRelevanceFlags(worktrees, needsAttention, sources.worktreeLineageById)
    : undefined
}
