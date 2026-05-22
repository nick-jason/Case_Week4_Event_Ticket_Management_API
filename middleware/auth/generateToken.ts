import jwt from 'jsonwebtoken'

export const generateAccessToken = (payload:any) => {
    if (!process.env.ACCESS_TOKEN_SECRET) throw new Error('Missing ACCESS_TOKEN_SECRET')
    return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {expiresIn: '15m'})
}