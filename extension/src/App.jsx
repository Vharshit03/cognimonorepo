import { useState } from 'react'


function App(){

  const [noteContent,SetnoteContent] = useState('')

  function handleClick(){
    
  }

  return (
    <div className='w-full h-full ' >
      <header className='flex gap-1 items-center'>
      <img src="/icon2.png" alt='logo' className='w-10 h-10' />
      <h2 className='font-semibold  font-serif text-2xl text-sky-700' >CogniLink</h2>
      </header>
      
      <div className='flex flex-col gap-2 mt-5 items-center justify-center'>
    
      <label className='text-white font-bold font-serif'>Add a Quick note</label>
      <textarea
      value={noteContent}
      onChange={(e)=>SetnoteContent(e.target.value)}
      placeholder="Write a tag, keyword, keynote..."
      className='text-gray-300 p-3 w-[90%] font-serif border-2 border-gray-700 mx-auto focus:outline-none focus:ring-2 focus:ring-sky-500'
      />
    
      <button onClick={handleClick} className='bg-green-600 p-1 rounded-md'>Save it</button>
      </div>
    </div>
  )
}

export default App
