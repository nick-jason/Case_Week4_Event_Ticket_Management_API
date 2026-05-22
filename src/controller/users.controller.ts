import UserService from "../service/users.service.ts";
import { UserValidateSchema } from "../validator/users.validator.ts";
import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken";
import { generateAccessToken } from "../../middleware/auth/generateToken.ts";
import type { Request, Response } from 'express';
import AppError from "../utils/AppError.ts";

class UserController{
    // ---------------------------ALL---------------------------
    static async getUser(req:Request, res:Response): Promise<void>{
        try{
            const user = await UserService.getUser(req.user!.email)

            res.status(200).json({
                message: `Login as ${user.name}`,
                data: user 
            })
        } catch(error:any) {
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async loginUser(req:Request, res:Response){
        try{
            const {email, password} = req.body
            const user = await UserService.getUserAuthorize(email);
            const isMatch = await bcrypt.compare(password, user!.password);
            
            if(!user){
                return res.status(401).json({
                    message: "Email is not registered"
                })
            }

            if(!isMatch){
                return res.status(401).json({
                    message: "Wrong password"
                })
            }

            const payload = {
                id: user.id,
                email: user.email,
                role: user.role
            }

            if (!process.env.REFRESH_TOKEN_SECRET) {
                return res.status(500).json({ message: 'Missing REFRESH_TOKEN_SECRET' })
            }

            const accessToken = generateAccessToken(payload)
            const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET)
            const data = {
                ...user,
                refreshToken: refreshToken
            }
            UserService.updateUser(user.email, data)

            res.status(200).json({
                message: "Login success",
                data: {
                    name: data.name,
                    email: data.email,
                    role: data.role
                },
                accessToken: accessToken,
                refreshToken: refreshToken
            })

        } catch(error:any) {
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async logoutUser(req:Request, res:Response){
        try{
            const {email} = req.body
            const refreshToken = null
            await UserService.logoutUser(email, {refreshToken})

            res.status(200).json({
                message: "Logout success"
            })

        } catch(error:any){
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async registerUser(req:Request, res:Response){
        try{
            const parsed = UserValidateSchema.safeParse(req.body)
            if(!parsed.success){
                return res.status(400).json({
                    message: parsed.error.flatten().fieldErrors,
                })
            }
            
            const value = parsed.data
            const userData = await UserService.getUser(value.email).catch(() => null);
            
            if(userData){
                return res.status(409).json({
                    message: 'Email already registered'
                })
            }

            const hash = await bcrypt.hash(value.password, 13)
            const data = {
                ...value,
                password: hash,
            }

            const user = await UserService.registerUser(data)

            res.status(201).json({
                message: "User registerd",
                data: {
                    name: user.name,
                    email: user.email,
                    role: user.role,
                }
            })
        } catch(error:any){
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async token(req:Request, res:Response){
        try{
            const {refreshToken} = req.body
            if (!process.env.REFRESH_TOKEN_SECRET) {
                return res.status(500).json({ message: 'Missing REFRESH_TOKEN_SECRET' })
            }
                
            jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (error:any, user:any) => {
                if(error) {
                    return res.status(403).json({
                        message: error.message
                    })
                }

                const payload = {
                    email: user.email,
                    role: user.role
                }

                const accessToken = generateAccessToken(payload)

                res.status(200).json({
                    data: {
                        email: user.email,
                        role: user.role
                    },
                    accessToken: accessToken
                })
            })
        } catch(error:any){
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    // ---------------------------ADMIN---------------------------
    static async getAllUsers(req:Request, res:Response){
        try{
            const users = await UserService.getAllUsers()
            
            res.status(200).json({
                message: "Success getting all users",
                data: users
            });
        } catch(error:any) {
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }

    static async AssignUserRole(req:Request, res:Response){
        try{
            const {email, role} = req.body
            const userData = await UserService.getUser(email)

            const validRole = ['attendee', 'organizer', 'admin']
            if(!validRole.includes(role)){
                return res.status(400).json({
                    message: 'Invalid role'
                })
            }

            const user = await UserService.updateUser(email, {role})

            res.status(200).json({
                message: "User role updated",
                data: {
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            })

        } catch(error:any){
            res.status(error.statusCode || 500).json({
                message: error.message
            })
        }
    }
}

export default UserController