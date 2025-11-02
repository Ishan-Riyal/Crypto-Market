import React from "react";

function TableRow({ coin }) {
  return (
    <tr className="table-row">
      <td>{coin.market_cap_rank}</td>
      <td className="coin-name">
        <img src={coin.image} alt={coin.name} className="coin-logo" />
        {coin.name}
      </td>
      <td>{coin.symbol.toUpperCase()}</td>
      <td>${parseFloat(coin.current_price).toFixed(2)}</td>
      <td>${Number(coin.market_cap).toLocaleString()}</td>
    </tr>
  );
}

export default TableRow;
