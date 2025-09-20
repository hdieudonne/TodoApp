
import { Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/Home'
import AddTodoForm from './pages/AddForm'
import TaskDetail from './pages/TaskDetails'


function App() {


  return (
    <div>
      <Routes>
        <Route path='/' element={<HomePage/>}  />
        <Route path='/add' element={<AddTodoForm/>}  />
        <Route path='/detail/:id'  element={<TaskDetail/>}  />
      </Routes>

    </div>
  )
}

export default App
