import { useState } from 'react'
import './App.css'
function App() {
const [color, setColor] = useState("black")
  return (
    <>
      <div className='w-full min-h-screen duration-200' style={{backgroundColor : color}}>
          <div className='fixed flex flex-wrap justify-center inset-x-0 px-2 bottom-12
          '>
            <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-xl'>
              <button onClick={() => setColor("red")} className='bg-orange-500'>red</button>
            </div>

          </div>
      </div>
    </>
  )
}

export default App
