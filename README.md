# Crypto Checker

Search cryptocurrencies and NFT collections by name or symbol. Select a result to view its USD price and market cap rank, or an NFT collection's floor price and network. Data comes from [CoinGecko](https://www.coingecko.com/).

## Run locally

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The initial searches are Bitcoin and Ape. Search for Ethereum and select ETH to check the coin detail view. Open the NFT tab and select a collection to check its floor price. Missing prices appear as unavailable.

## Production

Run `npm run build` followed by `npm start`. Use a Next.js host with API route support. The server requests CoinGecko data through `/api/market` and allows caching for one minute in the browser. Public API requests can be rate limited. Optionally set `COINGECKO_DEMO_API_KEY` in .env.local or the server environment and restart. Keep the key private.
