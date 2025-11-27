"use client";

import { deleteTodo, toggleTodo } from "@/redux/Todoslice";
import { useSelector, useDispatch } from "react-redux";
import { Trash2, Edit2, CheckCircle2, Circle, ListTodo } from "lucide-react";

export default function TodoList({ setEditingTodo }) {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  if (todos.length === 0) {
    return (
      <div className="mt-10 flex flex-col items-center text-gray-400">
        <ListTodo size={48} className="mb-4 opacity-20" />
        <p className="text-lg">No tasks yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-2 mt-8">
      {todos.map((todo) => (
        <div
          key={todo.id}
          onClick={() => dispatch(toggleTodo(todo.id))}
          className={`group flex items-center justify-between p-2 rounded-xl transition-all cursor-pointer duration-300 ease-in-out ${todo.completed
            ? "bg-gray-100 border border-black"
            : "bg-gray-100"
            }`}
        >
          <div className="flex items-center gap-4">
            <button className="text-gray-400">
              {todo.completed ? (
                <CheckCircle2 size={22} className="text-green-500" />
              ) : (
                <Circle size={22} className="text-gray-300" />
              )}
            </button>

            <span
              className={`text-lg ${todo.completed
                ? "line-through text-gray-400"
                : "text-gray-700"
                }`}
            >
              {todo.title}
            </span>
          </div>

          <div className="flex gap-2 opacity-0 group-hover:opacity-100  duration-300 ease-in-out transition-all">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setEditingTodo(todo);
              }}
              className="p-2 hover:text-blue-500 cursor-pointer"
            >
              <Edit2 size={18} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                dispatch(deleteTodo(todo.id));
              }}
              className="p-2 hover:text-red-500 cursor-pointer"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
