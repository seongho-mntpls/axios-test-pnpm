import { customInstance } from "@repo/axios-client";
export const getArtists = (signal) => {
    return customInstance({
        url: `/api/artists`,
        method: "GET",
        signal,
    });
};
