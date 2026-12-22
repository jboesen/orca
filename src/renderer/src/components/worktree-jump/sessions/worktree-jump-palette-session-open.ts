import { toast } from 'sonner'
import { translate } from '@/i18n/i18n'
import type { AiVaultSearchHit } from '../../../../../shared/ai-vault/search/ai-vault-search-types'
import {
  LOCAL_EXECUTION_HOST_ID,
  normalizeExecutionHostId
} from '../../../../../shared/execution-host/execution-host'
import { adoptsCliConversations } from '../../../../../shared/agent-session/view/structured-agent-cli-conversation-adoption'
import { resolveAiVaultSessionWorktreeDisplay } from '../../../../../shared/ai-vault/session-display/ai-vault-session-worktree'
import { createNonSecureContextUuid } from '../../../../../shared/identifiers/non-secure-context-uuid'
import { useAppStore } from '@/store/index'
import { getIndexedAllWorktrees } from '@/store/slices/worktrees/listing/worktree-catalog-index'
import {
  selectFolderWorkspaces,
  selectWorktreesByRepo
} from '@/store/workspaces/catalog/workspace-record-fields'
import { activateAndRevealWorkspace } from '@/lib/workspace/activation/worktree-activation'
import { activateAiVaultStructuredSession } from '@/lib/agent-session/open/activate-ai-vault-structured-session'
import { aiVaultSearchHitToSession } from '@/components/right-sidebar/ai-vault/search/ai-vault-search-session'
import { aiVaultSessionOwnerWorkspaces } from '@/components/right-sidebar/ai-vault/session-list/ai-vault-session-worktree'
import { resolveAiVaultHistoryRowResume } from '@/components/right-sidebar/ai-vault/session-actions/ai-vault-session-resume-in-chat-workspace'
import { resolveAiVaultSessionSurfaceSwitchTargets } from '@/components/right-sidebar/ai-vault/session-actions/ai-vault-session-surface-switch'
import { resumeAiVaultSessionInNewChat } from '@/components/right-sidebar/ai-vault/session-actions/ai-vault-session-resume-in-chat-launch'
import type { PaletteSessionWorkspace } from './worktree-jump-palette-session-results'

/** Focus a session's open chat, or resume it as a chat in its workspace through Session History's own actions. */
export async function openPaletteSession(
  hit: AiVaultSearchHit,
  workspace: PaletteSessionWorkspace | null
): Promise<void> {
  const session = aiVaultSearchHitToSession(
    hit,
    normalizeExecutionHostId(hit.executionHostId) ?? LOCAL_EXECUTION_HOST_ID
  )
  if (session.structuredSession) {
    await activateAiVaultStructuredSession(session)
    return
  }
  const state = useAppStore.getState()
  const worktrees = aiVaultSessionOwnerWorkspaces(
    getIndexedAllWorktrees(selectWorktreesByRepo(state)),
    selectFolderWorkspaces(state)
  )
  const activeWorktreeId = workspace?.id ?? state.activeWorktreeId
  const { resumeState, resumeInChat } = resolveAiVaultHistoryRowResume({
    session,
    worktreeInfo: resolveAiVaultSessionWorktreeDisplay({
      session,
      repos: state.repos,
      worktrees,
      activeWorktreeId
    }),
    activeWorktreeId,
    worktrees,
    repos: state.repos,
    targetState: state,
    settings: state.settings
  })
  const chatWorkspaceId = resolveAiVaultSessionSurfaceSwitchTargets(
    session,
    resumeState,
    resumeInChat
  ).resumeInNewChatWorkspaceId
  if (chatWorkspaceId && adoptsCliConversations(session.agent)) {
    await resumeAiVaultSessionInNewChat(
      session,
      session.agent,
      chatWorkspaceId,
      createNonSecureContextUuid()
    )
    return
  }
  const fallbackId = workspace?.id ?? resumeState.worktreeId
  if (fallbackId) {
    activateAndRevealWorkspace(fallbackId)
  }
  toast.error(
    translate('worktreeJumpPalette.sessionUnavailable', 'Open this session from Session History.')
  )
}
