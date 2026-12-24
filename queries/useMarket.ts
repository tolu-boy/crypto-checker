import { useQuery } from "@tanstack/react-query";

export default function useMarket<T>(
  kind: "search" | "coins" | "nfts",
  value: string
) {
  return useQuery<T, Error>(
    [kind, value],
    async () => {
      const response = await fetch(
        "/api/market?" + new URLSearchParams({ kind, value })
      );
      if (!response.ok)
        throw new Error(
          response.status === 429
            ? "CoinGecko rate limit reached. Please wait a minute."
            : response.status === 404
            ? "Asset not found."
            : "Could not load CoinGecko data. Please try again."
        );
      return response.json();
    },
    { enabled: !!value }
  );
}
