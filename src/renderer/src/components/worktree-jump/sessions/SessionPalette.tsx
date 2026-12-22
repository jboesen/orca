import { useTranslate } from '@/i18n/use-translate'
import { CommandDialog } from '@/components/ui/command'
import AiVaultPanel from '@/components/right-sidebar/ai-vault/panel/AiVaultPanel'
import { AI_VAULT_AGENTS } from '../../../../../shared/ai-vault/contracts/ai-vault-types'
import { appStoreActions } from '@/store/actions'

export function SessionPalette() {
  const t = useTranslate()
  return (
    <CommandDialog
      open
      onOpenChange={(open) => {
        if (!open) {
          appStoreActions.closeModal()
        }
      }}
      title={t(
        'auto.components.right.sidebar.AiVaultPanel.sessionHistory',
        'Agent Session History'
      )}
      description={t(
        'auto.components.right.sidebar.AiVaultPanel.searchSessions',
        'Search sessions'
      )}
      surface="palette"
      shouldFilter={false}
      commandProps={{ vimBindings: false }}
    >
      <div className="h-[min(65vh,640px)] min-h-0">
        <AiVaultPanel
          palette
          initialAgents={AI_VAULT_AGENTS}
          onSessionOpened={appStoreActions.closeModal}
        />
      </div>
    </CommandDialog>
  )
}
