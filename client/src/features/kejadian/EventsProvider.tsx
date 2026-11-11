import { createContext, useContext, type ReactNode } from 'react'
import { useEvents, type Feed } from './useEvents'

const EventsContext = createContext<Feed | null>(null)

export function EventsProvider({ children }: { children: ReactNode }) {
  const feed = useEvents()
  return <EventsContext.Provider value={feed}>{children}</EventsContext.Provider>
}

export function useEventsContext(): Feed {
  const ctx = useContext(EventsContext)
  if (!ctx) throw new Error('useEventsContext harus dipakai di dalam EventsProvider')
  return ctx
}
