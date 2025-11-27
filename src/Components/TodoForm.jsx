"use client";

import { useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { Plus, Save, X } from "lucide-react";
import { addTodo, updateTodoTitle } from "@/redux/Todoslice";

export default function TodoForm({ editingTodo, setEditingTodo }) {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  // Load selected todo into input when editing
  useEffect(() => {
    if (editingTodo) {
      setText(editingTodo.title);
    } else {
      setText("");
    }
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const title = text.trim();
    if (!title) return;

    if (editingTodo) {
      dispatch(
        updateTodoTitle({
          id: editingTodo.id,
          title,
        })
      );
      setEditingTodo(null);
    } else {
      dispatch(addTodo(title));
    }

    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 relative">
      <div className="relative">
        <input
          className="w-full px-3 py-2 pr-24 bg-white rounded-xl shadow-sm border-2 border-transparent transition-all duration-300 ease-in-out"
          placeholder="What needs to be done?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoFocus
        />

        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
          {editingTodo && (
            <button
              type="button"
              onClick={() => {
                setEditingTodo(null);
                setText("");
              }}
              className="p-2 text-gray-400 hover:text-red-500"
            >
              <X size={20} />
            </button>
          )}

          <button
            type="submit"
            disabled={!text.trim()}
            className={`p-2 rounded-lg ${text.trim()
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
          >
            {editingTodo ? <Save size={20} /> : <Plus size={20} />}
          </button>
        </div>
      </div>
    </form>
  );
}
