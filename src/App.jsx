import { useState } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState([])

  return (
    <>
      <h1>Todo List</h1>
      <input type="text" placeholder='Добавить задачу...' />
      <button type="submit">Добавить</button>
      <div>
        <button type="submit">All</button>
        <button type="submit">Active</button>
        <button type="submit">Completed</button>
      </div>

      <ul>
        <li>Задача1</li>
        <button type="submit">Удалить</button>
      </ul>
    </>
  )
}

export default App
