"use client";

import { Song } from "@/models/Song";
import styles from "./SongList.module.css";

export default function SongList({
  songs,
  onPlay,
  view,
}: {
  songs: Song[];
  onPlay: (song: Song) => void;
  view: "list" | "grid";
}) {
  return (
    <div className={view === "grid" ? styles.grid : styles.container}>
      {songs.map((song, index) => (
        <div
          key={index}
          className={view === "grid" ? styles.card : styles.row}
          onClick={() => onPlay(song)}
        >
          {/* IMAGE */}
          <img src={song.image} alt={song.title} className={styles.image} />

          {/* INFO */}
          <div className={styles.info}>
            <p className={styles.title}>{song.title}</p>
            <p className={styles.artist}>{song.artist}</p>
          </div>

          {/* META (only in list view) */}
          {view === "list" && (
            <div className={styles.meta}>
              <span>{song.album}</span>
              <span>{song.genre}</span>
              <span>⭐ {song.rating}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}