import React,{useState,useContext} from 'react'
import UserContext from '../context/userContext'

function login() {
    const [username,setUsername] = useState("");
    const [password,SetPassword] = useState("");

    const {setUser} = useContext(UserContext)
    const handleSubmit = (e)=>{
        e.preventDefault
        setUser({username,password});
    }
  return (
    <div>
        <h2>Login</h2>
        <input type="text" value={username} onChange={(e)=>setUsername(e.target.value)} placeholder='UserName'/> <br />
        <input type="text" value={password} onChange={(e)=>SetPassword(e.target.value)} placeholder='Password'/>
        <button onClick={handleSubmit}>Submit</button>
        <br />
        <br />
    </div>
  )
}

export default login