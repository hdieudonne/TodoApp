import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

const TaskDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [task, setTask] = useState<Task | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState("");
  const [editedDescription, setEditedDescription] = useState("");

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/todos/${id}/`);
        setTask(res.data);
        setEditedTitle(res.data.title);
        setEditedDescription(res.data.description);
      } catch (error) {
        console.error("Failed to fetch task:", error);
      }
    };
    fetchTask();
  }, [id]);

  const toggleStatus = async () => {
    if (!task) return;
    try {
      await axios.patch(`${import.meta.env.VITE_API_URL}/todos/${task.id}/`, { completed: !task.completed });
      setTask({ ...task, completed: !task.completed });
    } catch (error) {
      console.error("Failed to toggle status:", error);
    }
  };

  const saveEdit = async () => {
    if (!task) return;
    try {
      const res = await axios.put(`${import.meta.env.VITE_API_URL}/todos/${task.id}/`, {
        title: editedTitle,
        description: editedDescription,
        completed: task.completed,
      });
      setTask(res.data);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const deleteTask = async () => {
    if (!task) return;
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/todos/${task.id}/`);
        navigate("/");
      } catch (error) {
        console.error("Failed to delete task:", error);
      }
    }
  };

  if (!task) return <p className="p-6">Loading task...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-200 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Task Detail</h1>
        <div className="space-y-4">
          <p><span className="font-semibold">ID:</span> {task.id}</p>
          <p>
            <span className="font-semibold">Title:</span>{" "}
            {isEditing ? (
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                className="px-2 py-1 border rounded w-full"
              />
            ) : (
              task.title
            )}
          </p>
          <p>
            <span className="font-semibold">Description:</span>{" "}
            {isEditing ? (
              <textarea
                value={editedDescription}
                onChange={(e) => setEditedDescription(e.target.value)}
                className="px-2 py-1 border rounded w-full"
              />
            ) : (
              task.description
            )}
          </p>
          <p>
            <span className="font-semibold">Status:</span>{" "}
            <span
              className={`px-3 py-1 text-sm font-semibold rounded-full ${
                task.completed ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
              }`}
            >
              {task.completed ? "Completed" : "Pending"}
            </span>
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <button
            onClick={toggleStatus}
            className="w-full bg-blue-300 text-white py-2 rounded-lg shadow  transition"
          >
            Mark as {task.completed ? "Pending " : "Completed "}
          </button>

          {isEditing ? (
            <button
              onClick={saveEdit}
              className="w-full bg-green-600 text-white py-2 rounded-lg shadow  transition"
            >
              Save
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="w-full bg-blue-400 text-white py-2 rounded-lg shadow  transition"
            >
              Edit Task
            </button>
          )}

          <button
            onClick={deleteTask}
            className="w-full bg-red-400 text-white py-2 rounded-lg shadow  transition"
          >
            Delete Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
