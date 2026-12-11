import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
let counter = 0;

function App() {
  let [count, setCount] = useState(0);
  function addvalue() {
    console.log("hello mister");
    counter = counter + 1;   //this counter is not updated on the webpage variables are not changed on ui
    console.log(counter);
    setCount(count+1); // it refresh the whole dom therefore 
  }
  function removevalue(){
    if(count==0){
      count = 0;
    }
    else{
      count = count -1;
    }
    setCount(count);
  }
  return (
    <>
      <h1>Hello {counter} implemented by normal functions</h1>
      <h1>hello {count} this one is implemented by hooks</h1>
      <button onClick={addvalue}>add value</button>
      <button onClick={removevalue}>remove value</button>
    </>
  )
}

export default App
