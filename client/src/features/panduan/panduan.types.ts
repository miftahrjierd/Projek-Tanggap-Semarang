export type ChatMessage = { role: 'user' | 'assistant'; content: string }

/** ai = dijawab AI, panduan = AI tidak aktif, offline = server tidak bisa dihubungi */
export type AnswerMode = 'ai' | 'panduan' | 'offline'

export type AssistantMeta = {
  urgent: boolean
  guideIds: string[]
  suggestions: string[]
}

/** Satu giliran di percakapan. Jawaban asisten menyimpan data tambahan dari server. */
export type Turn = {
  id: string
  role: 'user' | 'assistant'
  content: string
  meta?: AssistantMeta
  mode?: AnswerMode
  /** true selama jawaban masih mengalir */
  streaming?: boolean
}
