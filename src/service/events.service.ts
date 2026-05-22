import EventsRepository from "../repository/events.repository.ts"
import AppError from "../utils/AppError.ts"

class EventsService{
    static async getAllEvents(){
        const events = await EventsRepository.getAllEvents()

        if(!events){
            const error = new AppError("There is no event yet", 404)
            throw error
        }

        return events
    }

    static async getPublishedEvents(){
        const events = await EventsRepository.getPublishedEvents()

        if(!events){
            const error = new AppError("There is no event yet", 404)
            throw error
        }

        return events
    }

    static async getEventId(id:any){
        const events = await EventsRepository.getEventId(id)

        if(!events){
            const error = new AppError(`Event with id: ${id} is not found`, 404)
            throw error
        }

        return events
    }

    static async createEvents(data:any){
        return EventsRepository.createEvents(data)
    }

    static async updateEvents(id:any, data:any){
        const events = await EventsRepository.updateEvents(id, data)

        if(!events){
            const error = new AppError(`Event with id: ${id} is not found`, 404)
            throw error
        }

        return events
    }

    static async deleteEvents(id:any){
        return EventsRepository.deleteEvents(id)
    }
}

export default EventsService;