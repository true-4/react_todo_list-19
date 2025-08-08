import React, { useState, useEffect } from 'react';
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem('tasks')
    return storedTasks ? JSON.parse(storedTasks) : []
  });

  const [newTask, setNewTask] = useState('')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks])

  const handleAddTask = () => {
    if (newTask.trim() === '') return
    const newTaskObj = {
      id: Date.now(),
      text: newTask,
      completed: false,
    }
    setTasks([...tasks, newTaskObj])
    setNewTask('')
  }

  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleComplete = (id) => {setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task))}

  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') return true
    if (filter === 'Active') return !task.completed
    if (filter === 'Completed') return task.completed
    return true
  })

  return (
    <>
      <h1>ToDo List</h1>
      
      <input
        type = "text"
        value = {newTask}
        onChange = {(ev) => setNewTask(ev.target.value)}
        placeholder = "Добавить задачу..."
        onKeyDown = {(ev) => ev.key === 'Enter' && handleAddTask()}
      />
      <button onClick = {handleAddTask}>Добавить</button>
      
      <div style={{ marginTop: '20px' }}>
        <button onClick = {() => setFilter('All')} disabled = {filter === 'All'}>All</button>
        <button onClick = {() => setFilter('Active')} disabled = {filter === 'Active'}>Active</button>
        <button onClick = {() => setFilter('Completed')} disabled = {filter === 'Completed'}>Completed</button>
      </div>

      <ul>
        {filteredTasks.map(task => (
          <li key = {task.id}>
            <div>
              <input
                type="checkbox"
                checked = {task.completed}
                onChange = {() => toggleComplete(task.id)}
              />
              <span>
                {task.text}
              </span>
            </div>
            <button onClick = {() => handleDelete(task.id)}>Удалить</button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App;