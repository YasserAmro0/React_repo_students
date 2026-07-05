import React from 'react'
import { Link } from 'react-router-dom'



const Navbar = () => {
    return (
        <nav
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "15px 40px",
                background: "#222",
                color: "#fff",
            }}
        >
            <h2>My App</h2>

            <div style={{ display: "flex", gap: "20px" }}>
                <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
                    Home
                </Link>

                <Link to="/login" style={{ color: "#fff", textDecoration: "none" }}>
                    login
                </Link>

                <Link to="/signUp" style={{ color: "#fff", textDecoration: "none" }}>
                    signUp
                </Link>
                <Link to="/dashboard" style={{ color: "#fff", textDecoration: "none" }}>
                    dashboard
                </Link>

            </div>
        </nav>
    );
}

export default Navbar