// BOOKS
export const ReadingStatus = {
  finished: "Finished",
  reading: "Reading",
  pending: "Pending",
} as const;
export type ReadingStatus = (typeof ReadingStatus)[keyof typeof ReadingStatus];

// PROJECTS
export const ProjectStatus = {
  done: "Done",
  online: "Online",
  in_dev: "In Dev",
  abandoned: "Abandoned",
} as const;
export type ProjectStatus = (typeof ProjectStatus)[keyof typeof ProjectStatus];

export const Language = {
  python: "Python",
  typescript: "Typescript",
  go: "Go",
  pawn: "Pawn",
} as const;
export type Language = (typeof Language)[keyof typeof Language];

// BOOKS
export interface Book {
  title: string;
  author: string;
  status: ReadingStatus;
  url: string;
}

// PROJECTS
export interface Project {
  name: string;
  description: string;
  status: ProjectStatus;
  url: string;
  language: Language;
}

// POSTS
export interface MarkdownMetadata {
  title: string;
  topic: string;
  imgUrl: string;
  publishedAt: string;
  [key: string]: unknown;
}

export interface MarkdownPostMetadataAndSlug {
  slug: string;
  metadata: MarkdownMetadata;
}

// SONG
export interface SpotifyTrack {
  name: string;
  album: {
    name: string;
    images: Array<{
      url: string;
      height: number;
      width: number;
    }>;
  };
  artists: Array<{
    name: string;
  }>;
  external_urls: {
    spotify: string;
  };
}

export interface SpotifyCurrentPlayingResponse {
  is_playing: boolean;
  progress_ms: number | null;
  item: SpotifyTrack | null;
}

export interface SpotifyLastPlayedResponse {
  items: Array<{
    track: SpotifyTrack;
    played_at: string;
  }>;
}

// exposed to the frontend
export interface SongResponse {
  name: string;
  artist: string;
  album: string;
  url: string;
  image: string;
  nowPlaying: boolean;
}

// auth
export interface SpotifyTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token?: string;
  scope: string;
}
