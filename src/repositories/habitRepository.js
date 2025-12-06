import prisma from "../lib/prisma.js"

const manageHabit = async (id, habitData) => {
    try {
        // update if id 
        if (id) {
            const habitDetails = await prisma.habits.update({
                where: {
                    habit_id: parseInt(id)
                },
                data: habitData
            })
            return habitDetails
        }

        const habitDetails = await prisma.habits.create({
            data: habitData
        })
        return habitDetails
    } catch (error) {
        console.error("Error manage habit   :", error);
        throw error;
    }
}

const myHabits = async (userId, filters, pagination) => {
    try {

        const { searchUser } = filters;
        const { page, limit } = pagination;
        const skip = (page - 1) * limit;


        let whereConditions = {
            user_id: userId
        }

        const habitsCnt = await prisma.habits.findMany({
            where: whereConditions,
            include: {
                habit_completions: true
            }
        })

        // Get customers with pagination
        const habits = await prisma.habits.findMany({
            where: whereConditions,
            include: {
                habit_completions: true
            },
            skip,
            take: limit
        })

        return {
            habits,
            pagination: {
                total: habitsCnt.length,
                page,
                limit,
                pages: Math.ceil(habitsCnt.length / limit)
            }
        }

    } catch (error) {
        console.error("Error get user:", error.message);
        throw error;
    }
}

const completeHabit = async (habitCompletionsData) => {
    try {

        // check if alredy completed
        const existHabitDetails = await prisma.habit_completions.findFirst({
            where: {
                habit_id: habitCompletionsData.habit_id,
                completion_date: habitCompletionsData.completion_date
            }
        });

        if (existHabitDetails) {
            return {
                success: false,
                message: "Habit is already completed for this day"
            };
        }

        const habitComDetails = await prisma.habit_completions.create({
            data: habitCompletionsData
        });

        return habitComDetails;

    } catch (error) {
        console.error("Error complete habit:", error);
        throw error; // ✔ send back to service to handle
    }
}

const completedHabits = async (habitId, date) => {
    try {

        const jsDate = new Date(date)
        const completions = await prisma.habit_completions.findMany({
            where: {
                habit_id: parseInt(habitId),
                completion_date: new Date(date)
            },
        })

        return completions.length > 0

    } catch (error) {
        console.error("Error in get completed habits:", error.message);
        throw error;
    }
}
export {
    manageHabit,
    myHabits,
    completeHabit,
    completedHabits
}