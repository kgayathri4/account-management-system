import {useState,useContext} from "react"
import API from "../services/api"
import {AuthContext} from "../context/AuthContext"
import "../styles/main.css"

function Login(){

 const {login} = useContext(AuthContext)
const [name,setName]=useState("")
 const [email,setEmail]=useState("")
 const [password,setPassword]=useState("")

 const handleLogin = async()=>{

 const res = await API.post("/auth/login",{name,email,password})

 localStorage.setItem("token",res.data.token)

 window.location="/dashboard"

 }

 return(

 <div className="container">

 <h2>Login</h2>

 <input placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
 <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)}/>
<input
 placeholder="Name"
 onChange={e=>setName(e.target.value)}
/>
 <button onClick={handleLogin}>Login</button>

 </div>

 )
}

export default Login