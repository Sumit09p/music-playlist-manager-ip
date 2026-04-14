"use client";

import { Song } from "@/models/Song";
import styles from "./PlayerBar.module.css";
import {
  pauseSong,
  resumeSong,
  nextSong,
  prevSong,
} from "@/services/playerService";
import {
  toggleShuffle,
  toggleRepeat,
  isShuffle,
  repeatMode,
} from "@/services/playerService";

export default function PlayerBar({
  song,
  isPlaying,
  setIsPlaying,
  songs,
  setCurrentSong,
}: {
  song: Song | null;
  isPlaying: boolean;
  setIsPlaying: (v: boolean) => void;
  songs: Song[];
  setCurrentSong: (s: Song) => void;
}) {
  if (!song) return null;

  const togglePlay = () => {
    if (isPlaying) {
      pauseSong();
      setIsPlaying(false);
    } else {
      resumeSong();
      setIsPlaying(true);
    }
  };

  // ✅ FIX: Sync UI with next
  const handleNext = () => {
    nextSong();

    const currentIndex = songs.findIndex((s) => s.title === song.title);
    const nextIndex = (currentIndex + 1) % songs.length;

    setCurrentSong(songs[nextIndex]);
  };

  // ✅ FIX: Sync UI with prev
  const handlePrev = () => {
    prevSong();

    const currentIndex = songs.findIndex((s) => s.title === song.title);
    const prevIndex = currentIndex === 0 ? 0 : currentIndex - 1;

    setCurrentSong(songs[prevIndex]);
  };

  return (
    <div className={styles.player}>
      <div className={styles.info}>
        <img src={song.image} className={styles.image} />
        <div>
          <p>{song.title}</p>
          <p className={styles.artist}>{song.artist}</p>
        </div>
      </div>

      {/* CONTROLS */}
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
  <button
    onClick={toggleShuffle}
    style={{ color: isShuffle ? "#2563eb" : "#aaa" }}
  >
    🔀
  </button>

  <button onClick={handlePrev}>⏮</button>

  <button onClick={togglePlay} className={styles.button}>
    {isPlaying ? "⏸" : "▶"}
  </button>

  <button onClick={handleNext}>⏭</button>

  <button
    onClick={toggleRepeat}
    style={{ color: repeatMode !== "none" ? "#2563eb" : "#aaa" }}
  >
    🔁
  </button>
</div>
    </div>
  );
}