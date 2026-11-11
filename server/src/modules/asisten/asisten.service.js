import { findGuides, isUrgent } from '../../../../shared/firstaid/match.js'
import { listEvents } from '../kejadian/kejadian.service.js'
import { buildSystemPrompt } from './asisten.prompt.js'
import { buildSuggestions } from './asisten.suggestions.js'
import { chat, llmConfigured, streamChat } from './llm.client.js'

/**
 * Persiapan jawaban yang dipakai bersama mode biasa dan mode streaming:
 * cek tanda bahaya (aturan, bukan AI), cari panduan, ambil kondisi Semarang.
 */
async function prepare(messages) {
  const users = messages.filter((m) => m.role === 'user')
  // Cocokkan dengan 3 pesan pengguna terakhir agar pertanyaan lanjutan tetap nyambung.
  const guides = findGuides(users.slice(-3).map((m) => m.content).join(' '))
  const urgent = isUrgent(users.at(-1).content)

  let events = []
  try {
    events = (await listEvents()).events.slice(0, 8)
  } catch {
    // tanpa data kejadian, asisten tetap bisa menjawab soal pertolongan pertama
  }

  return {
    guides,
    urgent,
    meta: { urgent, guideIds: guides.map((g) => g.id), suggestions: buildSuggestions(guides, urgent) },
    llmMessages: [{ role: 'system', content: buildSystemPrompt(guides, events, urgent) }, ...messages],
  }
}

/** Jawaban saat AI tidak aktif atau gagal: panduan tersimpan ditampilkan apa adanya. */
function fallbackReply(guides, urgent) {
  const prefix = urgent ? 'Telepon 112 sekarang. ' : ''
  return guides.length
    ? `${prefix}Panduan yang paling sesuai: ${guides.map((g) => g.title.toLowerCase()).join(' dan ')}.`
    : `${prefix}Belum ada panduan yang cocok. Ceritakan lebih jelas, misalnya "kaki berdarah setelah tertimpa", atau pilih topik di samping. Bila kondisinya berat, telepon 112.`
}

export const aiEnabled = llmConfigured

/** Jawaban utuh (tanpa streaming). */
export async function answer(messages) {
  const { guides, urgent, meta, llmMessages } = await prepare(messages)
  if (llmConfigured()) {
    try {
      return { reply: await chat(llmMessages), mode: 'ai', ...meta }
    } catch (err) {
      console.warn('[asisten] AI gagal, memakai panduan tersimpan:', err.message)
    }
  }
  return { reply: fallbackReply(guides, urgent), mode: 'panduan', ...meta }
}

/**
 * Jawaban mengalir. `send(event, data)` mengirim kejadian SSE ke browser:
 *  - "meta"  : tanda bahaya, panduan, saran (dikirim paling awal, sebelum AI menjawab)
 *  - "token" : potongan teks jawaban
 *  - "done"  : selesai, berisi mode akhir ("ai" atau "panduan")
 *  - "reset" : AI gagal di tengah jalan, teks yang sudah tampil diganti jawaban cadangan
 */
export async function answerStream(messages, send, signal) {
  const { guides, urgent, meta, llmMessages } = await prepare(messages)
  send('meta', meta)

  if (llmConfigured()) {
    try {
      await streamChat(llmMessages, (text) => send('token', { text }), signal)
      return send('done', { mode: 'ai' })
    } catch (err) {
      if (signal?.aborted) return
      console.warn('[asisten] AI gagal, memakai panduan tersimpan:', err.message)
      send('reset', {})
    }
  }
  send('token', { text: fallbackReply(guides, urgent) })
  send('done', { mode: 'panduan' })
}
