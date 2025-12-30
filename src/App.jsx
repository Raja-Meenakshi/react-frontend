import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import Playlist from "./pages/Playlist";
import Navbar from "./components/Navbar";
function App() {
  const role = localStorage.getItem("role");
return (
    <BrowserRouter>
      {role && <Navbar />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={role === "admin" ? <AdminDashboard /> : <Navigate to="/" />} />
        <Route path="/user" element={role === "user" ? <UserDashboard /> : <Navigate to="/" />} />
        <Route path="/playlist" element={<Playlist />} />
      </Routes>
    </BrowserRouter>
  ); }
export default App;
