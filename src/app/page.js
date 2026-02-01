"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const res = await fetch("/api/tasks");
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Failed to load tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    if (!title.trim()) return;
    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, status: "pending" }),
      });
      if (res.ok) {
        setTitle("");
        setDescription("");
        fetchTasks();
      }
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  const toggleStatus = async (task) => {
    const newStatus = task.status === "pending" ? "completed" : "pending";
    try {
      const res = await fetch(`/api/tasks/${task._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) fetchTasks();
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
      if (res.ok) fetchTasks();
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <main className="max-w-xl mx-auto py-10 px-5 font-sans">
      <h1 className="text-3xl font-bold border-b-2 border-gray-100 pb-3 mb-8">
        Todo App
      </h1>

      {/* Input Group */}
      <div className="flex flex-col gap-3 mb-8">
        <input
          className="p-3 rounded-md border border-gray-300 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="p-3 rounded-md border border-gray-300 min-h-[80px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          placeholder="Description (Optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          onClick={addTask}
          className="p-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md transition-colors"
        >
          Add Task
        </button>
      </div>

      <hr className="border-gray-100 my-6" />

      {/* Task List */}
      {loading ? (
        <p className="text-center text-gray-500 animate-pulse">Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p className="text-center text-gray-400">No tasks yet. Add one above!</p>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task._id}
              className={`p-4 border rounded-lg shadow-sm transition-all ${
                task.status === "completed" ? "bg-gray-50 border-gray-200" : "bg-white border-gray-100"
              }`}
            >
              <div className="mb-3">
                <h3
                  className={`text-lg font-semibold transition-all ${
                    task.status === "completed" ? "line-through text-gray-400" : "text-black"
                  }`}
                >
                  {task.title}
                </h3>
                {task.description && (
                  <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => toggleStatus(task)}
                  className="px-3 py-1.5 text-sm rounded border border-gray-300 text-black bg-white hover:bg-gray-200 transition-colors"
                >
                  {task.status === "completed" ? "Mark Pending" : "Mark Done"}
                </button>
                <button
                  onClick={() => deleteTask(task._id)}
                  className="px-3 py-1.5 text-sm rounded border border-red-100 text-white bg-red-500 hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}