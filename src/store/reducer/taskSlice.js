import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    task: []
}

const taskSlice = createSlice({
    name: 'task',
    initialState,
    reducers: {
        addTask (state, actions) {
            state.task.push(actions.payload)
        },
        removeTask (state, actions) {
            state.task = state.task.filter((elem) => elem != actions.payload)
        }
    }
})

export const { addTask, removeTask } = taskSlice.actions 
export default taskSlice.reducer