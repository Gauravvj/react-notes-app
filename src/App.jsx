import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    
    copyTask.push({ title, details })
    setTask(copyTask)
    
    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx, 1)
    setTask(copyTask)
    
  }


  return (
    <div className='h-screen lg:flex bg-black text-white'>
      
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='flex flex-col lg:w-1/2  p-10 items-start gap-5'>
        <h1 className='text-3xl font-bold'>Add Notes</h1>

          <input
          type="text"
          className='px-5  w-full font-medium outline-none py-3 border-2 rounded'
          placeholder='Enter Notes Heading'
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)          
          }
        />


        <textarea
          type="text"
          className='px-5 flex items-start flex-row py-3 w-full font-medium h-32 outline-none border-2 rounded'
          placeholder='Enter Details'
          value={details}
          onChange={(e) =>
            setDetails(e.target.value)          
          }
        />
        <button className='bg-white active:scale-95 w-full font-medium text-black rounded px-5 py-3'>Add Note</button>


      </form>
      <div className=' lg:1/2 p-10 lg:border-l-2'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap justify-start items-start gap-5 h-[90%] mt-6 overflow-auto '>
          {task.map(function (elem, idx) {
            return <div key={idx} className=" flex justify-between flex-col items-start relative h-55 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
              <div>
                <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
                <p className='mt-5 leading-tight text-xs font-medium text-gray-700'>{elem.details} </p>
              </div>
              <button onClick={() => {
                deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
            </div>
            
        })}
        </div>
      </div>
    </div>
  )
}

export default App