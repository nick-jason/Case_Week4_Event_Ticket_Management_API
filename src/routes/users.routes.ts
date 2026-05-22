import express from 'express'
import UserController from "../controller/users.controller.ts"
import { authenticateToken } from '../../middleware/auth/authenticateToken.ts'
import { authorize } from '../../middleware/auth/permission.ts'
import { rateLimiter } from '../../middleware/rateLimiter.ts'

const router = express.Router()

router.get("/auth", authenticateToken, UserController.getUser)
router.post("/auth/register", rateLimiter, UserController.registerUser)
router.post("/auth/login", rateLimiter, UserController.loginUser)
router.post("/auth/token", UserController.token)
router.post("/auth/logout", authenticateToken, UserController.logoutUser)

router.get("/admin/users", authenticateToken, authorize("admin"), UserController.getAllUsers)
router.put("/admin/users/role", authenticateToken, authorize("admin"), UserController.AssignUserRole)

export default router