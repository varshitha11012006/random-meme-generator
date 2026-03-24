import React, { useState } from "react";
import "./Dashboard.css";

function Dashboard({ setIsLoggedIn }) {
  const [meme, setMeme] = useState("");

  // New API
  const getMemeImage = async () => {
    try {
      const res = await fetch("https://meme-api.com/gimme");
      const data = await res.json();
      setMeme(data.url);
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="dashboard">
      <div className="header">
        <h2>Meme Generator 😂</h2>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <button className="generate-btn" onClick={getMemeImage}>
        Generate Meme
      </button>

      {meme && (
        <div className="meme">
          <img src={meme} alt="meme" />
        </div>
      )}
    </div>
  );
}

export default Dashboard;