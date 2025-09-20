import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";


const HomePage: React.FC = () => {

  const [list,setList] = useState([])


  
  useEffect(()=>{

    const data  = async ()=>{
    
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/todos/`)
      setList(res.data)
    }
    data()
  }
  
  ,[])

  console.log(list)

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-200 flex flex-col items-center p-8">
      {/* Header */}
      <div className="flex justify-between items-center w-full max-w-3xl mb-6">
        <h1 className="text-3xl font-extrabold text-gray-800">To do List</h1>
        <Link to="/add">
          <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg shadow hover:bg-indigo-700 transition">
             Add Task
          </button>
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto w-full max-w-3xl bg-white shadow-lg rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-indigo-600 text-white">
              <th className="px-6 py-3 text-sm font-semibold">#</th>
              <th className="px-6 py-3 text-sm font-semibold">Task</th>
              <th className="px-6 py-3 text-sm font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {list.map((todo, idx) => (
              <tr
                key={todo.id}
                className={`cursor-pointer ${
                  idx % 2 === 0 ? "bg-gray-50" : "bg-white"
                } hover:bg-indigo-50 transition`}
              >
                <td className="px-6 py-3 text-gray-700 font-medium">
                  <Link to={`/detail/${todo.id}`}>{todo.id}</Link>
                </td>
                <td className="px-6 py-3 text-gray-800">
                  <Link to={`/detail/${todo.id}`}>{todo.title}</Link>
                </td>
                <td className="px-6 py-3">
                  <Link to={`/detail/${todo.id}`}>
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${
                        todo.completed == true
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {todo.completed ? "completed" :"Pending"}
                    </span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HomePage;
