import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Dashboard from "./pages/Dashboard"
import SendMoney from "./pages/SendMoney"
import Statement from "./pages/Statement"
import Profile from "./pages/Profile"

import ProtectedRoute from "./components/ProtectedRoute"

function App(){

return(

<BrowserRouter>

<Routes>

{/* Default route */}
<Route path="/" element={<Home/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/signup" element={<Signup/>}/>

<Route path="/dashboard" element={
<ProtectedRoute>
<Dashboard/>
</ProtectedRoute>
}/>

<Route path="/send" element={
<ProtectedRoute>
<SendMoney/>
</ProtectedRoute>
}/>

<Route path="/statement" element={
<ProtectedRoute>
<Statement/>
</ProtectedRoute>
}/>

<Route path="/profile" element={
<ProtectedRoute>
<Profile/>
</ProtectedRoute>
}/>

</Routes>

</BrowserRouter>

)
}

export default App