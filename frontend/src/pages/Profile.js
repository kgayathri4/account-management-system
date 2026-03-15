import { useEffect, useState } from "react"
import API from "../services/api"
import Navbar from "../components/Navbar"

function Profile(){

 const [profile,setProfile] = useState({})

 useEffect(()=>{

  const fetchProfile = async ()=>{

   const res = await API.get("/account/profile")

   setProfile(res.data)

  }

  fetchProfile()

 },[])

 return(

 <div>

 <Navbar/>

 <div style={{padding:"40px"}}>

 <h2>User Profile</h2>

 <p><b>Name:</b> {profile.name}</p>

 <p><b>Email:</b> {profile.email}</p>

 <p><b>Balance:</b> ₹{profile.balance}</p>

 <p><b>Account Created:</b> {profile.created_at}</p>

 </div>

 </div>

 )

}

export default Profile