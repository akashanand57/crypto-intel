export async function getFearGreed() {
const res = await fetch("https://api.alternative.me/fng/?limit=1");
if (!res.ok) throw new Error("Fear & Greed API failed");
return res.json();
}