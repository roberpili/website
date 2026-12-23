import "server-only";
import { SpotifyTokenResponse } from "./types";

export async function getSpotifyAccessToken(): Promise<string | null> {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    console.error("missing spotify variables");
    return null;
  }

  try {
    const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString(
      "base64",
    );

    const response = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("spotify token refresh failed:", {
        status: response.status,
        error: await response.text(),
      });

      return null;
    }

    const data: SpotifyTokenResponse = await response.json();

    if (!data.access_token) {
      console.error("spotify: invalid access token response");
      return null;
    }
    return data.access_token;
  } catch (error) {
    console.error("failed: refresh token:", error);
    return null;
  }
}
