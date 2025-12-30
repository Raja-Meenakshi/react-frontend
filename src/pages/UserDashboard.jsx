import { useEffect, useState } from "react";
import API from "../api/api";

export default function UserDashboard() {
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    API.get("/songs").then(res => setSongs(res.data));
  }, []);

  const addToPlaylist = async (song) => {
    await API.post("/playlist", song);
    alert("Added to playlist");
  };

  return (
    <div>
      <h2>User Dashboard</h2>
      {songs.map(song => (
        <div key={song.id}>
          {song.title} - {song.artist}
          <button onClick={() => addToPlaylist(song)}>➕</button>
        </div>
      ))}
    </div>
  );
}

