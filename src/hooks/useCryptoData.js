import { useEffect, useState, useCallback } from "react";
import { fetchWithFallback } from "../api/cryptoClient";
import { API_ENDPOINTS } from "../config/apiConfig";

export default function useCryptoData(primary, secondary, days) {
  const [coins, setCoins] = useState([]);
  const [rawChart, setRawChart] = useState([]);
  const [fearGreed, setFearGreed] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [markets, primaryChart, secondaryChart, sentiment] =
        await Promise.all([
          fetchWithFallback(API_ENDPOINTS.markets),
          fetchWithFallback(API_ENDPOINTS.chart(primary, days)),
          fetchWithFallback(API_ENDPOINTS.chart(secondary, days)),
          fetch("https://api.alternative.me/fng/")
            .then((r) => r.json())
            .catch(() => null),
        ]);

      setCoins(markets?.data || markets || []);

      setRawChart(
        primaryChart?.prices?.map((p, i) => ({
          time: new Date(p[0]).toLocaleDateString(),
          [primary]: p[1],
          [secondary]: secondaryChart?.prices?.[i]?.[1] ?? null,
        })) || []
      );

      setFearGreed(sentiment?.data?.[0] ?? null);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [primary, secondary, days]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return { coins, rawChart, fearGreed, loading, error, retry: fetchAll };
}
