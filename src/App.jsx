import React, { useEffect, useState } from "react";
import TableRow from "./components/TableRow";

function App() {
  const [cryptoData, setCryptoData] = useState([]);

  useEffect(() => {
    const fetchCrypto = async () => {
      try {
        const response = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
        );
        const data = await response.json();
        setCryptoData(data.slice(0, 10));
      } catch (error) {
        console.error("Error fetching crypto data:", error);
      }
    };

    fetchCrypto();
  }, []);

  return (
    <div className="app-container">
      <h2 className="title">📊 Crypto Market</h2>

      <div className="table-wrapper">
        <table className="crypto-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Coin</th>
              <th>Symbol</th>
              <th>Price (USD)</th>
              <th>Market Cap</th>
            </tr>
          </thead>
          <tbody>
            {cryptoData.map((coin) => (
              <TableRow key={coin.id} coin={coin} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
