"use client";

import { useMemo, useState } from "react";
import "./page.css";

type Market = {
  symbol: string;
  name: string;
  price: number;
  change: number;
  volume: string;
  category: "Crypto" | "Forex";
  color: string;
  icon: string;
};

const markets: Market[] = [
  { symbol: "BTC/USDT", name: "Bitcoin", price: 67432.18, change: 2.48, volume: "$1.24B", category: "Crypto", color: "#f7931a", icon: "₿" },
  { symbol: "ETH/USDT", name: "Ethereum", price: 3521.76, change: 1.82, volume: "$842.6M", category: "Crypto", color: "#7485ed", icon: "◆" },
  { symbol: "SOL/USDT", name: "Solana", price: 184.92, change: 5.34, volume: "$326.1M", category: "Crypto", color: "#8b5cf6", icon: "◎" },
  { symbol: "BNB/USDT", name: "BNB", price: 594.32, change: -0.74, volume: "$116.8M", category: "Crypto", color: "#e8b830", icon: "⬡" },
  { symbol: "XRP/USDT", name: "XRP", price: 0.6241, change: 0.91, volume: "$94.2M", category: "Crypto", color: "#303b57", icon: "✕" },
  { symbol: "EUR/USD", name: "Euro / US Dollar", price: 1.08426, change: 0.14, volume: "$428.3M", category: "Forex", color: "#4c8df6", icon: "€" },
  { symbol: "GBP/USD", name: "British Pound / US Dollar", price: 1.27184, change: -0.08, volume: "$216.7M", category: "Forex", color: "#8465e8", icon: "£" },
  { symbol: "USD/JPY", name: "US Dollar / Japanese Yen", price: 157.231, change: 0.32, volume: "$184.1M", category: "Forex", color: "#e26376", icon: "¥" },
];

const chartPoints = "0,111 14,105 28,114 42,91 56,98 70,83 84,92 98,66 112,74 126,57 140,63 154,44 168,50 182,35 196,41 210,25 224,34 238,18 252,27 266,12 280,21 294,7 308,17 322,4";

function Logo() {
  return (
    <a className="brand" href="#" aria-label="Aster home">
      <span className="brand-mark"><span /></span>
      <span>aster<span className="brand-period">.</span></span>
    </a>
  );
}

