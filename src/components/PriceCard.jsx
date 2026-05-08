import React from "react";
import "./PriceCard.css";
import { formatNumber } from "../utils/format";

// Mendefinisikan nama
const stockName = {
  AAPL: {
    title: "Apple Inc.",
    code: "AAPL",
  },

  MSFT: {
    title: "Microsoft Corporation",
    code: "MSFT",
  },
};

// Mendefinisikan logo
const stockLogo = {
  AAPL: "/logo/apple--600.png",
  MSFT: "/logo/microsoft--600.png",
};

const PriceCard = ({ data }) => {
  if (!data) return <div className="card loading">Loading...</div>;

  const isUp = parseFloat(data.change) > 0;

  return (
    <div className="card">
      {/* HEADER */}
      <div className="card-header">
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>

          {/* LOGO */}
          <img
            src={stockLogo[data.symbol]}
            alt="logo"
            className="logo"
          />

          {/* Text */}
          <div>
            <h2 className="symbol">
              {stockName[data.symbol].title}
            </h2>
            <p className="label">
              {stockName[data.symbol].code}</p>
          </div>
        </div>

        {/* BADGE */}
        <div className={`badge ${isUp ? "up" : "down"}`}>
          {isUp ? "▲" : "▼"} {data.percent}%
        </div>
      </div>

      {/* PRICE */}
      <div className="price">
        {formatNumber(parseFloat(data.close))}
      </div>

      {/* CHANGE */}
      <div className={`change ${isUp ? "up" : "down"}`}>
        {isUp ? "+" : ""}
        {formatNumber(parseFloat(data.change))} Today
      </div>

      {/* GRID */}
      <div className="grid">
        <div className="item">
          <span>Open</span>
          <b>{formatNumber(parseFloat(data.open))}</b>
        </div>

        <div className="item">
          <span>High</span>
          <b>{formatNumber(parseFloat(data.high))}</b>
        </div>

        <div className="item">
          <span>Low</span>
          <b>{formatNumber(parseFloat(data.low))}</b>
        </div>

        <div className="item">
          <span>Prev</span>
          <b>{formatNumber(parseFloat(data.prev))}</b>
        </div>

        <div className="item full">
          <span>Volume</span>
          <b>{parseInt(data.volume).toLocaleString("id-ID")}</b>
        </div>
      </div>
    </div>
  );
};

export default PriceCard;