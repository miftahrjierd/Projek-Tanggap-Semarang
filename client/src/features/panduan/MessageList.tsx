import { useEffect, useRef } from 'react'
import Button from '@/components/ui/Button'
import Notice from '@/components/ui/Notice'
import ExamplesBlock from './ExamplesBlock'
import MessageBubble from './MessageBubble'
import SuggestionChips from './SuggestionChips'
import type { Turn } from './panduan.types'

type Props = {
  turns: Turn[]
  sending: boolean
  error: string
  onSend: (text: string) => void
  onRetry: () => void
  onOpenGuide: (id: string) => void
}

export default function MessageList({ turns, sending, error, onSend, onRetry, onOpenGuide }: Props) {
  const logEnd = useRef<HTMLDivElement>(null)
  const last = turns.at(-1)
  const suggestions = !sending && !error && last?.role === 'assistant' ? (last.meta?.suggestions ?? []) : []

  // Gulir mengikuti jawaban yang mengalir.
  useEffect(() => {
    logEnd.current?.scrollIntoView({ block: 'end' })
  }, [turns, error])

  return (
    <div role="log" aria-label="Percakapan" aria-live="polite" className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
      {turns.length === 0 && <ExamplesBlock onPick={onSend} />}

      <ol className="flex max-w-[760px] flex-col">
        {turns.map((turn) => (
          <li key={turn.id} className="border-b border-line py-4 first:pt-0 last:border-b-0">
            <MessageBubble turn={turn} onOpenGuide={onOpenGuide} />
          </li>
        ))}
      </ol>

      {suggestions.length > 0 && (
        <div className="mt-3 max-w-[760px]">
          <SuggestionChips items={suggestions} onPick={onSend} />
        </div>
      )}
      {error && (
        <div className="mt-3 max-w-[760px]">
          <Notice
            tone="error"
            title="Pertanyaan tidak terkirim"
            action={
              <Button variant="secondary" icon="refresh" onClick={onRetry}>
                Coba lagi
              </Button>
            }
          >
            {error}
          </Notice>
        </div>
      )}
      <div ref={logEnd} />
    </div>
  )
}
