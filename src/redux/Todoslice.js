import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push({
        id: Date.now(),
        title: action.payload,
        completed: false,
      });
    },

    deleteTodo: (state, action) => {
      return state.filter((t) => t.id !== action.payload);
    },

    toggleTodo: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },

    updateTodoTitle: (state, action) => {
      const { id, title } = action.payload;
      const todo = state.find((t) => t.id === id);
      if (todo) todo.title = title;
    },
  },
});

export const { addTodo, deleteTodo, toggleTodo, updateTodoTitle } =
  todoSlice.actions;

export const todoReducer = todoSlice.reducer;
