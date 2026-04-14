export class Song {
  image: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  genre: string;
  rating: number;
  url: string;

  constructor(data: {
    image: string;
    title: string;
    artist: string;
    album: string;
    duration: number;
    genre: string;
    rating: number;
    url: string;
  }) {
    this.image = data.image;
    this.title = data.title;
    this.artist = data.artist;
    this.album = data.album;
    this.duration = data.duration;
    this.genre = data.genre;
    this.rating = data.rating;
    this.url = data.url;
  }

  updateRating(newRating: number) {
    this.rating = newRating;
  }

  getDisplayName() {
    return `${this.title} • ${this.artist}`;
  }
}