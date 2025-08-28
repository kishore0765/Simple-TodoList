import React from 'react'
import { useRef,useState } from 'react'

const App = () => {

  const [title,SetTitle]= useState('')

  const [tasks,SetTasks] = useState([]);
  
  const nextId = useRef(1)

  const addTask = () => {
    const text = title.trim();
    if(!text) return
    SetTasks((prev)=>[...prev,{
      id:nextId.current++,
      title:text,
      completed:false
    }])
    SetTitle("")
  }

  const markComplete = (id) =>{
    SetTasks((prev)=>
      prev.map((t)=>(t.id ===id?{...t,completed:true}:t))
    )
  }

  const markPending = (id) =>{
    SetTasks((prev)=>
      prev.map((t)=>(t.id ===id?{...t,completed:false}:t))
    )
  }

  const deleteTask = (id) =>{
    SetTasks((prev)=>prev.filter((t)=>t.id !==id))
  }
 
  const pending = tasks.filter((t)=> t.completed == false)
  const completed = tasks.filter((t)=> t.completed == true)
    
  return (

    <div className='min-h-screen bg-gray-50 text-gray-900 p-15'>

      <h1 className='font-bold text-5xl text-center mb-10' >Todo List 📝</h1>

      <div className='flex flex-col sm:flex-row items-center justify-center gap-3 mb-8'>

        <input type="text" value={title} placeholder='Enter your Task'
        onChange={(e)=>SetTitle(e.target.value)}
        className='w-full sm:w-96 bg-white text-black rounded border border-gray-300 p-3 shadow-sm' />

        <button className="w-full sm:w-auto bg-black text-white rounded px-5 py-3 shadow-sm hover:bg-gray-900"
        onClick={addTask}>
          Add Task
        </button >
      </div>



      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto'>

        <div className='border border-gray-200 rounded-2xl p-5 bg-white shadow-sm'>

          <h1 className='text-xl font-bold mb-4'>Pending Tasks</h1>
          
          {pending.length === 0 ? (
            <p className="text-sm text-gray-500">No pending tasks yet.</p>
          ): (
            <ul className='space y-3'>
              {pending.map((t)=>(
                <li key={t.id} className='flex items-center justify-between gap-3 border border-gray-100 rounded-xl p-3'>
                  <span className='text-base'>{t.title}</span>
                  <div className="flex items-center gap-2">
                    <button className="text-sm rounded-lg px-3 py-2 border border-gray-300" onClick={()=>markComplete(t.id)}>Complete</button>
                    <button className="text-sm rounded-lg px-3 py-2 border border-gray-300" onClick={()=>deleteTask(t.id)}>Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>


        <div className='border border-gray-200 rounded-2xl p-5 bg-white shadow-sm'>
          <h1 className='text-xl font-bold mb-4'>Tasks Completed!</h1>
          {completed.length === 0 ? (
            <p className="text-sm text-gray-500">Nothing completed yet.</p>
          ): (
            <ul className='space y-3'>
              {completed.map((t)=>(
                <li key={t.id} className="flex items-center justify-between gap-3 border border-gray-100 rounded-xl p-3">
                  <span className="text-base line-through">{t.title}</span>
                  <div className='flex items-center gap-2'>
                    <button className='text-sm rounded-lg px-3 py-2 border border-gray-300' onClick={()=>markPending(t.id)}>Undo</button>
                    <button className='text-sm rounded-lg px-3 py-2 border border-gray-300' onClick={()=>deleteTask(t.id)}>Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export default App