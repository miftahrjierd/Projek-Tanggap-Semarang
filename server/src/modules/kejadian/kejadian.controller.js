import { listEvents } from './kejadian.service.js'

export const getEvents = async (req, res) => {
  res.json(await listEvents())
}
