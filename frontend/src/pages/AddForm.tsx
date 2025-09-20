import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const AddTodoForm: React.FC = () => {
  const [title, setTitle] = useState("");
  const [description,setDescription] = useState("")
  const navigate = useNavigate()

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!title.trim() || !description.trim()) return;

  try {
    await axios.post(`${import.meta.env.VITE_API_URL}/todos/`, {
      title,
      description
    });
    alert(`New Task Added: ${title} - ${description}`);
    setTitle("");
    setDescription("");
    navigate("/");
  } catch (error) {
    console.error("Failed to add task:", error);
    alert("Failed to add task. See console for details.");
  }
};


  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 items-center bg-white shadow-md p-4 rounded-lg"
    >
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter a new task..."
        className="px-4 py-2 border rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />

      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="a description ....."
        className="px-4 py-2 border rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
      <button
        type="submit"
        className="bg-indigo-600 text-white px-5 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
      >
        Add
      </button>
    </form>
  );
};

export default AddTodoForm;
