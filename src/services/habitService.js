import { myHabits, manageHabit, completeHabit, completedHabits } from "../repositories/habitRepository.js"

const manageHabitService = async (id, value) => {
    try {

        const { user_id, title, description, is_active } = value

        const habitData = {
            user_id: user_id,
            title: title,
            description: description,
            is_active: is_active,
            created_at: new Date(),
        }

        let manageHabitDetails = await manageHabit(id, habitData)
        return manageHabitDetails
    } catch (err) {
        console.error('Error in manage task habit service:', err.message);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
        });
    }
}

const getHabitsService = async (req) => {

    let filters = {
        searchHabit: req.params.searchHabit || '',  // Changed to single search parameter
    }

    const pagination = {
        page: parseInt(req.query?.page) || 1,
        limit: parseInt(req.query?.limit) || 10
    }

    let myHabitsDetails = await myHabits(req.user.user_id, filters, pagination)
    return myHabitsDetails

}

const completeHabitService = async (habitId) => {
    try {

        let habitCompletionsData = {
            habit_id: habitId,
            completion_date: new Date(),
            created_at: new Date()
        }
        let completeHabitDetails = await completeHabit(habitCompletionsData)
        return completeHabitDetails
    } catch (err) {
        console.error('Error in complete habit service:', err.message);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
        });
    }
}

const getCompletedHabitsService = async (habitId, date) => {


    let completedHabitsDetails = await completedHabits(habitId, date)
    return completedHabitsDetails

}

export {
    manageHabitService,
    getHabitsService,
    completeHabitService,
    getCompletedHabitsService
}