import { Link } from "react-router-dom"

function Navbar(){

 const logout = () => {
  localStorage.removeItem("token")
  window.location = "/login"
 }

 return (

 <div style={{
  display:"flex",
  justifyContent:"space-between",
  alignItems:"center",
  padding:"15px 40px",
  background:"linear-gradient(90deg,#004aad,#00aaff)",
  color:"white",
  fontWeight:"bold"
 }}>

 <h2>💳 MyBank</h2>

 <div style={{display:"flex",gap:"30px"}}>

  <Link to="/dashboard" style={{color:"white",textDecoration:"none"}}>Dashboard</Link>

  <Link to="/send" style={{color:"white",textDecoration:"none"}}>Send Money</Link>

  <Link to="/statement" style={{color:"white",textDecoration:"none"}}>Statement</Link>

  <Link to="/profile" style={{color:"white",textDecoration:"none"}}>User Profile</Link>

<button
 onClick={logout}
 style={{
  background:"#3756CA",
  color:"white",
  border:"none",
  padding:"8px 14px",
  borderRadius:"6px",
  cursor:"pointer",
  fontWeight:"bold"
 }}
>
 Logout
</button>

 </div>

 </div>

 )
}

export default Navbar