import { useEffect, useState } from 'react'
import { getAssistantStatus } from './panduan.api'

/** null = sedang diperiksa. */
export default function useAssistantStatus() {
  const [aiEnabled, setAiEnabled] = useState<boolean | null>(null)
  useEffect(() => {
    getAssistantStatus()
      .then((s) => setAiEnabled(s.aiEnabled))
      .catch(() => setAiEnabled(false))
  }, [])
  return aiEnabled
}
