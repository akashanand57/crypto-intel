export const config = { runtime: "edge" };

export default async function handler(req) {
  const { searchParams } = new URL(req.url);
  const coin = searchParams.get("coin");
  const days = searchParams.get("days") || 30;

  const res = await fetch(
    `https://api.coingecko.com/api/v3/coins/${coin}/market_chart?vs_currency=usd&days=${days}`,
    { headers: { "Cache-Control": "s-maxage=120" } }
  );

  return new Response(await res.text(), {
    headers: { "Content-Type": "application/json" },
  });
}
