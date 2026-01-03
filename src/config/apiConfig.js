const isProd = import.meta.env.PROD;
const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;

const keyParam = API_KEY ? `&x_cg_demo_api_key=${API_KEY}` : "";

export const API_ENDPOINTS = {
  markets: isProd
    ? ["/api/crypto/markets"]
    : [
        `/cg/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1${keyParam}`
      ],

  chart: (coin, days) =>
    isProd
      ? [`/api/crypto/chart?coin=${coin}&days=${days}`]
      : [
          `/cg/api/v3/coins/${coin}/market_chart?vs_currency=usd&days=${days}${keyParam}`
        ]
};
