import type { NextApiRequest, NextApiResponse } from "next";

export default async function market(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { kind, value } = req.query;
  if (
    typeof value !== "string" ||
    !value.trim() ||
    value.length > 120 ||
    (kind !== "search" && kind !== "coins" && kind !== "nfts") ||
    (kind !== "search" && !/^[\w-]+$/.test(value))
  )
    return res.status(400).end();
  const path =
    kind === "search"
      ? "search?query=" + encodeURIComponent(value)
      : kind + "/" + value;
  try {
    const key = process.env.COINGECKO_DEMO_API_KEY;
    const result = await fetch("https://api.coingecko.com/api/v3/" + path, {
      headers: key ? { "x-cg-demo-api-key": key } : {},
      signal: AbortSignal.timeout(12000),
    });
    if (!result.ok) return res.status(result.status).end();
    const data = await result.json();
    res.setHeader("Cache-Control", "public, max-age=60, s-maxage=120");
    res.json(data);
  } catch {
    res.status(502).end();
  }
}
