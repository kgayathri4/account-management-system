import {useEffect,useState} from "react"
import API from "../services/api"
import Navbar from "../components/Navbar"
import "../styles/main.css"

function Statement(){

 const [transactions,setTransactions]=useState([])

 useEffect(()=>{

 const token=localStorage.getItem("token")

 API.get("/account/statement",{
 headers:{Authorization:`Bearer ${token}`}
 })
 .then(res=>setTransactions(res.data))

 },[])

 return(

 <>
 <Navbar/>

 <div className="dashboard">

 <h2>Account Statement</h2>

 <table>

 <thead>
 <tr>
 <th>Date</th>
 <th>Type</th>
 <th>Amount</th>
 <th>Sender</th>
 <th>Receiver</th>
 </tr>
 </thead>

 <tbody>

 {transactions.map((t,i)=>(
 <tr key={i}>
 <td>{t.created_at}</td>
 <td className={t.transaction_type==="credit"?"credit":"debit"}>
 {t.transaction_type}
 </td>
 <td>₹{t.amount}</td>
 <td>{t.sender_id}</td>
 <td>{t.receiver_id}</td>
 </tr>
 ))}

 </tbody>

 </table>

 </div>

 </>
 )
}

export default Statement