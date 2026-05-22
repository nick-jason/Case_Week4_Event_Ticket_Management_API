import EventsController from '../src/controller/events.controller.ts';

// ------------------------GET PUBLISHED EVENTS------------------------
describe('All: Get All Unpublished Events', () => {
    test("should return 200 when successfully get all unpublished events", async () => {
        const req = {} as any
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        await EventsController.getPublishedEvents(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
    });
});


// ------------------------GET EVENT DETAILS------------------------
describe('All: Get an Event Details', () => {
    test("should return 200 when successfully an event details", async () => {
        const req = {
            params: {
                id: "3"
            }
        } as any
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        await EventsController.getOneEvent(req, res);

        const detail = res.json.mock.calls[0][0];
        // console.log(detail)

        expect(res.status).toHaveBeenCalledWith(200);
    });

    test("should return 404 if event is not found", async () => {
        const req = {
            params: {
                id: "0"
            }
        } as any
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        } as any;

        await EventsController.getOneEvent(req, res);

        const detail = res.json.mock.calls[0][0];
        // console.log(detail)

        expect(res.status).toHaveBeenCalledWith(404);
    });
});