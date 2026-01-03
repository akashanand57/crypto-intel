export const config = { runtime: "edge" };

export default async function handler() {
  const res = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1",
    { headers: { "Cache-Control": "s-maxage=60" } }
  );

  return new Response(await res.text(), {
    headers: { "Content-Type": "application/json" },
  });
}
