import { Router } from 'express'
import { getEvents } from './kejadian.controller.js'

const router = Router()
router.get('/', getEvents)

export default router