function Sparkline({ negative = false }: { negative?: boolean }) {
  const points = negative
    ? "0,12 8,8 16,13 24,5 32,10 40,7 48,15 56,12 64,18 72,13 80,20"
    : "0,18 8,14 16,17 24,7 32,11 40,5 48,10 56,2 64,8 72,3 80,5";
  const color = negative ? "#ed6b78" : "#20b98a";
  return (
    <svg className="sparkline" viewBox="0 0 80 22" role="img" aria-label={negative ? "Trending down" : "Trending up"}>
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<"All" | "Crypto" | "Forex">("All");
  const [selectedSymbol, setSelectedSymbol] = useState("BTC/USDT");
  const [orderSide, setOrderSide] = useState<"Buy" | "Sell">("Buy");
  const [orderType, setOrderType] = useState<"Market" | "Limit">("Market");
  const [amount, setAmount] = useState("");
  const [timeframe, setTimeframe] = useState("1D");
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  const [watchlist, setWatchlist] = useState<string[]>(["BTC/USDT", "ETH/USDT", "SOL/USDT"]);
  const [orders, setOrders] = useState<Array<{ symbol: string; side: string; amount: string; type: string }>>([]);

  const visibleMarkets = useMemo(() => markets.filter((market) => (
    (activeTab === "All" || market.category === activeTab) &&
    `${market.symbol} ${market.name}`.toLowerCase().includes(search.toLowerCase())
  )), [activeTab, search]);
  const selectedMarket = markets.find((market) => market.symbol === selectedSymbol) ?? markets[0];
  const estimatedTotal = Number(amount || 0);

  function placeDemoOrder() {
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      setNotice("Enter an amount greater than zero to preview an order.");
      return;
    }
    if (orderType === "Limit") {
      setNotice("Limit orders are a preview only in this demo.");
      return;
    }
    setOrders((current) => [{ symbol: selectedSymbol, side: orderSide, amount, type: orderType }, ...current].slice(0, 5));
    setNotice(`${orderSide} order simulated — no real funds were used.`);
    setAmount("");
  }

  return (
    <main className="app-shell">
      <div className="demo-banner">
        <span className="banner-info">i</span>
        <span><strong>Simulation mode</strong> · Prices and balances are illustrative. Orders do not execute on a live exchange.</span>
        <button aria-label="Dismiss notice" onClick={(event) => event.currentTarget.parentElement?.remove()}>×</button>
      </div>

      <header className="topbar">
        <div className="topbar-left">
          <Logo />
          <nav className="main-nav" aria-label="Main navigation">
            <a className="nav-active" href="#markets">Markets</a>
            <a href="#trade">Trade</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#learn">Learn</a>
          </nav>
        </div>
        <div className="topbar-actions">
          <span className="demo-pill"><span /> Demo environment</span>
          <button className="icon-button notification-button" aria-label="Notifications">♧<i /></button>
          <button className="avatar-button" aria-label="Account menu">JD</button>
        </div>
      </header>

      <div className="workspace">
        <aside className="sidebar">
          <div className="side-label">WORKSPACE</div>
          <a className="side-link selected" href="#"><span className="side-icon">◫</span> Overview</a>
          <a className="side-link" href="#markets"><span className="side-icon">⌁</span> Markets</a>
          <a className="side-link" href="#trade"><span className="side-icon">↗</span> Spot trading</a>
          <a className="side-link" href="#portfolio"><span className="side-icon">▤</span> My portfolio</a>
          <div className="sidebar-divider" />
          <div className="side-label">YOUR WATCHLIST</div>
          <div className="watchlist">
            {markets.filter((market) => watchlist.includes(market.symbol)).map((market) => (
              <button className="watchlist-item" key={market.symbol} onClick={() => setSelectedSymbol(market.symbol)}>
                <span className="coin-icon small" style={{ "--coin-color": market.color } as React.CSSProperties}>{market.icon}</span>
                <span className="watchlist-name">{market.symbol.split("/")[0]}<small>{market.symbol.split("/")[1]}</small></span>
                <span className={market.change < 0 ? "negative tiny-change" : "positive tiny-change"}>{market.change > 0 ? "+" : ""}{market.change}%</span>
              </button>
            ))}
            <button className="add-watchlist" onClick={() => setWatchlist((list) => list.includes("EUR/USD") ? list : [...list, "EUR/USD"])}>＋ Add market</button>
          </div>
          <div className="sidebar-bottom">
            <div className="help-card">
              <span className="help-spark">✳</span>
              <strong>New to trading?</strong>
              <p>Explore the basics before you begin.</p>
              <a href="#learn">Explore learning hub <span>→</span></a>
            </div>
            <button className="side-link settings-link"><span className="side-icon">⚙</span> Settings</button>
          </div>
        </aside>

        <section className="main-content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow"><span className="live-dot" /> YOUR TRADING DASHBOARD</div>
              <h1>Good morning, Jordan <span>✦</span></h1>
              <p className="welcome-subtitle">Here&apos;s what&apos;s happening with your portfolio today.</p>
            </div>
            <button className="outline-button" onClick={() => setNotice("Your demo portfolio report is ready to preview.")}><span>⇩</span> Export report</button>
          </div>

          <section className="summary-grid" id="portfolio" aria-label="Portfolio overview">
            <article className="balance-card">
              <div className="balance-top"><span>Total demo balance</span><button aria-label="More balance options">···</button></div>
              <div className="balance-amount">$24,680<span>.50</span><button aria-label="Toggle balance visibility">◉</button></div>
              <div className="balance-change"><span>↗  $1,248.32 (5.32%)</span> <span>past 30 days</span></div>
              <div className="balance-chart" aria-hidden="true">
                <svg viewBox="0 0 390 58" preserveAspectRatio="none"><defs><linearGradient id="balanceFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#92bbff" stopOpacity=".25" /><stop offset="1" stopColor="#92bbff" stopOpacity="0" /></linearGradient></defs><path d="M0 47 C18 45 16 31 34 36 S52 27 68 34 S85 24 104 31 S124 26 139 33 S158 18 174 23 S194 32 210 23 S232 19 245 23 S265 13 281 19 S300 12 315 19 S332 8 348 12 S372 4 390 7 L390 58 L0 58Z" fill="url(#balanceFill)" /><path d="M0 47 C18 45 16 31 34 36 S52 27 68 34 S85 24 104 31 S124 26 139 33 S158 18 174 23 S194 32 210 23 S232 19 245 23 S265 13 281 19 S300 12 315 19 S332 8 348 12 S372 4 390 7" fill="none" stroke="#91baff" strokeWidth="2.2" /></svg>
              </div>
            </article>
            <article className="metric-card">
              <div className="metric-heading">Today&apos;s P&amp;L <span className="metric-icon green">↗</span></div>
              <div className="metric-value">$284.62</div>
              <div className="metric-foot"><span className="positive">+1.17%</span><span className="muted"> vs. yesterday</span><Sparkline /></div>
            </article>
            <article className="metric-card">
              <div className="metric-heading">Assets held <span className="metric-icon blue">◈</span></div>
              <div className="metric-value">8 <span className="metric-unit">assets</span></div>
              <div className="asset-avatars"><span>₿</span><span>◆</span><span>◎</span><span>+5</span><small>Across crypto &amp; forex</small></div>
            </article>
          </section>

          <div className="trade-grid">
            <section className="panel chart-panel" id="trade">
              <div className="chart-header">
                <div className="selected-asset">
                  <span className="coin-icon" style={{ "--coin-color": selectedMarket.color } as React.CSSProperties}>{selectedMarket.icon}</span>
                  <div><h2>{selectedMarket.symbol} <span className="pair-tag">SPOT</span></h2><p>{selectedMarket.name} / Tether</p></div>
                </div>
                <button className="star-button" aria-label="Toggle watchlist" onClick={() => setWatchlist((list) => list.includes(selectedSymbol) ? list.filter((symbol) => symbol !== selectedSymbol) : [...list, selectedSymbol])}>{watchlist.includes(selectedSymbol) ? "★" : "☆"}</button>
              </div>
              <div className="price-strip">
                <div><strong>{selectedMarket.price.toLocaleString("en-US", { minimumFractionDigits: selectedMarket.price < 10 ? 4 : 2, maximumFractionDigits: selectedMarket.price < 10 ? 4 : 2 })}</strong><small>≈ ${selectedMarket.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</small></div>
                <span className={selectedMarket.change < 0 ? "negative" : "positive"}>{selectedMarket.change > 0 ? "+" : ""}{selectedMarket.change}%</span>
                <div className="price-detail"><small>24h High</small><span>{(selectedMarket.price * 1.024).toLocaleString("en-US", { maximumFractionDigits: 2 })}</span></div>
                <div className="price-detail"><small>24h Low</small><span>{(selectedMarket.price * 0.978).toLocaleString("en-US", { maximumFractionDigits: 2 })}</span></div>
                <div className="price-detail volume-detail"><small>24h Volume</small><span>{selectedMarket.volume}</span></div>
              </div>
              <div className="chart-toolbar">
                <div className="timeframes">{["15m", "1H", "4H", "1D", "1W"].map((item) => <button key={item} className={timeframe === item ? "time-active" : ""} onClick={() => setTimeframe(item)}>{item}</button>)}</div>
                <button className="chart-tools">⌗ <span>Indicators</span></button>
                <button className="expand-chart" aria-label="Expand chart">⛶</button>
              </div>
              <div className="chart-area">
                <div className="chart-y-labels"><span>68,000</span><span>67,500</span><span>67,000</span><span>66,500</span><span>66,000</span></div>
                <svg className="main-chart" viewBox="0 0 700 240" preserveAspectRatio="none" role="img" aria-label={`${selectedSymbol} illustrative price chart`}>
                  <defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4285f4" stopOpacity=".16" /><stop offset="1" stopColor="#4285f4" stopOpacity="0" /></linearGradient></defs>
                  {[24, 72, 120, 168, 216].map((y) => <line key={y} x1="0" y1={y} x2="700" y2={y} stroke="#edf1f7" strokeWidth="1" strokeDasharray="3 5" />)}
                  <path d="M0 183 C18 176 25 187 42 167 S67 167 78 151 S97 162 113 144 S133 148 148 128 S167 145 181 123 S199 132 215 111 S236 118 251 98 S268 107 282 92 S301 111 316 97 S336 80 352 89 S372 94 385 70 S404 84 418 71 S435 82 451 57 S468 72 482 62 S501 69 516 48 S536 57 550 41 S572 51 587 35 S604 49 620 29 S639 38 651 20 S680 31 700 13 L700 240 L0 240Z" fill="url(#chartFill)" />
                  <path d="M0 183 C18 176 25 187 42 167 S67 167 78 151 S97 162 113 144 S133 148 148 128 S167 145 181 123 S199 132 215 111 S236 118 251 98 S268 107 282 92 S301 111 316 97 S336 80 352 89 S372 94 385 70 S404 84 418 71 S435 82 451 57 S468 72 482 62 S501 69 516 48 S536 57 550 41 S572 51 587 35 S604 49 620 29 S639 38 651 20 S680 31 700 13" fill="none" stroke="#4b8df8" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
                  <line x1="0" y1="56" x2="700" y2="56" stroke="#8eb5fb" strokeWidth="1" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
                  <circle cx="700" cy="13" r="4" fill="#fff" stroke="#4387f5" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                </svg>
                <div className="chart-x-labels"><span>00:00</span><span>04:00</span><span>08:00</span><span>12:00</span><span>16:00</span><span>20:00</span><span>Now</span></div>
                <div className="chart-price-tag">{selectedMarket.price.toLocaleString("en-US", { maximumFractionDigits: 2 })}</div>
              </div>
            </section>

            <section className="panel order-panel">
              <div className="order-heading"><h2>Place an order</h2><span className="demo-order-tag">DEMO</span></div>
              <div className="buy-sell-tabs"><button className={orderSide === "Buy" ? "buy-active" : ""} onClick={() => setOrderSide("Buy")}>Buy</button><button className={orderSide === "Sell" ? "sell-active" : ""} onClick={() => setOrderSide("Sell")}>Sell</button></div>
              <div className="order-type-tabs"><button className={orderType === "Market" ? "order-type-active" : ""} onClick={() => setOrderType("Market")}>Market</button><button className={orderType === "Limit" ? "order-type-active" : ""} onClick={() => setOrderType("Limit")}>Limit</button><button aria-label="Order type information">ⓘ</button></div>
              {orderType === "Limit" && <label className="field-label">Limit price<input className="order-input" type="number" placeholder={selectedMarket.price.toString()} min="0" /></label>}
              <label className="field-label">Pay with<div className="input-wrap"><input type="number" min="0" value={amount} onChange={(event) => { setAmount(event.target.value); setNotice(""); }} placeholder="0.00" /><span>USD</span></div></label>
              <div className="quick-amounts">{["25%", "50%", "75%", "100%"].map((value) => <button key={value} onClick={() => setAmount((24680.5 * Number(value.replace("%", "")) / 100).toFixed(2))}>{value}</button>)}</div>
              <label className="field-label">Receive<div className="input-wrap receive-input"><span>{selectedMarket.symbol.split("/")[0]}</span><input readOnly value={amount ? (Number(amount) / selectedMarket.price).toFixed(6) : ""} placeholder="0.000000" /><span className="currency-icon" style={{ "--coin-color": selectedMarket.color } as React.CSSProperties}>{selectedMarket.icon}</span></div></label>
              <div className="order-breakdown"><span>Available demo balance</span><strong>$24,680.50 <button onClick={() => setNotice("Demo balance only. Deposits are not available.")}>＋</button></strong></div>
              <div className="order-breakdown"><span>Estimated total</span><strong>${estimatedTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></div>
              <button className={`place-order ${orderSide === "Sell" ? "place-sell" : ""}`} onClick={placeDemoOrder}>{orderSide} {selectedMarket.symbol.split("/")[0]}</button>
              {notice && <p className="order-notice" role="status">{notice}</p>}
              <div className="secure-note"><span>♢</span> Practice safely — this is a simulated order.</div>
            </section>
          </div>

          <section className="panel markets-panel" id="markets">
            <div className="markets-heading">
              <div><h2>Explore markets</h2><p>Find your next opportunity</p></div>
              <label className="market-search"><span>⌕</span><input aria-label="Search markets" placeholder="Search markets" value={search} onChange={(event) => setSearch(event.target.value)} /><kbd>⌘ K</kbd></label>
            </div>
            <div className="market-filters">
              <div className="market-tabs">{(["All", "Crypto", "Forex"] as const).map((tab) => <button key={tab} onClick={() => setActiveTab(tab)} className={activeTab === tab ? "market-tab-active" : ""}>{tab}{tab === "Crypto" && <span>24</span>}</button>)}</div>
              <button className="view-all" onClick={() => { setActiveTab("All"); setSearch(""); }}>View all markets <span>→</span></button>
            </div>
            <div className="table-scroll">
              <table className="market-table">
                <thead><tr><th>Asset / Pair</th><th>Last price</th><th>24h change</th><th>24h volume</th><th>Last 7 days</th><th></th></tr></thead>
                <tbody>
                  {visibleMarkets.slice(0, 5).map((market) => (
                    <tr key={market.symbol} className={selectedSymbol === market.symbol ? "selected-row" : ""} onClick={() => setSelectedSymbol(market.symbol)}>
                      <td><div className="market-asset"><span className="coin-icon small" style={{ "--coin-color": market.color } as React.CSSProperties}>{market.icon}</span><span><strong>{market.symbol}</strong><small>{market.name}</small></span></div></td>
                      <td className="table-price">${market.price.toLocaleString("en-US", { minimumFractionDigits: market.price < 10 ? 4 : 2, maximumFractionDigits: market.price < 10 ? 4 : 2 })}</td>
                      <td><span className={market.change < 0 ? "change-chip negative-chip" : "change-chip positive-chip"}>{market.change > 0 ? "+" : ""}{market.change}%</span></td>
                      <td className="volume-cell">{market.volume}</td>
                      <td><Sparkline negative={market.change < 0} /></td>
                      <td><button className="trade-row-button" onClick={(event) => { event.stopPropagation(); setSelectedSymbol(market.symbol); document.getElementById("trade")?.scrollIntoView({ behavior: "smooth" }); }}>Trade →</button></td>
                    </tr>
                  ))}
                  {visibleMarkets.length === 0 && <tr><td className="empty-markets" colSpan={6}>No markets match your search.</td></tr>}
                </tbody>
              </table>
            </div>
            {orders.length > 0 && <div className="recent-order"><span className="recent-indicator" /><strong>Recent simulated order</strong><span>{orders[0].side} ${Number(orders[0].amount).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD of {orders[0].symbol.split("/")[0]}</span><span className="demo-order-tag">DEMO</span></div>}
          </section>
          <footer className="page-footer"><span>© 2026 Aster Markets</span><span>Demo environment · Educational purposes only</span><div><a href="#learn">Help center</a><a href="#learn">Risk disclosure</a><a href="#learn">Privacy</a></div></footer>
        </section>
      </div>
    </main>
  );
}
