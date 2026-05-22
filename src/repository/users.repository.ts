import 'dotenv/config'; 
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const prisma = new PrismaClient({
  adapter: new PrismaMariaDb(process.env.DATABASE_URL || "mysql://root@localhost:3306/aksub_week_4")
});

class UsersRepository {
    static async getAllUsers(){
        return prisma.users.findMany();
    }

    static async getUser(email:string){
        return prisma.users.findUnique({
            where : {
                email: email
            },
            omit: {
                refreshToken: true
            }
        })
    }

    static async registerUser(data:any){
        return prisma.users.create({
            data
        })
    }

    static async updateUser(email:string, data:any){
        return prisma.users.update({
            where: {
                email: email
            },
            data
        })
    }
}

export default UsersRepository;