import { Link } from "react-router-dom"
import "./Home.css"

function Home() {

  return (
    <div className="home-container">

      <div className="overlay">

        <h1 className="title">MyBank Digital</h1>

        <p className="subtitle">
          Secure • Fast • Smart Banking
        </p>

        <div className="buttons">

          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>

          <Link to="/signup">
            <button className="signup-btn">Signup</button>
          </Link>

        </div>

      </div>

    </div>
  )

}

export default Home