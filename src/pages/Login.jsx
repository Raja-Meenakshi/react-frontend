import { useState } from "react";
import API from "../api/api";
//import "./login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const res = await API.post("/auth/login", { email, password });
    const token = res.data.token;

    const payload = JSON.parse(atob(token.split(".")[1]));
    localStorage.setItem("token", token);
    localStorage.setItem("role", payload.role);
window.location.href = payload.role === "admin" ? "/admin" : "/user";
  };

  return (
    <div className="login">
      <h2>🎵 Song App Login</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={login}>Login</button>
      <p>enjoy the songs...</p>
    </div>
  );
}
