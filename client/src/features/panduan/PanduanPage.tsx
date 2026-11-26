import { useState } from 'react'
import ChatPanel from './ChatPanel'
import TopicPanel from './TopicPanel'

export default function PanduanPage() {
  const [openGuide, setOpenGuide] = useState<string | null>(null)
  const [mobileTab, setMobileTab] = useState<'chat' | 'topik'>('chat')

  const handleOpenGuide = (id: string | null) => {
    setOpenGuide(id)
    if (id) setMobileTab('topik')
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="grid grid-cols-2 border-b border-line bg-surface lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTab('chat')}
          className={`min-h-11 px-4 text-sm font-bold ${
            mobileTab === 'chat' ? 'border-b-2 border-primary text-primary' : 'text-ink-2'
          }`}
        >
          Tanya asisten
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('topik')}
          className={`min-h-11 px-4 text-sm font-bold ${
            mobileTab === 'topik' ? 'border-b-2 border-primary text-primary' : 'text-ink-2'
          }`}
        >
          Topik panduan
        </button>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]">
        <div className={`${mobileTab === 'chat' ? 'flex' : 'hidden'} min-h-0 flex-col lg:flex`}>
          <ChatPanel onOpenGuide={handleOpenGuide} />
        </div>
        <div className={`${mobileTab === 'topik' ? 'flex' : 'hidden'} min-h-0 flex-col lg:flex`}>
          <TopicPanel openGuide={openGuide} onOpen={handleOpenGuide} />
        </div>
      </div>
    </div>
  )
}
