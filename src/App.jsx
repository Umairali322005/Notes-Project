import React, { useState } from 'react'

const App = () => {
  const [title, settitle] = useState('')
  const [details, setdetails] = useState('')
  const [task, settask] = useState([])
  function submithandler(e){
    if(title=='' && details==''){
      alert("Please fill complete Details");
      return;
    }
      e.preventDefault();
      const copyTask={title,details};
      settask([...task,copyTask]);
      settitle('')
      setdetails('')
  }
  function deleteNote(idx){
    const copyTask=[...task];
    copyTask.splice(idx,1);
    settask(copyTask);
  }
  return (
    <div className='lg:p-10 bg-black h-screen text-white'>
      <form onSubmit={(e)=>{
        submithandler(e)
      }} className='lg:flex lg:flex-col'>
        <h2 className='lg:w-1/3 text-white px-7 py-2 text-center font-bold bg-gray-600 lg:rounded-2xl'>Add your Notes</h2>
        <div  className='flex flex-col lg:w-1/3 p-2'><input onChange={(e)=>{
          settitle(e.target.value);
        }} className='py-3 px-7 outline-none border-2 rounded-2xl mb-5' type="text" placeholder='Enter Heading' value={title} />
        <textarea onChange={(e)=>{
          setdetails(e.target.value)
        }} className='h-30 outline-none border-2 rounded-2xl px-7 py-2' placeholder='Enter Details Here' value={details}></textarea>
        <button onClick={()=>{
           console.log(title,details)
        }} className='flex justify-center text-black font-bold text-2xl bg-white py-3 rounded-full mt-5 cursor-pointer'>Add Task</button></div>

        <div className=' ml-4 lg:ml-10 '>
          <h3 className=' text-3xl font-bold'>Recent Notes</h3>
          <div className='flex gap-5 mt-5 flex-wrap'> {task.map((elem,idx)=>{
            
               return  <div key={idx}className='bg-white border-0 rounded-2xl h-40 w-30 lg:p-2 flex flex-col justify-between'>
            <h3 className='text-black font-bold leading-tight '>{elem.title}</h3>
            <p className='text-black font-light leading-tight h-30'>{elem.details}</p>
            <button onClick={()=>{
              deleteNote(idx);
            }} className='flex justify-center items-center py-1 px-4 bg-red-500 color white cursor-pointer rounded-full'>Delete</button>
          </div>
         })}</div>
        
        </div>
        
      </form>
    </div>
  )
}

export default App