import {useEffect,useState} from "react"
import API from "../services/api"
import Navbar from "../components/Navbar"
import "../styles/main.css"

function Dashboard(){

 const [balance,setBalance]=useState(0)

 useEffect(()=>{

 const token = localStorage.getItem("token")

 API.get("/account/balance",{
 headers:{Authorization:`Bearer ${token}`}
 })
 .then(res=>setBalance(res.data.balance))

 },[])

 return(

 <>
 <Navbar/>

 <div className="dashboard">

 <h2>Dashboard</h2>

 <p className="balance">₹{balance}</p>

 </div>
 </>

 )
}

export default Dashboard