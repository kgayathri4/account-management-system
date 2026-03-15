import {useState} from "react"
import API from "../services/api"
import Navbar from "../components/Navbar"
import "../styles/main.css"

function SendMoney(){

 const [receiverId,setReceiverId]=useState("")
 const [amount,setAmount]=useState("")

 const send=async()=>{

 const token=localStorage.getItem("token")

 await API.post("/account/transfer",
 {receiverId,amount},
 {headers:{Authorization:`Bearer ${token}`}}
 )

 alert("Transfer Successful")

 }

 return(

 <>
 <Navbar/>

 <div className="container">

 <h2>Send Money</h2>

 <input placeholder="Receiver ID" onChange={e=>setReceiverId(e.target.value)}/>
 <input placeholder="Amount" onChange={e=>setAmount(e.target.value)}/>

 <button onClick={send}>Transfer</button>

 </div>

 </>
 )
}

export default SendMoney