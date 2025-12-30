import { Link } from "react-router-dom";
export default function Navbar() {
  const role = localStorage.getItem("role");
  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };
  return (
    <nav>
      <h3>🎧 SongApp</h3>
      {role === "admin" && <Link to="/admin">Admin</Link>}
      {role === "user" && <Link to="/user">Dashboard</Link>}
      {role === "user" && <Link to="/playlist">Playlist</Link>}
      <button onClick={logout}>Logout</button>
    </nav>
  );
}
