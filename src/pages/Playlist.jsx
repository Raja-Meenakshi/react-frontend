import { useEffect, useState } from "react";
import API from "../api/api";

export default function Playlist() {
  const [playlist, setPlaylist] = useState([]);

  useEffect(() => {
    API.get("/playlist").then(res => setPlaylist(res.data));
  }, []);

  return (
    <div>
      <h2>🎧 My Playlist</h2>
      {playlist.map((s, i) => (
        <p key={i}>{s.title} - {s.artist}</p>
      ))}
    </div>
  );
}
