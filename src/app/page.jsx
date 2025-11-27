"use client";
import Navbar from "@/Components/Navbar";
import TodoForm from "@/Components/TodoForm";
import TodoList from "@/Components/TodoList";
import { useState } from "react";

export default function Home() {
  const [editingTodo, setEditingTodo] = useState(null);
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-2xl mx-auto p-6 md:p-10">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Tasks</h1>
          <p className="text-gray-500 mb-6">Manage your daily goals</p>

          <TodoForm editingTodo={editingTodo} setEditingTodo={setEditingTodo} />
          <TodoList setEditingTodo={setEditingTodo} />
        </div>
      </main>
    </div>
  );
}
