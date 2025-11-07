import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [editIndex, setEditIndex] = useState(null)
  const [editTask, setEditTask] = useState('')
  const [completedTasks, setCompletedTasks] = useState([])

  // Add task with proper object structure
  function handleAdd(e) {
    e.preventDefault()
    
    if (input.trim() === '') {
      alert('Please enter a task')
      return
    }

    const newTask = {
      id: Date.now(), // Unique ID instead of index
      text: input,
      date: date,
      time: time,
      completed: false
    }

    setTasks([...tasks, newTask])
    setInput('')
    setDate('')
    setTime('')
  }

  // Delete task
  function handleDelete(taskId) {
    setTasks(tasks.filter(task => task.id !== taskId))
    setCompletedTasks(completedTasks.filter(id => id !== taskId))
  }

  // Edit task
  function handleEdit(taskId) {
    const taskToEdit = tasks.find(task => task.id === taskId)
    setEditIndex(taskId)
    setEditTask(taskToEdit.text)
  }

  // Save edited task
  function handleSave() {
    setTasks(tasks.map(task => 
      task.id === editIndex ? { ...task, text: editTask } : task
    ))
    setEditIndex(null)
    setEditTask('')
  }

  // Toggle complete
  function handleComplete(taskId) {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ))
    
    setCompletedTasks(prev => 
      prev.includes(taskId) 
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    )
  }

  return (
    <div className="app">
      <h1>Todo App</h1>
      
      <form onSubmit={handleAdd} className="input-form">
        <input 
          onChange={(e) => setInput(e.target.value)} 
          value={input} 
          type="text" 
          placeholder="Add todo..." 
          required
        />
        <input 
          onChange={(e) => setDate(e.target.value)} 
          type="date" 
          value={date} 
        />
        <input 
          onChange={(e) => setTime(e.target.value)} 
          type="time" 
          value={time} 
        />
        <button type="submit">Add</button>
      </form>

      <ul className='task-list'>
        {tasks.length === 0 ? (
          <p className="no-tasks">No tasks yet. Add one above!</p>
        ) : (
          tasks.map((task) => (
            <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              {editIndex === task.id ? (
                <div className="edit-mode">
                  <input 
                    type="text" 
                    value={editTask} 
                    onChange={(e) => setEditTask(e.target.value)} 
                    autoFocus
                  />
                  <button onClick={handleSave} className='save'>Save</button>
                  <button onClick={() => setEditIndex(null)} className='cancel'>Cancel</button>
                </div>
              ) : (
                <>
                  <div className="task-content">
                    <span className="task-text">{task.text}</span>
                    <div className="task-details">
                      {task.date && <small>Date: {task.date}</small>}
                      {task.time && <small>Time: {task.time}</small>}
                    </div>
                  </div>
                  <div className="task-actions">
                    <button 
                      onClick={() => handleComplete(task.id)} 
                      className={`complete ${task.completed ? 'completed' : ''}`}
                    >
                      {task.completed ? 'Undo' : 'Complete'}
                    </button>
                    <button 
                      onClick={() => handleEdit(task.id)} 
                      className='edit'
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(task.id)} 
                      className='delete'
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))
        )}
      </ul>

      {/* Statistics */}
      {tasks.length > 0 && (
        <div className="stats">
          Total: {tasks.length} | 
          Completed: {completedTasks.length} |
          Pending: {tasks.length - completedTasks.length}
        </div>
      )}
    </div>
  )
}

export default App