import { useState } from 'react'
import ChatPanel from './ChatPanel'
import TopicPanel from './TopicPanel'

export default function PanduanPage() {
  const [openGuide, setOpenGuide] = useState<string | null>(null)
  return (
    <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_420px]">
      <ChatPanel onOpenGuide={setOpenGuide} />
      <TopicPanel openGuide={openGuide} onOpen={setOpenGuide} />
    </div>
  )
}
