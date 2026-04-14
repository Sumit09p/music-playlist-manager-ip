"use client";

import { useState } from "react";
import styles from "./Sidebar.module.css";

const initialPlaylists = [
  "Workout",
  "Chill",
  "Party",
  "Focus",
];

export default function Sidebar() {
  const [active, setActive] = useState("Workout");

  return (
    <div className={styles.sidebar}>
      <h2 className={styles.logo}>🎵 My Music</h2>

      <div className={styles.section}>
        <p className={styles.heading}>Playlists</p>

        {initialPlaylists.map((playlist) => (
          <div
            key={playlist}
            className={`${styles.item} ${
              active === playlist ? styles.active : ""
            }`}
            onMouseDown={() => setActive(playlist)}
          >
            {playlist}
          </div>
        ))}
      </div>
    </div>
  );
}