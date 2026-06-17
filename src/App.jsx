import React, { useState } from 'react'
import { X } from 'lucide-react';
function App() {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ title, details })
    // console.log(title,details);
    setTitle('');
    setDetails('');
    setTask(copyTask);
  }

  const deleteNote =(idx)=>{
    const copyTask = [...task];
    copyTask.splice(idx,1);
    setTask(copyTask)
  }

  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e) => {
        submitHandler(e);
      }} className='flex gap-6 p-10 lg:w-1/2 flex-col items-start'>
        <h1 className='text-4xl font-bold'>Add Notes</h1>
        <input type="text" placeholder='Enter Notes Heading'
          className='px-5 w-full font-medium py-2 border-3 outline-none rounded-2xl'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
          }} />
        <textarea type='text' placeholder='Write Details.......'
          className='px-5 w-full font-medium py-2 h-35 flex items-start flex-row border-3 outline-none rounded-2xl'
          value={details}
          onChange={(e) => {
            setDetails(e.target.value)
          }}
        ></textarea>
        <button className='bg-white active:bg-scale-70 w-full font-medium outline-none text-black px-5 py-2 rounded-2xl'>Add Note</button>
      </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start mt-5 gap-6 h-[90%] overflow-auto">
          {task.map(function (elem, idx) {
            return <div key={idx} className="flex justify-between flex-col items-start relative h-52 bg-cover bg-[url('https://pics.clipartpng.com/Yellow_Sticky_Note_PNG_Clip_Art-2383.png')] text-black pt-8 pb-4 px-3 w-40 rounded-2xl">
              <div>
                <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
                <p className='mt-2 leading-tight font-medium text-gray-500'>{elem.details}</p>
              </div>
              <button onClick={()=>{
                deleteNote(idx)
              }} className='w-full bg-red-600 cursor-pointer active:scale-85 py-1 text-xs rounded-2xl font-bold text-white'>Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
