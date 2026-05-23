"use client";

import { useEffect, useState } from "react";

const BASE_URL = "https://youcashm-backend.onrender.com";
type Deposit = {
  phone: string;
  amount: number;
  date: string;
  status: string;
};


export default function DepositsPage() {
 const [deposits, setDeposits] = useState<Deposit[]>([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  const load = async () => {
  try {
    const res = await fetch(`${BASE_URL}/api/deposit/history`);
    const data = await res.json();
    setDeposits(data.deposits || []);
  } catch (err) {
    console.log(err);
  } finally {
    setLoading(false);
  }
};

  load();
}, []);

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Deposits Ledger</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#0f172a", color: "white" }}>
              <th>Phone</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {deposits.map((d, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #ddd" }}>
                <td>{d.phone}</td>
                <td style={{ color: "#16a34a" }}>{d.amount}</td>
                <td>{d.date}</td>
                <td style={{ color: "#16a34a" }}>{d.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}