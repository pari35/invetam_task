import express from "express";
import { registerUserController } from "../controllers/userController.js";

import userRoutes from './userRoutes.js'
import habbitRoutes  from './habbitRoutes.js'
import { authMiddleware } from "../middlewares/authMidleware.js";

const router = express.Router()

// make routes
router.use('/user', userRoutes)

router.use('/habit', authMiddleware, habbitRoutes)

export default router 