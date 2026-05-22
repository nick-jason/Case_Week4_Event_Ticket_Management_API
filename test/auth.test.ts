import UserController from '../src/controller/users.controller.ts';
import prisma from '../src/lib/prisma.ts';


// ------------------------REGISTER------------------------
describe('User Registration', () => {
    test("should return 201 when user is registered", async () => {
        const req = {
            body: {
                name: 'John Doe',
                email: 'johndoe123@gmail.com',
                password: '123JohnDoe'
            }
        } as any;

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        await UserController.registerUser(req, res);

        expect(res.status).toHaveBeenCalledWith(201);
    });

    test('should return 409 if email already exists', async () => {
        const req = {
            body: {
                name: 'John Doe',
                email: 'johndoe123@gmail.com',
                password: 'JohnDoe123'
            }
        } as any;

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        await UserController.registerUser(req, res);

        expect(res.status).toHaveBeenCalledWith(409);
    });

    test('should return 400 if validation fails', async () => {
        const req = {
            body: {
                name: 'John Doe',
                email: 'example@gmail.com',
                password: 'test'
            }
        } as any;

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        await UserController.registerUser(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
    });
});


// ------------------------LOGIN------------------------
describe('User Login', () => {
    test("should return 200 when user login", async () => {
        const req = {
            body: {
                name: 'Admin',
                email: 'admin@evently.com',
                password: 'Admin123'
            }
        } as any;

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        await UserController.loginUser(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
    });

    test('should return 401 if password is wrong', async () => {
        const req = {
            body: {
                name: 'Admin',
                email: 'admin@evently.com',
                password: 'AdminWrong123'
            }
        } as any;

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        await UserController.loginUser(req, res);

        expect(res.status).toHaveBeenCalledWith(401);
    });

    test('should return 401 if email is not registered', async () => {
        const req = {
            body: {
                name: 'Admin',
                email: 'admin@gmail.com',
                password: 'Admin123'
            }
        } as any;

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        await UserController.loginUser(req, res);

        expect(res.status).toHaveBeenCalledWith(401);
    });
});

afterAll(async () => {
    await prisma.users.deleteMany({
        where: { 
            email: 'johndoe123@gmail.com' 
        }
    });
    await prisma.$disconnect();
});