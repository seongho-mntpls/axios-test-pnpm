import { customInstance } from "@repo/axios-client";

interface ArtistResponse {
  id: number;
  name: string;
}

export const getArtists = (signal?: AbortSignal) => {
  return customInstance<ArtistResponse>({
    url: `/api/artists`,
    method: "GET",
    signal,
  });
};
