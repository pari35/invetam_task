import Joi from "joi"
import { manageHabitService, getHabitsService, completeHabitService, getCompletedHabitsService } from "../services/habitService.js"

const manageHabitController = async (req, res) => {

    // Validation schema for Habit (user_id allowed now)
    const schema = Joi.object({
        user_id: Joi.number().required().messages({
            'number.base': 'User ID must be a number',
            'any.required': 'User ID is required'
        }),
        title: Joi.string().min(3).required().messages({
            'string.empty': 'Title is required',
            'any.required': 'Title is required'
        }),
        description: Joi.string().min(5).required().messages({
            'string.empty': 'Description is required',
            'any.required': 'Description is required'
        }),
        is_active: Joi.boolean().optional()
    });

    // Validate request body
    const { error, value } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }

    try {
        // Service call with validated data
        const habit = await manageHabitService(req.params.id, value);

        return res.status(201).json({
            success: true,
            message: "Habit created successfully",
            data: habit
        });

    } catch (err) {
        console.error("Error in manageHabitController:", err);
        return res.status(500).json({
            success: false,
            message: err.message || "Internal Server Error"
        });
    }
}

const getHabitsController = async (req, res) => {
    try {
        // Pass validated data to service
        const getHabits = await getHabitsService(req);
        res.status(201).json({
            success: true,
            data: getHabits
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        });
    }

}

const completeHabitController = async (req, res) => {
    try {
        const habitId = req.params.id;

        // Validation
        if (!habitId) {
            return res.status(400).json({
                success: false,
                message: "Habit ID is required"
            });
        }

        const parsedHabitId = parseInt(habitId);

        if (isNaN(parsedHabitId)) {
            return res.status(400).json({
                success: false,
                message: "Habit ID must be a valid number"
            });
        }

        // Call service with habitId only
        const completeHabitDetails = await completeHabitService(parsedHabitId);

        return res.status(201).json({
            // success: true,
            // message: "Habit marked as completed",
            data: completeHabitDetails
        });

    } catch (err) {
        console.error("Error in completeHabitController:", err.message);

        return res.status(500).json({
            success: false,
            message: err.message || "Internal Server Error"
        });
    }
}

const getCompletedHabitsController = async (req, res) => {
    try {

        let habitId = req.params.id
        let date = req.params.date

        const getCompletedHabitsData = await getCompletedHabitsService(habitId, date)
        console.log("getCompletedHabitsData",getCompletedHabitsData);
        
        if (getCompletedHabitsData === true) {
            return res.status(200).json({
                success: true,
                message: "Habit is completed for this day",
                completed: true
            });
        }

        return res.status(200).json({
            success: true,
            message: "Habit is NOT completed for this day",
            completed: false
        })

    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        });
    }

}

export {
    manageHabitController,
    getHabitsController,
    completeHabitController,
    getCompletedHabitsController
}