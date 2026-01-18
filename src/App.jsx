import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let user="Nidhish"
  const age=19

  const abc=()=>{
    console.log(user)
    console.log("Button clicked")
    user="New user"
    console.log(user)
  }

  return (
    <>
      <h1>Helllo {user}, you are {age} years old.</h1>
      <button onClick={abc}>Change user</button>
    </>
  )
}

export default App
