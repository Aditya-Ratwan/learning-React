import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [{ id: 1, text: "hello-world" }]
};

export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(),
                text: action.payload,
            };
            state.todos.push(todo);
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((oneTodo) => oneTodo.id !== action.payload);
        },
        updateTodo: (state, action) => {
            state.todos = state.todos.map((oneTodo) =>
                oneTodo.id === action.payload.id
                    ? { ...oneTodo, text: action.payload.text }
                    : oneTodo
            );
        }
    }
});


export const {removeTodo,addTodo,updateTodo} = todoSlice.actions;
export default todoSlice.reducer;