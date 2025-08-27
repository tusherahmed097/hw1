
import { useState } from 'react'
import './App.css'

function App() {

 const [number,setNumber] = useState(0)
  
 const increment = () =>{
  if(number < 10){
    setNumber(number + 1)
  }else{setNumber(number)}
 };

 const decrement = () =>{
  if (number > 0){
    setNumber(number-1)
  }else{
    setNumber(number)
  }
 }

  return (
<div>
  <h1>count </h1>

   {number}

  <button onClick={increment} style={{margin:"10px"}} >Increment</button>


  <button onClick={decrement}>Decrement</button>
  

</div>
  )
}

export default App
