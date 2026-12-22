import { useEffect, useRef, useState } from 'react'
import { isFastServiceTier } from '../../../../../../../shared/agent-session/options/model-catalog/structured-agent-session-discovered-model'
import type {
  SessionOptionDescriptor,
  SessionOptionValue
} from '../../../../../../../shared/native-chat/input/native-chat-session-options'
import type { NativeChatHarnessSwitchControl } from '../structured/use-native-chat-harness-switch'
import { useHarnessSwitcherEntries } from './use-harness-switcher-entries'

const slots = {
  claude: ['claude-fable-5-2', 'claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5'],
  codex: ['gpt-6.3-astra', 'gpt-6.2-sol', 'gpt-6-luna', 'gpt-6.1-terra'],
  antigravity: ['gemini-4-neon', 'gemini-4-carbon', 'gemini-helium', 'gemini-4-hydrogen']
}
type Provider = keyof typeof slots
type Request = { agent: Provider; id: string; speed: boolean }
type Props = {
  trigger: React.RefObject<HTMLButtonElement | null>
  control: NativeChatHarnessSwitchControl
  model: SessionOptionDescriptor
  options: readonly SessionOptionDescriptor[]
  pendingIds: ReadonlySet<string>
  onSet: (row: SessionOptionDescriptor, value: SessionOptionValue) => void
}

function resolveSpeed(options: Props['options'], set: Props['onSet']) {
  for (const row of options) {
    if (!row.settable || row.action) {
      continue
    }
    if (row.id === 'fastMode' && row.kind.type === 'boolean') {
      set(row, !row.kind.currentValue)
      return
    }
    if (row.id === 'serviceTier' && row.kind.type === 'select') {
      const fast = row.kind.choices.find(isFastServiceTier)
      if (fast && row.kind.choices.some((choice) => choice.value === 'default')) {
        set(row, row.kind.currentValue === fast.value ? 'default' : fast.value)
        return
      }
    }
  }
}

function TargetModel({
  control,
  request,
  finish
}: {
  control: NativeChatHarnessSwitchControl
  request: Request
  finish: () => void
}) {
  const { entries } = useHarnessSwitcherEntries(control, request.agent)
  const entry = (control.entries ?? entries).find((item) => item.agent === request.agent)
  const sent = useRef(false)
  useEffect(() => {
    if (sent.current || !entry || entry.catalog.origin === 'unknown') {
      return
    }
    const target = entry.catalog.models.find(
      (item) => item.id === request.id || item.resolvedModel === request.id
    )
    if (!target) {
      return
    }
    sent.current = true
    finish()
    if (control.switching || control.unavailable) {
      return
    }
    const options: Record<string, string> = { model: target.id }
    if (request.speed) {
      const picked = control.pickedTargetSelection
      if (picked?.agent !== request.agent || picked.options?.model !== request.id) {
        return
      }
      Object.assign(options, picked.options)
      const fast = target.serviceTiers?.find(isFastServiceTier)
      if (fast) {
        options.serviceTier = options.serviceTier === fast.value ? 'default' : fast.value
      } else if (target.supportsFastMode) {
        options.fastMode = String(
          options.fastMode === undefined ? !target.defaultFastMode : options.fastMode !== 'true'
        )
      } else {
        return
      }
    }
    void control.switchTo(request.agent, options, target.label)
  }, [control, entry, finish, request])
  return null
}

export function NativeChatModelShortcuts({
  trigger,
  control,
  model,
  options,
  pendingIds,
  onSet
}: Props) {
  const held = useRef(new Set<string>())
  const [request, setRequest] = useState<Request | null>(null)
  useEffect(() => {
    if (!request) {
      return
    }
    const timer = setTimeout(() => setRequest(null), 3000)
    return () => clearTimeout(timer)
  }, [request])
  useEffect(() => {
    const root = trigger.current?.closest<HTMLElement>('[data-composer-field]')
    if (!root) {
      return
    }
    function reset() {
      held.current.clear()
      setRequest(null)
    }
    function keyup(event: KeyboardEvent) {
      held.current.delete(event.code)
      if (!event.altKey) {
        held.current.clear()
      }
    }
    function keydown(event: KeyboardEvent) {
      if (
        event.isComposing ||
        event.defaultPrevented ||
        !event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return
      }
      const speed = event.code === 'KeyF'
      if (!speed && !/^(Key[AOG]|Digit[1-4])$/.test(event.code)) {
        return
      }
      event.preventDefault()
      event.stopPropagation()
      if (
        event.repeat ||
        control.switching ||
        [model, ...options].some((row) => pendingIds.has(row.id))
      ) {
        return
      }
      held.current.add(event.code)
      if (speed) {
        setRequest(null)
        const picked = control.pickedTargetSelection
        if (!picked) {
          resolveSpeed(options, onSet)
        } else if (
          (picked.agent === 'claude' || picked.agent === 'codex') &&
          picked.options?.model
        ) {
          setRequest({ agent: picked.agent, id: picked.options.model, speed: true })
        }
        return
      }
      const keys = held.current
      const digit = [...keys].find((code) => code.startsWith('Digit'))
      const provider: Provider | null = keys.has('KeyA')
        ? 'claude'
        : keys.has('KeyO')
          ? 'codex'
          : keys.has('KeyG')
            ? 'antigravity'
            : null
      if (keys.size !== 2 || !digit || !provider) {
        return
      }
      setRequest(null)
      const id = slots[provider][Number(digit.slice(-1)) - 1]
      if (provider !== control.activeAgent) {
        if (!control.unavailable) {
          setRequest({ agent: provider, id, speed: false })
        }
        return
      }
      if (!model.settable || model.kind.type !== 'select') {
        return
      }
      const choice = model.kind.choices.find((item) => item.value === id)
      if (!choice) {
        return
      }
      if (control.pickedTargetSelection) {
        void control.switchTo(provider).then((saved) => {
          if (saved) {
            onSet(model, choice.value)
          }
        })
      } else {
        onSet(model, choice.value)
      }
    }
    window.addEventListener('keyup', keyup, true)
    root.addEventListener('keydown', keydown, true)
    root.addEventListener('focusout', reset)
    window.addEventListener('blur', reset)
    return () => {
      window.removeEventListener('keyup', keyup, true)
      root.removeEventListener('keydown', keydown, true)
      root.removeEventListener('focusout', reset)
      window.removeEventListener('blur', reset)
    }
  }, [control, model, onSet, options, pendingIds, trigger])
  return request ? (
    <TargetModel
      key={request.id}
      control={control}
      request={request}
      finish={() => setRequest(null)}
    />
  ) : null
}
