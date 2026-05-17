import { useState } from "react";

export default function PremiumTradingApp() {
  const [activeTab, setActiveTab] = useState("signals");

  const signals = [
    { pair: "EUR/USD", type: "BUY", confidence: "82%", time: "1 MIN" },
    { pair: "GBP/USD", type: "SELL", confidence: "76%", time: "5 MIN" },
    { pair: "USD/JPY", type: "BUY", confidence: "88%", time: "1 MIN" }
  ];

  return (
    <div style={{minHeight:'100vh',background:'#000',color:'#fff',padding:'20px'}}>
      <h1 style={{color:'#00ff88'}}>AI Trading Pro</h1>

      <div style={{display:'grid',gap:'20px',marginTop:'20px'}}>
        {signals.map((signal, index) => (
          <div key={index} style={{
            background:'#111',
            padding:'20px',
            borderRadius:'20px'
          }}>
            <h2>{signal.pair}</h2>
            <p>Signal: {signal.type}</p>
            <p>Confidence: {signal.confidence}</p>
            <p>Timeframe: {signal.time}</p>
          </div>
        ))}
      </div>

      <p style={{marginTop:'40px',color:'#888'}}>
        Educational demo only — no guaranteed trading results.
      </p>
    </div>
  );
}
