

import express from "express";
import { manageHabitController, getHabitsController, completeHabitController, getCompletedHabitsController } from "../controllers/habitController.js";

const router = express.Router()

router.post('/createHabit', manageHabitController)

router.post('/:id/complete', completeHabitController)

router.get('/getMyHabits', getHabitsController)

router.get('/:id/status/:date', getCompletedHabitsController)

router.put('/updateHabit/:id', manageHabitController)

export default router



