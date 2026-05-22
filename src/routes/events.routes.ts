import express from 'express'
import EventsController from "../controller/events.controller.ts"
import { authenticateToken } from '../../middleware/auth/authenticateToken.ts'
import { authorize } from '../../middleware/auth/permission.ts'

const router = express.Router()

router.get("/events", EventsController.getPublishedEvents)
router.get("/events/:id", EventsController.getOneEvent)

router.post("/events", authenticateToken, authorize("organizer"), EventsController.createEvents)
router.put("/events/:id", authenticateToken, authorize("organizer"), EventsController.updateEventsOrganizer)
router.put("/events/:id/publish", authenticateToken, authorize("organizer"), EventsController.publishEventsOrganizer)
router.delete("events/:id", authenticateToken, authorize("organizer"), EventsController.deleteEventsOrganizer)

router.get("/admin/events", authenticateToken, authorize("admin"), EventsController.getAllEvents)
router.put("/admin/events/:id", authenticateToken, authorize("admin"), EventsController.updateEventsAdmin)
router.delete("/admin/events/:id", authenticateToken, authorize("admin"), EventsController.deleteEventsAdmin)

export default router