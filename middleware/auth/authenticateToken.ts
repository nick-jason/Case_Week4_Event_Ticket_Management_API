import type { NextFunction, Request, Response } from 'express';
import jwt, { type JwtPayload } from "jsonwebtoken"
import type { Role } from '@prisma/client'

export const authenticateToken = (req:Request, res:Response, next:NextFunction) => {
    const {authorization} = req.headers

    if(!authorization){
        return res.status(401).json({
            message: 'Token is needed'
        })
    }

    const token = authorization.split(' ')[1]
    if(token == null){
        return res.status(401).json({
            message: 'Invalid token'
        })
    }

    const secret = process.env.ACCESS_TOKEN_SECRET
    if (!secret) throw new Error('Missing ACCESS_TOKEN_SECRET')

    try{
        const jwtDecode = jwt.verify(token, secret) as JwtPayload | string

        if (typeof jwtDecode === 'string' || !jwtDecode) {
            return res.status(401).json({ message: 'Unauthorized' })
        }

        const payload = jwtDecode as JwtPayload

        req.user = {
            id: Number(payload.id),
            email: String(payload.email),
            name: String(payload.name),
            role: payload.role as Role
        }
    }
    catch(error){
        return res.status(401).json({
            message: 'Unauthorized'
        })
    }
    next()
}