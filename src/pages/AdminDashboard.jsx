import { useEffect, useState } from "react";
import API from "../api/api";

export default function AdminDashboard() {
  const [songs, setSongs] = useState([]);
  const [form, setForm] = useState({ title: "", artist: "" });
  const loadSongs = async () => {
    const res = await API.get("/songs"); // get all songs
    setSongs(res.data);
  };
  const addSong = async () => {
    await API.post("/songs", form); // post song
    loadSongs();
  };
  const deleteSong = async (id) => {
    await API.delete(`/songs/${id}`); // delete with id
    loadSongs();
  };

  // update song

  useEffect(() => {
    loadSongs();
  }, []);
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <input placeholder="Title" onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <input placeholder="Artist" onChange={(e) => setForm({ ...form, artist: e.target.value })} />
      <button onClick={addSong}>Add Song</button>
      <ul>
        {songs.map((s) => (
          <li key={s.id}>
            {s.title} - {s.artist}
            <button onClick={() => deleteSong(s.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>  
    ); 
}
