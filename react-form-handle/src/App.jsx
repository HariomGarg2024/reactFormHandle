import React from 'react'
import { useState } from 'react'
const App = () => {

  const [title, setTitle] = useState()
  const [detail, setDetail] = useState()

  const [task, setTask] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault()
    // console.log("form submitted by ", title)

    const copyTask = [...task]
    copyTask.push({title,detail})
    setTask(copyTask)
    // console.log(copyTask)
    console.log(task)
    setDetail('')
    setTitle('')
  }
  return (
    <div className='h-screen w-full lg:flex w-200 bg-black text-white'>
    <form onSubmit={(e)=>{submitHandler(e)}} className='flex flex-col gap-4 p-10 text-4xl lg:w-1/2 '>
      <h1 className='font-bold'>Add Notes</h1>
      {/* title input */}
      <input
       type="text" 
       placeholder='Enter notes heading'
       className='p-5 border-2 font-medium rounded-2xl outline-none'
       value={title}
       onChange={(e)=> {
        setTitle(e.target.value)
       }}
       />
       {/* larger input field */}
      <textarea
      type ='text'
      placeholder='Write details here'
      value={detail}
      onChange={(e)=>{
        setDetail(e.target.value)
      }}
      className='p-5 py-2 h-32 font-medium border-2  rounded-2xl'>
      </textarea>
      <button className='bg-white active:scale-95 text-black px-5 py-2 rounded bg-amber-50'>Add Note</button>
    </form>
      <div className=' p-10 bg-gray-600 lg:w-1/2 lg:border-l-2'>
      <h1 className='text-4xl font-bold font-bold '>Recent Notes: </h1>
        <div className='flex flex-wrap gap-5 mt-5 h-full overflow-auto'>
          {task.map(function(elem, idx){

            return <div key= {idx} className='h-53 w-40 rounded-xl bg-cover bg-[url(./image.png)] text-black p-4'>
              <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
              <p className='mt-2 font-medium leading-tight text-gray-500'>{elem.detail}</p>
            </div>
          })}
        </div>
      </div>
    </div>
    
  )
}

export default App