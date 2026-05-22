import colors from 'colors';
import type { NextFunction, Request, Response } from 'express';

const logger = (req:Request, res:Response, next:NextFunction) => {
    const msg = `${req.method} ${req.protocol}://${req.get('host')}${req.originalUrl}`

    switch (req.method) {
        case 'GET':
            console.log(colors.green(msg));
            break;
        case 'POST':
            console.log(colors.blue(msg));
            break;
        case 'PUT':
            console.log(colors.yellow(msg));
            break;
        case 'DELETE':
            console.log(colors.red(msg));
            break;
        default:
            console.log(colors.white(msg));
    }

    next();
};

export default logger;