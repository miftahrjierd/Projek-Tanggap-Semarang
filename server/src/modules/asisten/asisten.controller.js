import { aiEnabled, answer, answerStream } from './asisten.service.js'
import { cleanMessages } from './asisten.validation.js'

export const getStatus = (req, res) => {
  res.json({ aiEnabled: aiEnabled() })
}

/** POST /api/assistant → jawaban utuh sekaligus. */
export const postAnswer = async (req, res) => {
  res.json(await answer(cleanMessages(req.body?.messages)))
}

/** POST /api/assistant/stream → jawaban mengalir lewat Server-Sent Events. */
export const postStream = async (req, res) => {
  const messages = cleanMessages(req.body?.messages)

  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
  })

  const aborter = new AbortController()
  res.on('close', () => aborter.abort()) // pengguna menutup tab atau menekan "Berhenti"

  const send = (event, data) => res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
  try {
    await answerStream(messages, send, aborter.signal)
  } catch (err) {
    console.error('[asisten]', err)
    send('error', { error: 'Asisten sedang bermasalah. Coba lagi.' })
  }
  res.end()
}
