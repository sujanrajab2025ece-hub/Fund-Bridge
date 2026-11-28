
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login button clicked!");
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#eaf1f8",
      fontFamily: "Arial"
    }}>

      <div style={{
        width: "380px",
        padding: "35px",
        background: "white",
        borderRadius: "15px",
        boxShadow: "0 5px 25px rgba(0,0,0,0.1)"
      }}>

        <h1 style={{ color: "#14558a", textAlign: "center" }}>
          FundBridge
        </h1>

        <h2 style={{ textAlign: "center" }}>Welcome Back!</h2>

        <p style={{ textAlign: "center", color: "#777" }}>
          Login to your account
        </p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            Login
          </button>

        </form>

        <p style={{ textAlign: "center", marginTop: "20px" }}>
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>

        <p style={{ textAlign: "center" }}>
          <Link to="/">Back to Home</Link>
        </p>

      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "10px 0 20px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  boxSizing: "border-box"
};

const buttonStyle = {
  width: "100%",
  padding: "13px",
  background: "#14558a",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "16px"
};

export default Login;
