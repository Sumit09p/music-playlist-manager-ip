import { Song } from "@/models/Song";

export const songs: Song[] = [
  new Song({
    image: "https://picsum.photos/200?random=1",
    title: "Dreams",
    artist: "Ambient Flow",
    album: "Chill Vibes",
    duration: 210,
    genre: "Chill",
    rating: 4,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  }),
  new Song({
    image: "https://picsum.photos/200?random=1",
    title: "Energy Rush",
    artist: "DJ Pulse",
    album: "Workout Hits",
    duration: 180,
    genre: "Workout",
    rating: 5,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  }),
  new Song({
    image: "https://picsum.photos/200?random=1",
    title: "Night Drive",
    artist: "Synthwave X",
    album: "Retro Future",
    duration: 240,
    genre: "Synthwave",
    rating: 5,
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  }),
];