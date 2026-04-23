import {useState}from 'react'
import { Link } from "react-router-dom";
export default function Header() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const login = (e) => {
        e.preventDefault();
        setIsLoggedIn(true);
    }
    const logout = () => {
        setIsLoggedIn(false);
    }
  return (
    <div>
        <header className="header">
        <div className="header-container">
            <Link to="index.html" className="logo">🎟️ EventShow</Link>
            {!isLoggedIn ? (
            <form id="loginForm" className="login-form" onSubmit={login}>
                <input type="text" id="username" placeholder="Usuario" required />
                <input type="password" id="password" placeholder="Contraseña" required />
                <button type="submit" className="btn-gaming">Login</button>
            </form>
            ) : (
            <div id="userInfo" className="user-info">
                <span id="userNameDisplay"></span>
                <button id="logoutBtn" className="btn-gaming logout-btn" onClick={logout}>Salir</button>
            </div>
            )}
        </div>
    </header>
    </div>
  )
}
