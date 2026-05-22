import 'dotenv'
import express from 'express'
import UserRoutes from './routes/users.routes.ts'
import EventsRoutes from './routes/events.routes.ts'

const router = express.Router()

router.use("", EventsRoutes)
router.use("", UserRoutes)

export default router