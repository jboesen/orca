import { useEffect, useMemo, useState } from 'react'
import type { PaletteExtraSource } from '@/components/cmd-j/palette-extra-results'
import type { AiVaultSearchHit } from '../../../../../shared/ai-vault/search/ai-vault-search-types'
import { LOCAL_EXECUTION_HOST_ID } from '../../../../../shared/execution-host/execution-host'
import { useAppStore } from '@/store/index'
import { getIndexedAllWorktrees } from '@/store/slices/worktrees/listing/worktree-catalog-index'
import { selectWorktreesByRepo } from '@/store/workspaces/catalog/workspace-record-fields'
import {
  buildPaletteSessionResults,
  paletteSessionQueryReady,
  type PaletteSessionWorkspace
} from './worktree-jump-palette-session-results'
import { openPaletteSession } from './worktree-jump-palette-session-open'

const SEARCH_DEBOUNCE_MS = 200
const SEARCH_LIMIT = 20
const NO_HITS: readonly AiVaultSearchHit[] = []

/** Past agent sessions from the Session History index, for queries of two or more characters. */
export function usePaletteSessionSource({
  query,
  visible
}: {
  query: string
  visible: boolean
}): PaletteExtraSource | null {
  const trimmed = query.trim()
  const ready = visible && paletteSessionQueryReady(trimmed)
  const [found, setFound] = useState<{ query: string; hits: readonly AiVaultSearchHit[] }>({
    query: '',
    hits: NO_HITS
  })
  useEffect(() => {
    if (!ready) {
      return
    }
    let cancelled = false
    const timer = setTimeout(() => {
      window.api.aiVault
        .searchSessions({ query: trimmed, limit: SEARCH_LIMIT }, LOCAL_EXECUTION_HOST_ID)
        .then((response) => {
          if (!cancelled) {
            setFound({
              query: trimmed,
              hits: response.kind === 'results' ? response.hits : NO_HITS
            })
          }
        })
        .catch(() => {
          if (!cancelled) {
            setFound({ query: trimmed, hits: NO_HITS })
          }
        })
    }, SEARCH_DEBOUNCE_MS)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [ready, trimmed])
  const workspaces = usePaletteSessionWorkspaces()
  // Keep the last answer while the next query is in flight so rows do not flicker away per keystroke.
  const results = useMemo(
    () =>
      ready
        ? buildPaletteSessionResults(found.hits, trimmed, workspaces, (hit, workspace) => {
            void openPaletteSession(hit, workspace)
          })
        : [],
    [found.hits, ready, trimmed, workspaces]
  )
  return useMemo(
    () => ({
      id: 'sessions',
      sectionLabel: (t) => t('worktreeJumpPalette.sessions', 'Sessions'),
      emptyQueryCap: 0,
      typedPlacement: 'after-workspaces',
      leadsOnTie: false,
      results
    }),
    [results]
  )
}

export function usePaletteSessionWorkspaces() {
  const worktreesByRepo = useAppStore(selectWorktreesByRepo)
  return useMemo<PaletteSessionWorkspace[]>(
    () =>
      getIndexedAllWorktrees(worktreesByRepo).map((worktree) => ({
        id: worktree.id,
        path: worktree.path,
        displayName: worktree.displayName
      })),
    [worktreesByRepo]
  )
}
