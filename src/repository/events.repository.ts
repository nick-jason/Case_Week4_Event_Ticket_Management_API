import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const prisma = new PrismaClient({
    adapter: new PrismaMariaDb(process.env.DATABASE_URL || "mysql://root@localhost:3306/aksub_week_4")
});

class EventsRepository {
    static async getAllEvents(){
        return prisma.events.findMany()
    }

    static async getPublishedEvents(){
        return prisma.events.findMany({
            where : {
                isPublished: true
            }
        })
    }

    static async getEventId(id:any){
        return prisma.events.findUnique({
            where : {
                id: parseInt(id)
            }
        })
    }

    static async createEvents(data:any){
        const { organizerId, ...eventData } = data;
        return prisma.events.create({
            data: {
                ...eventData,
                organizer: {
                    connect: {
                        id: parseInt(organizerId)
                    }
                }
            }
        })
    }

    static async updateEvents(id:any, data:any){
        return prisma.events.update({
            where: {
                id: parseInt(id)
            },
            data
        })
    }

    static async deleteEvents(id:any){
        return prisma.events.delete({
            where: {
                id: parseInt(id)
            }
        })
    }
}

export default EventsRepository;