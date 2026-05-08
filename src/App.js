import React, { useEffect, useState } from "react";
import PriceCard from "./components/PriceCard";
import { fetchStockData } from "./services/stockService";
import "./App.css";

function App() {
  const [data, setData] = useState(null);
  const [symbol, setSymbol] = useState("AAPL");

  // Mengambil data setiap symbol berubah
  useEffect(() => {
    fetchStockData(symbol).then(setData);
  }, [symbol]);

  const handleChange = (e) => {
    const newSymbol = e.target.value;
    setSymbol(newSymbol);
    setData(null);
  };

  return (
    <div className="app-container">
      {/* HEADER */}
      <h1 className="title">Price Summary Card</h1>

      {/* DROPDOWN */}
      <div className="dropdown-container">
        <label>Pilih Saham</label>

        <select onChange={handleChange} value={symbol}>
          <option value="AAPL">AAPL</option>
          <option value="MSFT">MSFT</option>
        </select>
      </div>

      {/* CARD */}
      <PriceCard data={data} />
    </div>
  );
}

export default App;