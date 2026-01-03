import { useMemo, useState } from "react";
import useCryptoData from "../hooks/useCryptoData";
import { normalizeSeries, formatCurrency } from "../utils/format";
import { Skeleton } from "../components/Skeleton";
import { ErrorState } from "../components/ErrorState";
import { Watchlist } from "../components/Watchlist";
import { CoinSelect } from "../components/CoinSelect";
import { TimeframeToggle } from "../components/TimeframeToggle";
import { KPI } from "../components/KPI";
import { AdvancedChart } from "../components/AdvancedChart";

export default function Dashboard() {
  // =====================
  // UI State
  // =====================
  const [primary, setPrimary] = useState("bitcoin");
  const [secondary, setSecondary] = useState("ethereum");
  const [days, setDays] = useState(30);

  // Client-side CRUD (Watchlist)
  const [watchlist, setWatchlist] = useState([]);

  // =====================
  // Data Layer
  // =====================
  const { coins, rawChart, fearGreed, loading, error, retry } = useCryptoData(
    primary,
    secondary,
    days
  );

  // =====================
  // Derived Analytics (Senior-level)
  // =====================
  const processedChart = useMemo(() => {
    if (!Array.isArray(rawChart) || rawChart.length === 0) return [];

    const primarySeries = normalizeSeries(rawChart.map((d) => d[primary]));
    const secondarySeries = normalizeSeries(rawChart.map((d) => d[secondary]));

    return rawChart.map((d, i) => ({
      time: d.time,
      [primary]: primarySeries[i],
      [secondary]: secondarySeries[i],
    }));
  }, [rawChart, primary, secondary]);

  const topMovers = useMemo(() => {
    return coins.slice(0, 3).map((c) => ({
      id: c.id,
      name: c.name,
      price: formatCurrency(c.current_price),
      change: c.price_change_percentage_24h,
    }));
  }, [coins]);

  // =====================
  // UX States
  // =====================
  if (loading) {
    return (
      <div className="p-8 space-y-6">
        <Skeleton className="h-10 w-1/3" />
        <div className="grid md:grid-cols-4 gap-5">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
        <Skeleton className="h-[420px]" />
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={retry} />;
  }

  // =====================
  // Render
  // =====================
  return (
    <div className="min-h-screen bg-slate-950 text-white p-8 space-y-8">
      {/* Header */}
      <header className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">📊 Crypto Intelligence Pro</h1>
          <p className="text-slate-400 text-sm">
            Comparative analytics • Market sentiment • Client-side CRUD
          </p>
        </div>
        <TimeframeToggle value={days} onChange={setDays} />
      </header>

      {/* KPI Grid */}
      <section className="grid md:grid-cols-4 gap-5">
        <KPI
          title="Fear & Greed"
          value={`${fearGreed?.value} (${fearGreed?.value_classification})`}
        />
        {topMovers.map((c) => (
          <KPI key={c.id} title={c.name} value={c.price} trend={c.change} />
        ))}
      </section>

      {/* Controls */}
      <section className="bg-slate-900 p-5 rounded-2xl flex flex-wrap gap-6">
        <CoinSelect
          label="Primary Asset"
          value={primary}
          onChange={setPrimary}
          coins={coins}
        />
        <CoinSelect
          label="Compare With"
          value={secondary}
          onChange={setSecondary}
          coins={coins}
        />
      </section>
      {/* Analytics Chart */}
      <section>
        <AdvancedChart
          data={processedChart}
          primary={primary}
          secondary={secondary}
        />
        <p className="text-xs text-slate-400 mt-2">
          Chart shows normalized performance (%) from selected timeframe
          baseline
        </p>
      </section>

      {/* Insight Panel */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-2xl shadow-xl">
        <h3 className="font-semibold text-lg">Market Insight</h3>
        <p className="text-sm mt-2 text-indigo-100">
          {primary.toUpperCase()} vs {secondary.toUpperCase()} comparison based
          on normalized returns. Current market sentiment indicates
          <span className="font-semibold">
            {" "}
            {fearGreed?.value_classification}
          </span>{" "}
          behavior.
        </p>
      </section>

      {/* Client-side CRUD */}
      <section className="grid md:grid-cols-2 gap-6">
        <Watchlist
          list={watchlist}
          onAdd={(coin) =>
            setWatchlist((prev) => [...new Set([...prev, coin])])
          }
          onRemove={(coin) =>
            setWatchlist((prev) => prev.filter((c) => c !== coin))
          }
        />

        <div className="bg-slate-900 p-5 rounded-2xl">
          <h3 className="font-semibold mb-2">Why this matters</h3>
          <p className="text-sm text-slate-400">
            This dashboard focuses on derived analytics instead of raw prices,
            includes resilient UX states, and demonstrates CRUD operations
            without a backend — mirroring real-world frontend product design.
          </p>
        </div>
      </section>
    </div>
  );
}
