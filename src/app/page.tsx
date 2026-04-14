"use client";

import { useState, useEffect } from "react";
import MainLayout from "@/components/layout/MainLayout";
import SongList from "@/components/playlist/SongList";
import { songs } from "@/data/songs";
import { Song } from "@/models/Song";
import PlayerBar from "@/components/player/PlayerBar";
import {
  setPlaylist,
  playSongAtIndex,
} from "@/services/playerService";

export default function Home() {
  const [view, setView] = useState<"list" | "grid">("list");
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // ✅ FIXED: inside component
  useEffect(() => {
    setPlaylist(songs);
  }, []);

  const handlePlay = (song: Song) => {
    const index = songs.findIndex((s) => s.title === song.title);
    playSongAtIndex(index);

    setCurrentSong(song);
    setIsPlaying(true);
  };

  return (
    <MainLayout
      player={
        <PlayerBar
          song={currentSong}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          songs={songs}
          setCurrentSong={setCurrentSong}
        />
      }
    >
      <h1 style={{ marginBottom: "20px" }}>All Songs</h1>

      {/* CLEAN TOGGLE */}
      <div className="toggle">
        <button
          className={view === "list" ? "active" : ""}
          onClick={() => setView("list")}
        >
          ☰
        </button>
        <button
          className={view === "grid" ? "active" : ""}
          onClick={() => setView("grid")}
        >
          ⬛
        </button>
      </div>

      <SongList songs={songs} onPlay={handlePlay} view={view} />
    </MainLayout>
  );
}