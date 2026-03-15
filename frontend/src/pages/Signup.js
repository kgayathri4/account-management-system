import {useState} from "react"
import API from "../services/api"
import "../styles/main.css"
import { useNavigate } from "react-router-dom"

function Signup(){

 const [name,setName]=useState("")
 const [email,setEmail]=useState("")
 const [password,setPassword]=useState("")

 const navigate=useNavigate()

 const handleSignup = async () => {

  try{

   await API.post("/auth/signup",{
    name,
    email,
    password
   })

   alert("Signup successful")

   navigate("/login")

  }catch(error){
  console.log(error.response.data)
  alert(error.response?.data?.error || "Signup failed")
}

 }

 return(

 <div className="container">

 <h2>Create Account</h2>

 <input placeholder="Name" onChange={e=>setName(e.target.value)}/>
 <input placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
 <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)}/>

 <button onClick={handleSignup}>Sign Up</button>

 </div>

 )
}

export default Signup