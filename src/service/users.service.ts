import UsersRepository from "../repository/users.repository.ts"
import AppError from "../utils/AppError.ts"

class UsersService{
    static async getAllUsers(){
        const users = await UsersRepository.getAllUsers()

        if(!users || users.length === 0){
            const error = new AppError(`There is no event yet`, 404)
            throw error
        }

        return users
    }

    static async getUser(email:string){
        const user = await UsersRepository.getUser(email)

        if(!user){
            const error = new AppError(`Email not found`, 404)
            throw error
        }
        
        return user
    }

    static async getUserAuthorize(email:string){
        const user = await UsersRepository.getUser(email)

        if(!user){
            const error = new AppError(`User not registered`, 401)
            throw error
        }
        
        return user
    }

    static async logoutUser(email:string, data:any){
        const user = await UsersRepository.updateUser(email, data)

        if(!user){
            const error = new AppError(`Invalid Refresh Token`,404)
            throw error
        }

        return user
    }

    static async registerUser(data:any){
        return UsersRepository.registerUser(data)
    }

    static async updateUser(email:string, data:any){
        return UsersRepository.updateUser(email, data)
    }
}

export default UsersService;