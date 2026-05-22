import "dotenv/config";
import { PrismaClient, Role, Category } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import bcrypt from 'bcrypt'

const prisma = new PrismaClient({
      adapter: new PrismaMariaDb(process.env.DATABASE_URL || "mysql://root@localhost:3306/aksub_week_4")
});

async function main() {
    await prisma.events.deleteMany()
    await prisma.users.deleteMany()

    await prisma.$executeRaw`ALTER TABLE Events AUTO_INCREMENT = 1`;
    await prisma.$executeRaw`ALTER TABLE Users AUTO_INCREMENT = 1`;

    const users = [
        {
            name: "Admin",
            email: "admin@evently.com",
            password: "Admin123",
            role: Role.admin,
        },
        {
            name: "Attendee",
            email: "attendee@gmail.com",
            password: "Attendee123",
            role: Role.attendee,
        }
    ]
    const hashedUsers = await Promise.all(
        users.map(async (user) => ({
            ...user,
            password: await bcrypt.hash(user.password, 13)
        }))
    );
    await prisma.users.createMany({
        data: hashedUsers
    });

    const organizer = await prisma.users.create({
        data: {
            name: "Organizer",
            email: "organizer@gmail.com",
            password: await bcrypt.hash("Organizer123", 13),
            role: Role.organizer,
        },
    });
    const organizer2 = await prisma.users.create({
        data: 
        {
            name: "Organizer2",
            email: "organizer2@gmail.com",
            password: await bcrypt.hash("Organizer321", 13),
            role: Role.organizer,
        },
    });

    const eventData = [
        {
            title: "Tech Conference 2027",
            description: "A conference about the latest trends in technology and software development.",
            location: "Jakarta Convention Center",
            date: "2027-03-15",
            price: 150000,
            maxAttendees: 500,
            category: Category.conference,
            isPublished: false,
            organizerId: organizer2.id
        },
        {
            title: "Web Development Workshop",
            description: "Hands-on workshop covering modern web development tools and frameworks.",
            location: "Bandung Tech Hub",
            date: "2027-04-20",
            price: 75000,
            maxAttendees: 50,
            category: Category.workshop,
            isPublished: true,
            organizerId: organizer2.id
        },
        {
            title: "Digital Marketing Seminar",
            description: "Learn the latest strategies in digital marketing and social media management.",
            location: "Surabaya Business Center",
            date: "2027-05-10",
            price: 0,
            maxAttendees: 200,
            category: Category.seminar,
            isPublished: false,
            organizerId: organizer.id
        },
        {
            title: "Jazz Night Concert",
            description: "An evening of smooth jazz performed by talented local and international artists.",
            location: "Bali Arts Center",
            date: "2027-06-25",
            price: 200000,
            maxAttendees: 1000,
            category: Category.concert,
            isPublished: false,
            organizerId: organizer2.id
        },
        {
            title: "Community Charity Run",
            description: "A 5K charity run to raise funds for underprivileged children education.",
            location: "Senayan, Jakarta",
            date: "2027-07-04",
            price: 50000,
            maxAttendees: 300,
            category: Category.charity,
            isPublished: true,
            organizerId: organizer.id
        },
        {
            title: "Cybersecurity Essentials Webinar",
            description: "A crucial seminar covering personal data protection, threat modeling, and securing remote environments.",
            location: "Online / Zoom",
            date: "2027-11-20",
            price: 0,
            maxAttendees: 500,
            category: Category.seminar,
            isPublished: true,
            organizerId: organizer2.id
        }
    ];

    const events = await prisma.events.createMany({
        data: eventData
    });
        
    console.log({
        events, 
        users,
        organizer,
        organizer2
    });
}
main()
  .catch((error) => {
        console.error("Seed failed:", error)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })