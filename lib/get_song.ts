import { getSpotifyAccessToken } from "./spot_auth";
import {
  SongResponse,
  SpotifyCurrentPlayingResponse,
  SpotifyLastPlayedResponse,
  SpotifyTrack,
} from "./types";

const SPOTIFY_API_URL = "https://api.spotify.com/v1";

export async function getRecentSong(): Promise<SongResponse | null> {
  const accessToken = await getSpotifyAccessToken();
  if (!accessToken) return null;

  try {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    const currentResponse = await fetch(
      `${SPOTIFY_API_URL}/me/player/currently-playing`,
      { headers, cache: "no-store" },
    );

    if (!currentResponse.ok && currentResponse.status !== 204) {
      console.error("currently-playing failed:", {
        status: currentResponse.status,
        body: await currentResponse.text(),
      });
    }

    if (currentResponse.ok) {
      const data: SpotifyCurrentPlayingResponse = await currentResponse.json();

      if (data.is_playing && data.item) {
        return mapSpotifyTrack(data.item, true);
      }
    } else if (currentResponse.status !== 204) {
      console.error("currently-playing failed:", currentResponse.status);
    }

    // fallback
    const recentResponse = await fetch(
      `${SPOTIFY_API_URL}/me/player/recently-played?limit=1`,
      { headers, cache: "no-store" },
    );

    if (!recentResponse.ok) return null;

    const data: SpotifyLastPlayedResponse = await recentResponse.json();

    const track = data.items[0]?.track;
    if (!track) return null;

    return mapSpotifyTrack(track, false);
  } catch (error) {
    console.error("last-played failed:", error);
    return null;
  }
}

function mapSpotifyTrack(
  track: SpotifyTrack,
  nowPlaying: boolean,
): SongResponse {
  return {
    name: track.name,
    artist: track.artists.map((artist) => artist.name).join(", "),
    album: track.album.name,
    url: track.external_urls.spotify,
    image: track.album.images[1]?.url ?? track.album.images[0]?.url ?? "",
    nowPlaying,
  };
}
