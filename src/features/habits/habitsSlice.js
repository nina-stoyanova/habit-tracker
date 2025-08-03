import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    habits: [], // each habit is { id, name, completedDates: [] }
};

const habitsSlice = createSlice({
    name: 'habits',
    initialState,
    reducers: {
        addHabit: (state, action) => {
            state.habits.push({
                id: Date.now(),
                name: action.payload,
                completedDates: [],
            });
        },
        toggleCompletion: (state, action) => {
            const { id, date } = action.payload;
            const habit = state.habits.find((h) => h.id === id);
            if (!habit) return;
            const i = habit.completedDates.indexOf(date);
            if (i === -1) habit.completedDates.push(date);
            else habit.completedDates.splice(i, 1);
        },
        deleteHabit: (state, action) => {
            state.habits = state.habits.filter((h) => h.id !== action.payload);
        },
    },
});

export const { addHabit, toggleCompletion, deleteHabit } = habitsSlice.actions;
export default habitsSlice.reducer;
