import { Router } from 'express'
import { subscribeChannel } from '../../utils/realtime.js'
import { getEvents } from './kejadian.controller.js'

const router = Router()
router.get('/', getEvents)
router.get('/stream', (req, res) => subscribeChannel('public', req, res))

export default router
