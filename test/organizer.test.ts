import UserController from '../src/controller/users.controller.ts';
import EventsController from '../src/controller/events.controller.ts';
import { authorize } from '../middleware/auth/permission.ts';
import { authenticateToken } from '../middleware/auth/authenticateToken.ts';
import { Category, Role } from "@prisma/client";
import prisma from '../src/lib/prisma.ts';

let token : string;
let token2 : string;
let notOrganizerToken : string;

beforeAll(async () => {
    // ============ORGANIZER 1 ACC============
    const req = {
        body: {
            name: 'Organizer',
            email: 'organizer@gmail.com',
            password: 'Organizer123'
        }
    } as any;

    const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
    } as any;

    await UserController.loginUser(req, res);

    // console.log('response:', JSON.stringify(res.json.mock.calls[0][0], null, 2));
    
    token = res.json.mock.calls[0][0].accessToken;    
    // console.log("token: ", token);


    // ============ORGANIZER 2 ACC============
    const req2 = {
        body: {
            name: 'Organizer2',
            email: 'organizer2@gmail.com',
            password: 'Organizer321'
        }
    } as any;

    const res2 = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
    } as any;

    await UserController.loginUser(req2, res2);

    // console.log('response:', JSON.stringify(res2.json.mock.calls[0][0], null, 2));
    
    token2 = res2.json.mock.calls[0][0].accessToken;    
    // console.log("token: ", token2);


    // ============NOT ORGANIZER ACC============
    const notOrganizerReq = {
        body: {
            name: 'Attendee',
            email: 'attendee@gmail.com',
            password: 'Attendee123'
        }
    } as any;

    const notOrganizerRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
    } as any;

    await UserController.loginUser(notOrganizerReq, notOrganizerRes);

    // console.log('response:', JSON.stringify(notOrganizerRes.json.mock.calls[0][0], null, 2));
    
    notOrganizerToken = notOrganizerRes.json.mock.calls[0][0].accessToken;    
    // console.log("token: ", token);
})

// ------------------------CREATE------------------------
describe('Organizer: Create an Event', () => {
    test("should return 201 when successfully create an event", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${token}`
            },
            body: {
                title: "AI & Data Science Summit",
                description: "Explore the future of artificial intelligence, machine learning, and big data analytics in enterprise.",
                location: "BNCC Headquarter",
                date: "2027-08-18",
                price: 175000,
                maxAttendees: 250,
                category: Category.conference,
                isPublished: true,
            }
        } as any

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize('organizer')  
        authorizeRole(req, res, next);

        await EventsController.createEvents(req, res);

        // console.log('response:', JSON.stringify(res.json.mock.calls[0][0], null, 2));

        expect(res.status).toHaveBeenCalledWith(201);
    });

    test("should return 401 if request without JWT token", async () => {
        const req = {
            headers: {
                authorization: ''
            }
        } as any;
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize('organizer')  
        authorizeRole(req, res, next);

        await EventsController.createEvents(req, res);

        expect(res.status).toHaveBeenCalledWith(401);
    });

    test("should return 403 if role is not organizer", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${notOrganizerToken}`
            },
            body: {
                title: "Eco-Friendly Beach Clean-up",
                description: "Join hands with local environmentalists to clean up the coast and learn about sustainable living.",
                location: "Kuta Beach, Bali",
                date: "2027-12-05",
                price: 0,
                maxAttendees: 150,
                category: Category.charity,
                isPublished: true,
            }
        } as any;
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize('organizer')  
        authorizeRole(req, res, next);

        await EventsController.createEvents(req, res);

        expect(res.status).toHaveBeenCalledWith(403);
    });

    test("should return 400 if zod validation fail", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${token}`
            },
            body: {
                title: "Eco-Friendly Beach Clean-up",
                description: "Join hands with local environmentalists to clean up the coast and learn about sustainable living.",
                location: "Kuta Beach, Bali",
                date: "2025-12-05",
                price: 0,
                maxAttendees: 150,
                category: Category.charity,
                isPublished: true,
            }
        } as any;
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize('organizer')  
        authorizeRole(req, res, next);

        await EventsController.createEvents(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
    });
});



// ------------------------EDIT------------------------
describe('Organizer: Edit an Event', () => {
    test("should return 200 when successfully edit own event", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${token}`
            },
            body: {
                title: "Web Development Workshop",
                description: "Hands-on workshop covering modern web development tools and frameworks.",
                location: "Binus @Kemanggisan",
                date: "2027-04-20",
                price: 150000,
                maxAttendees: 100,
                category: Category.workshop,
                isPublished: true,
            },
            params: {
                id: "3"
            }
        } as any

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize('organizer')  
        authorizeRole(req, res, next);

        await EventsController.updateEventsOrganizer(req, res);

        // console.log('response:', JSON.stringify(res.json.mock.calls[0][0], null, 2));

        expect(res.status).toHaveBeenCalledWith(200);
    });

    test("should return 403 if trying to edit other's event", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${token}`
            },
            body: {
                title: "Jazz Night Concert",
                description: "An evening of smooth jazz performed by talented local and international artists.",
                location: "Gelora Bung Karno",
                date: "2027-06-25",
                price: 200000,
                maxAttendees: 1000,
                category: Category.concert,
                isPublished: false
            },
            params: {
                id: "4"
            }
        } as any

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize('organizer')  
        authorizeRole(req, res, next);

        await EventsController.updateEventsOrganizer(req, res);

        // console.log('response:', JSON.stringify(res.json.mock.calls[0][0], null, 2));

        expect(res.status).toHaveBeenCalledWith(403);
    });
});



// ------------------------DELETE------------------------
describe('Organizer: Delete an Event', () => {
    test("should return 200 when successfully delete own event", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${token2}`
            },
            params: {
                id: "2"
            }
        } as any

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize('organizer')  
        authorizeRole(req, res, next);

        await EventsController.deleteEventsOrganizer(req, res);

        // console.log('response:', JSON.stringify(res.json.mock.calls[0][0], null, 2));

        expect(res.status).toHaveBeenCalledWith(200);
    });

    test("should return 404 if event is not found", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${token2}`
            },
            params: {
                id: "0"
            }
        } as any

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize('organizer')  
        authorizeRole(req, res, next);

        await EventsController.deleteEventsOrganizer(req, res);

        // console.log('response:', JSON.stringify(res.json.mock.calls[0][0], null, 2));

        expect(res.status).toHaveBeenCalledWith(404);
    });
});



// ------------------------UPDATE PUBLISH STATUS------------------------
describe('Organizer: Publish Event', () => {
    test("should return 200 when successfully published own event", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${token2}`
            },
            body: {
                isPublished: true
            },
            params: {
                id: "4"
            }
        } as any

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize('organizer')  
        authorizeRole(req, res, next);

        await EventsController.publishEventsOrganizer(req, res);

        // console.log('response:', JSON.stringify(res.json.mock.calls[0][0], null, 2));

        expect(res.status).toHaveBeenCalledWith(200);
    });

    test("should return 401 if request without JWT token", async () => {
        const req = {
            headers: {
                authorization: ''
            },
            body: {
                isPublish: true
            },
            params: {
                id: "4"
            }
        } as any

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize('organizer')  
        authorizeRole(req, res, next);

        await EventsController.publishEventsOrganizer(req, res);

        // console.log('response:', JSON.stringify(res.json.mock.calls[0][0], null, 2));

        expect(res.status).toHaveBeenCalledWith(401);
    });
});

afterAll(async () => {
    await prisma.events.deleteMany({
        where: { 
            title: 'Eco-Friendly Beach Clean-up' 
        }
    });
    await prisma.$disconnect();
});