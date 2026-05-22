import EventsService from "../service/events.service.ts";
import { EventsValidateSchema } from "../validator/events.validator.ts";
import type { Request, Response } from 'express';

class EventsController{
    // ---------------------------ALL---------------------------
    static async getPublishedEvents(req:Request, res:Response){
        try{
            const events = await EventsService.getPublishedEvents()

            res.status(200).json({
                message: "Success getting all events",
                data: events
            });
        } catch(error:any) {
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async getOneEvent(req:Request, res:Response): Promise<void>{
        try{
            const id = req.params.id
            if (!id) {
                res.status(400).json({
                    message: "Search parameter is required"
                })
                return
            }

            const event = await EventsService.getEventId(id)

            res.status(200).json({
                message: "Success getting event",
                data: event
            });
        } catch(error:any) {
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    // ---------------------------ORGANIZER---------------------------
    static async createEvents(req:Request, res:Response){
        try{
            const parsed = EventsValidateSchema.safeParse(req.body)
            if(!parsed.success){
                return res.status(400).json({
                    message: parsed.error.flatten().fieldErrors
                })
            }

            const value = parsed.data
            const organizerId = req.user?.id
            // console.log('organizerId:', organizerId, typeof organizerId);
            const events = await EventsService.createEvents({ ...value, organizerId })

            res.status(201).json({
                message: "Events created",
                data: events
            })

        } catch(error:any){
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async updateEventsOrganizer(req:Request, res:Response){
        try{
            const id = req.params.id
            const organizerId = req.user!.id

            const parsed = EventsValidateSchema.safeParse(req.body)
            if(!parsed.success){
                return res.status(400).json({
                    message: parsed.error.flatten().fieldErrors
                })
            }

            const value = parsed.data
            const eventData = await EventsService.getEventId(id)
            if (!eventData) {
                return res.status(404).json({
                    message: 'Event not found'
                });
            }

            if(eventData.organizerId !== organizerId){
                return res.status(403).json({
                    message: 'You can only update your own events'
                })
            }

            const events = await EventsService.updateEvents(id, value)

            res.status(200).json({
                message: "Events updated",
                data: events
            })

        } catch(error:any){
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async publishEventsOrganizer(req:Request, res:Response){
        try{
            const organizerId = req.user!.id
            const id = req.params.id

            const { isPublished } = req.body
            const result = EventsValidateSchema.pick({isPublished: true}).safeParse({isPublished: isPublished})
            if(!result.success){
                return res.status(400).json({
                    message: result.error.flatten().fieldErrors
                })
            }

            const eventData = await EventsService.getEventId(id)
            if (!eventData) {
                return res.status(404).json({
                    message: 'Event not found'
                });
            }

            if(eventData.organizerId !== organizerId){
                return res.status(403).json({
                    message: 'You can only update your own events'
                })
            }

            const data = {
                ...eventData,
                isPublished: isPublished
            }

            const events = await EventsService.updateEvents(id, data)

            res.status(200).json({
                message: "Published Status Updated",
                data: events
            })

        } catch(error:any){
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async deleteEventsOrganizer(req:Request, res:Response){
        try{
            const id = req.params.id
            const organizerId = req.user!.id
            
            const eventData = await EventsService.getEventId(id)
            if (!eventData) {
                return res.status(404).json({
                    message: 'Event not found'
                });
            }

            if(eventData.organizerId !== organizerId){
                return res.status(403).json({
                    message: 'You can only update your own events'
                })
            }
            
            const events = await EventsService.deleteEvents(req.params.id)

            res.status(200).json({
                message: `Successfully delete events`,
                data: events
            });
        } catch(error:any) {
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    // ---------------------------ADMIN---------------------------
    static async getAllEvents(req:Request, res:Response){
        try{
            const events = await EventsService.getAllEvents()

            res.status(200).json({
                message: "Success getting all events",
                data: events
            });
        } catch(error:any) {
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async updateEventsAdmin(req:Request, res:Response){
        try{
            const parsed = EventsValidateSchema.safeParse(req.body)
            if(!parsed.success){
                return res.status(400).json({
                    message: parsed.error.flatten().fieldErrors
                })
            }
            
            const id = req.params.id
            const value = parsed.data

            const eventData = await EventsService.getEventId(id)
            if (!eventData) {
                return res.status(404).json({
                    message: 'Event not found'
                });
            }

            const events = await EventsService.updateEvents(id, value)

            res.status(200).json({
                message: "Events updated",
                data: events
            })

        } catch(error:any){
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async deleteEventsAdmin(req:Request, res:Response){
        try{
            const events = await EventsService.deleteEvents(req.params.id)

            res.status(200).json({
                message: `Successfully delete events`,
                data: events
            });
        } catch(error:any) {
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }
}

export default EventsController