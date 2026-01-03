export const API_BASE = "https://api.coingecko.com/api/v3";


export async function getMarket() {
const res = await fetch(`${API_BASE}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1`);
if (!res.ok) throw new Error("Market API failed");
return res.json();
}


export async function getChart(coin, days) {
const res = await fetch(`${API_BASE}/coins/${coin}/market_chart?vs_currency=usd&days=${days}`);
if (!res.ok) throw new Error("Chart API failed");
return res.json();
}