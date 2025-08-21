import React from "react";

export default function Dashboard({ transactions }) {
  return (
    <div>
      <h2>📊 Dashboard</h2>
      <div className="card-container">
        <div className="card"><h3>Total Users</h3><p>25</p></div>
        <div className="card"><h3>Total Transactions</h3><p>120</p></div>
        <div className="card"><h3>Balance</h3><p>$5000</p></div>
      </div>

      <h3>Recent Transactions</h3>
      <table>
        <thead>
          <tr><th>ID</th><th>Type</th><th>Amount</th><th>Status</th></tr>
        </thead>
        <tbody>
          {transactions.slice(0,3).map((t,i)=>(
            <tr key={i}>
              <td>{t.id}</td>
              <td>{t.type}</td>
              <td>{t.amount}</td>
              <td>{t.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
