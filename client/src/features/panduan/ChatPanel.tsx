import ChatHeader from './ChatHeader'
import ChatInput from './ChatInput'
import MessageList from './MessageList'
import useAssistantChat from './useAssistantChat'
import useAssistantStatus from './useAssistantStatus'

/** Kolom kiri: judul, percakapan, dan kolom tulis pertanyaan. */
export default function ChatPanel({ onOpenGuide }: { onOpenGuide: (id: string) => void }) {
  const chat = useAssistantChat()
  const aiEnabled = useAssistantStatus()

  return (
    <main className="flex min-h-0 flex-col">
      <ChatHeader aiEnabled={aiEnabled} hasTurns={chat.turns.length > 0} onReset={chat.reset} />
      <MessageList
        turns={chat.turns}
        sending={chat.sending}
        error={chat.error}
        onSend={chat.send}
        onRetry={chat.retry}
        onOpenGuide={onOpenGuide}
      />
      <ChatInput sending={chat.sending} onSend={chat.send} onStop={chat.stop} />
    </main>
  )
}
