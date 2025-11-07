import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [editindex, setEditindex] = useState(null);
  const [edittask, setEdittask] = useState('');
  const [completestate, setCompletestate] = useState('not completed');
  function handleadd(e) {
    e.preventDefault()
    // if (input.trim() === '' || date.trim() === '' || time.trim() === '') {
    //   return;
    // }
    setTasks([...tasks,input + date +time])
    setInput('')
    setDate('')
    setTime('')
  }
  function handledelete(e) {
    e.preventDefault();
    const index = e.target.id; 
    setTasks(tasks.filter((_, i) => i !== Number(index))); 
  }
  function handleedit(e) {
    e.preventDefault();
    const index = e.target.id;
    setEditindex(Number(index));
    setEdittask(tasks[index]);
  }
  function handlesave(e) {
    e.preventDefault();
    const updatedTasks = [...tasks];
    updatedTasks[editindex] = edittask;
    setTasks(updatedTasks);
    setEditindex(null);
    setEdittask('');
  }
  function handlecomplete(e)
  {
    e.preventDefault();
    const index = e.target.id;
    if (completestate.includes(Number(index))) {
      setCompletestate(completestate.filter(i => i !== Number(index)));
    } else {
      setCompletestate([...completestate, Number(index)]);
    }
  }


  return (
    <>
        <h1>Todo App</h1>
        <input onChange={(e) => { setInput(e.target.value) }} id='intask' value={input} type="text" placeholder="Add todo..." />
        <input onChange={(e) => { setDate(e.target.value) }} type="date" value={date} id='datepick' />
        <input onChange={(e) => { setTime(e.target.value) }} type="time" value={time} id='timepick' />

        <button onClick={handleadd} >Add</button>
        <ul id='tasklist' >
          {tasks.map((task, index) => (editindex === index ?
            <li key={index}>
              <input type="text" value={edittask} onChange={(e) => setEdittask(e.target.value)} />
              <button id={index} className='save' onClick={handlesave}>Save</button>
            </li>
            :<li key={index}>{task}
              <button id={index} className='delete' onClick={handledelete} >Delete</button>
              <button id={index} className='edit' onClick={handleedit}>Edit</button>
              <button id={index} className='complete'    onClick={handlecomplete}>Complete</button>
            </li>
          ))}
        </ul>
    </>
  )
}

export default App
