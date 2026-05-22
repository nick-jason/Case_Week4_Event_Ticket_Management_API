import UserController from '../src/controller/users.controller.ts';
import EventsController from '../src/controller/events.controller.ts';
import { authorize } from '../middleware/auth/permission.ts';
import { authenticateToken } from '../middleware/auth/authenticateToken.ts';
import { Category, Role } from "@prisma/client";


// ========================================EVENT CONTROL========================================
let adminToken : string;
let notAdminToken : string;

beforeAll(async () => {
    // admin
    const req = {
        body: {
            name: 'Admin',
            email: 'admin@evently.com',
            password: 'Admin123'
        }
    } as any;

    const adminRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
    } as any;

    await UserController.loginUser(req, adminRes);
    
    adminToken = adminRes.json.mock.calls[0][0].accessToken;
    // console.log(adminToken);

    // not admin
    const notAdminReq = {
        body: {
            name: 'Organizer',
            email: 'organizer@gmail.com',
            password: 'Organizer123'
        }
    } as any;

    const notAdminRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
    } as any;

    await UserController.loginUser(notAdminReq, notAdminRes);
    notAdminToken = notAdminRes.json.mock.calls[0][0].accessToken;
    // console.log(notAdminToken);
})

// ------------------------GET ALL------------------------
describe('Admin: Get All Events', () => {
    test("should return 200 when successfully get all events", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${adminToken}`
            }
        } as any

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize('admin')  
        authorizeRole(req, res, next);

        await EventsController.getAllEvents(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
    });

    test("should return 403 if role is not admin", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${notAdminToken}`
            }
        } as any

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize('admin')  
        authorizeRole(req, res, next);

        await EventsController.getAllEvents(req, res);

        expect(res.status).toHaveBeenCalledWith(403);
    });
});


// ------------------------UPDATE------------------------
describe('Admin: Update Events', () => {
    test("should return 200 when successfully updated an event", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${adminToken}`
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

        const authorizeRole = await authorize('admin')  
        authorizeRole(req, res, next);

        await EventsController.updateEventsAdmin(req, res);

        // console.log('response:', JSON.stringify(res.json.mock.calls[0][0], null, 2));

        expect(res.status).toHaveBeenCalledWith(200);
    });
});


// ------------------------DELETE------------------------
describe('Admin: Delete Event', () => {
    test("should return 200 when successfully delete an event", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${adminToken}`
            },
            params: {
                // sesuaikan dengan database
                id: "5"
            }
        } as any

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = authorize('admin')  
        authorizeRole(req, res, next);

        await EventsController.deleteEventsAdmin(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
    });

    test("should return 403 if role is not admin", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${notAdminToken}`
            },
            params: {
                // sesuaikan dengan database
                id: "1"
            },
        } as any

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize("admin")  
        authorizeRole(req, res, next);

        await EventsController.deleteEventsAdmin(req, res);

        expect(res.status).toHaveBeenCalledWith(403);
    });
});




// ========================================USER CONTROL========================================

// ------------------------GET ALL------------------------
describe('Admin: Get All Users', () => {
    test("should return 200 when successfully get all users", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${adminToken}`
            }
        } as any

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize('admin')  
        authorizeRole(req, res, next);

        await UserController.getAllUsers(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
    });

    test("should return 403 if role is not admin", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${notAdminToken}`
            }
        } as any

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        const next = jest.fn();

        authenticateToken(req, res, next);

        const authorizeRole = await authorize('admin')  
        authorizeRole(req, res, next);

        await UserController.getAllUsers(req, res);

        expect(res.status).toHaveBeenCalledWith(403);
    });
});


// ------------------------UPDATE ROLE------------------------
describe('Admin: Update User Role', () => {
    test("should return 200 when successfully update user role", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${adminToken}`
            },
            body: {
                email: "attendee@gmail.com",
                role: Role.admin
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

        const authorizeRole = await authorize('admin')  
        authorizeRole(req, res, next);

        await UserController.AssignUserRole(req, res);

        // console.log('response:', JSON.stringify(res.json.mock.calls[0][0], null, 2));

        expect(res.status).toHaveBeenCalledWith(200);
    });

    test("should return 404 if email is not found", async () => {
        const req = {
            headers: {
                authorization: `Bearer ${adminToken}`
            },
            body: {
                email: "notanemail@gmail.com",
                role: Role.admin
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

        const authorizeRole = await authorize('admin')  
        authorizeRole(req, res, next);

        await UserController.AssignUserRole(req, res);

        // console.log('response:', JSON.stringify(res.json.mock.calls[0][0], null, 2));

        expect(res.status).toHaveBeenCalledWith(404);
    });
});