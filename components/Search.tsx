import { Avatar, Button, Input } from "antd";
import Link from "next/link";
import { useRouter } from "next/router";
import useMarket from "../queries/useMarket";
type Asset = {
  id: string;
  name: string;
  symbol: string;
  thumb: string;
  market_cap_rank?: number;
};
export default function Search({ nft = false }) {
  const router = useRouter();
  const term =
    typeof router.query.q === "string"
      ? router.query.q
      : nft
      ? "ape"
      : "bitcoin";
  const { data, error, isLoading, refetch } = useMarket<{
    coins: Asset[];
    nfts: Asset[];
  }>("search", router.isReady ? term : "");
  const results = (nft ? data?.nfts : data?.coins)
    ?.filter((item) => item.id)
    .slice(0, 10);
  return (
    <main>
      <h1>{nft ? "NFT collections" : "Cryptocurrencies"}</h1>
      <Input.Search
        key={term}
        aria-label="Search assets"
        defaultValue={term}
        enterButton="Search"
        maxLength={120}
        onSearch={(input) => {
          const q = input.trim();
          if (q === term) void refetch();
          else
            void router.push({
              pathname: router.pathname,
              query: q ? { q } : {},
            });
        }}
      />
      <section aria-live="polite">
        {isLoading ? (
          "Loading…"
        ) : error ? (
          <p>
            {error.message} <Button onClick={() => refetch()}>Retry</Button>
          </p>
        ) : results?.length ? (
          results.map((item) => (
            <Link
              className="asset"
              key={item.id}
              href={(nft ? "/nft/" : "/") + encodeURIComponent(item.id)}
            >
              <Avatar src={item.thumb} />
              <strong>{item.name}</strong>
              <span>{item.symbol}</span>
              {item.market_cap_rank && <span>#{item.market_cap_rank}</span>}
            </Link>
          ))
        ) : (
          "No matches. Try a different name."
        )}
      </section>
    </main>
  );
}
