import { useRouter } from "next/router";
import { Button } from "antd";
import Link from "next/link";
import useMarket from "../queries/useMarket";
type Details = {
  name: string;
  symbol: string;
  market_cap_rank?: number;
  market_data?: { current_price?: { usd?: number } };
  floor_price?: { usd?: number };
  asset_platform_id?: string;
};
export default function AssetDetails({ nft = false }) {
  const router = useRouter();
  const id = router.query.id;
  const { data, error, refetch } = useMarket<Details>(
    nft ? "nfts" : "coins",
    typeof id === "string" ? id : ""
  );
  const price = nft
    ? data?.floor_price?.usd
    : data?.market_data?.current_price?.usd;
  return (
    <main>
      <Link href={nft ? "/nft" : "/"}>
        ← {nft ? "NFT collections" : "Cryptocurrencies"}
      </Link>
      {error ? (
        <p>
          {error.message} <Button onClick={() => refetch()}>Retry</Button>
        </p>
      ) : data ? (
        <>
          <h1>
            {data.name} ({data.symbol?.toUpperCase()})
          </h1>
          <p>
            {nft ? "Floor price" : "Current price"} ·{" "}
            {typeof price === "number"
              ? price.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                  maximumSignificantDigits: 8,
                })
              : "Unavailable"}
          </p>
          <p>
            {nft ? "Network" : "Market cap rank"} ·{" "}
            {(nft ? data.asset_platform_id : data.market_cap_rank) ??
              "Unavailable"}
          </p>
        </>
      ) : (
        "Loading…"
      )}
    </main>
  );
}
