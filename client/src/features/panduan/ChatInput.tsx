import { useEffect, useRef, useState } from 'react'
import Button from '@/components/ui/Button'
import { MAX_LENGTH } from './useAssistantChat'

type Props = { sending: boolean; onSend: (text: string) => void; onStop: () => void }

export default function ChatInput({ sending, onSend, onStop }: Props) {
  const [text, setText] = useState('')
  const ref = useRef<HTMLTextAreaElement>(null)

  // Fokus kembali ke kolom input setelah asisten selesai menjawab.
  useEffect(() => {
    if (!sending) ref.current?.focus()
  }, [sending])

  const submit = () => {
    if (sending || !text.trim()) return
    onSend(text)
    setText('')
  }

  return (
    <form
      className="flex flex-col gap-3 border-t border-line bg-surface px-4 py-3 sm:flex-row sm:items-end sm:px-6 lg:px-8 lg:py-4"
      onSubmit={(e) => {
        e.preventDefault()
        submit()
      }}
    >
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex items-baseline justify-between">
          <label htmlFor="pertanyaan" className="font-bold">
            Ceritakan apa yang terjadi
          </label>
          <span className={`tabular-nums ${text.length >= MAX_LENGTH ? 'font-bold text-awas-text' : 'text-ink-2'}`}>
            {text.length}/{MAX_LENGTH}
          </span>
        </div>
        <textarea
          id="pertanyaan"
          ref={ref}
          rows={2}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            // Enter mengirim, Shift+Enter membuat baris baru.
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault()
              submit()
            }
          }}
          placeholder="Contoh: lengan anak saya melepuh kena minyak panas"
          maxLength={MAX_LENGTH}
          className="w-full resize-none rounded-input border border-line-strong bg-surface px-3 py-2.5 placeholder:text-ink-2 hover:border-ink focus-visible:border-primary"
        />
      </div>
      {sending ? (
        <Button variant="secondary" icon="close" size="lg" onClick={onStop}>
          Berhenti
        </Button>
      ) : (
        <Button type="submit" icon="kirim" size="lg" disabled={!text.trim()}>
          Kirim pertanyaan
        </Button>
      )}
    </form>
  )
}
