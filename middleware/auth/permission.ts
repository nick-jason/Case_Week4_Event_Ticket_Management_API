import type { NextFunction, Request, Response } from 'express';

export const authorize = (...roles:any) => {
    return (req:Request, res:Response, next:NextFunction) => {
        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }
        if(!roles.includes(req.user!.role)){
            return res.status(403).json({
                message: "Access Denied"
            })
        }
        next()
    }
}