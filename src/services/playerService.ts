import { Song } from "@/models/Song";

import { Stack } from "@/utils/Stack";

const history = new Stack<Song>();

let audio: HTMLAudioElement | null = null;

let currentIndex = 0;
let playlist: Song[] = [];

export let isShuffle = false;
export let repeatMode: "none" | "one" | "all" = "none";

// ✅ SET PLAYLIST
export function setPlaylist(songs: Song[]) {
  playlist = songs;
}

// ✅ PLAY BY INDEX
export function playSongAtIndex(index: number) {
  if (!playlist.length) return;

  if (!audio) audio = new Audio();

  // ✅ PUSH previous song to history
  if (playlist[currentIndex]) {
    history.push(playlist[currentIndex]);
  }

  currentIndex = index;
  const song = playlist[currentIndex];

  audio.pause();
  audio.src = song.url;

  audio.play().catch(console.error);
  audio.onended = () => {
  if (repeatMode === "one") {
    playSongAtIndex(currentIndex);
  } else {
    nextSong();
  }
};
}

// ✅ PAUSE
export function pauseSong() {
  if (audio) audio.pause();
}

// ✅ RESUME
export function resumeSong() {
  if (audio) audio.play().catch(console.error);
}

// ✅ NEXT
export function nextSong() {
  if (!playlist.length) return;

  if (isShuffle) {
    currentIndex = Math.floor(Math.random() * playlist.length);
  } else {
    currentIndex++;
  }

  if (currentIndex >= playlist.length) {
    if (repeatMode === "all") currentIndex = 0;
    else return;
  }

  playSongAtIndex(currentIndex);
}

// ✅ PREVIOUS
export function prevSong() {
  const prev = history.pop();

  if (!prev) return;

  const index = playlist.findIndex((s) => s.title === prev.title);

  if (index !== -1) {
    playSongAtIndex(index);
  }
}

// ✅ SHUFFLE
export function toggleShuffle() {
  isShuffle = !isShuffle;
}

// ✅ REPEAT
export function toggleRepeat() {
  if (repeatMode === "none") repeatMode = "all";
  else if (repeatMode === "all") repeatMode = "one";
  else repeatMode = "none";
}