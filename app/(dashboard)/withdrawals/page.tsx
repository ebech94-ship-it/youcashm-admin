"use client";

import { useEffect, useState } from "react";

const BASE_URL = "https://youcashm-backend.onrender.com";

type Withdrawal = {
  phone: string;
  amount: number;
  mobile_no: string;
  status: string;
};

export default function WithdrawalsPage() {
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    

  const load = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/withdraw/history`);
      const data = await res.json();
      setWithdrawals(data.withdrawals || []);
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
      <h1 style={{ marginBottom: 20 }}>Withdrawals Ledger</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#0f172a", color: "white" }}>
              <th>Phone</th>
              <th>Amount</th>
              <th>Mobile</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {withdrawals.map((w, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #ddd" }}>
                <td>{w.phone}</td>
                <td style={{ color: "#dc2626" }}>{w.amount}</td>
                <td>{w.mobile_no}</td>
                <td
                  style={{
                    color:
                      w.status === "success"
                        ? "#16a34a"
                        : w.status === "pending"
                        ? "#f59e0b"
                        : "#dc2626",
                    fontWeight: "bold",
                  }}
                >
                  {w.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}