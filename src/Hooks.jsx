import React from 'react'
import { useState } from 'react'

const Hooks = () => {
    const [user, setUser] = useState("Nidhish")
    const [inputvalue, setInputvalue] = useState("")
    const ChangeUser=()=>{
        setUser(inputvalue)
    }
    
  return (
    <>
    <div>Value of user is {user}</div>
    <input type="text" value={inputvalue} onChange={(e)=>{
        setInputvalue(e.target.value)
    }}/>
    <button onClick={ChangeUser}>Change User</button>
    </>
  )
}

export default Hooks