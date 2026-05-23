"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

type Deposit = {
  userId: string;
  phone: string;
  type: string;
  amount: number;
  date: string;
  transaction_id: string;
};

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export default function DepositsPage() {
  const [deposits, setDeposits] = useState<Deposit[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(`${BASE_URL}/api/admin/deposits`)
      .then((res) => res.json())
      .then((data) => {
        setDeposits(data.deposits || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = deposits.filter(
    (d) =>
      d.phone.toLowerCase().includes(search.toLowerCase()) ||
      d.transaction_id.toLowerCase().includes(search.toLowerCase())
  );

  const totalDeposits = deposits.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div style={styles.wrapper}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>💰 Deposits Panel</h1>

        <input
          placeholder="Search phone or TX ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />
      </div>

      {/* STATS */}
      <div style={styles.statsRow}>
        <div style={styles.card}>
          <p>Total Deposits</p>
          <h2>{deposits.length}</h2>
        </div>

        <div style={styles.card}>
          <p>Total Amount</p>
          <h2 style={{ color: "#4ade80" }}>
            {totalDeposits.toLocaleString()}
          </h2>
        </div>
      </div>

      {/* TABLE */}
      <div style={styles.tableWrap}>
        {loading ? (
          <p style={{ color: "#aaa" }}>Loading deposits...</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Phone</th>
                <th>Amount</th>
                <th>TX ID</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
             {filtered.length === 0 ? (
    <tr>
      <td colSpan={7} style={{ color: "#94a3b8", textAlign: "center" }}>
        No deposits made
      </td>
    </tr>
  ) : (
              filtered.map((d, i) => (
                <tr key={i} style={styles.row}>
                  <td>{d.phone}</td>

                  <td style={{ color: "#4ade80", fontWeight: "bold" }}>
                    {d.amount}
                  </td>

                  <td style={{ fontSize: 12, color: "#94a3b8" }}>
                    {d.transaction_id}
                  </td>

                  <td style={{ color: "#94a3b8" }}>
                    {new Date(d.date).toLocaleString()}
                  </td>

                  <td>
                    <span style={styles.successBadge}>SUCCESS</span>
                  </td>
                </tr>
              ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  wrapper: {
    padding: 20,
    background: "#0b1220",
    minHeight: "100vh",
    color: "white",
    fontFamily: "Arial",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
  },

  search: {
    padding: 10,
    borderRadius: 10,
    border: "1px solid #1f2937",
    background: "#111827",
    color: "white",
    width: 260,
    outline: "none",
  },

  statsRow: {
    display: "flex",
    gap: 15,
    marginBottom: 20,
  },

  card: {
    flex: 1,
    background: "linear-gradient(145deg, #111827, #0f172a)",
    padding: 15,
    borderRadius: 12,
    border: "1px solid #1f2937",
  },

  tableWrap: {
    background: "#0f172a",
    padding: 15,
    borderRadius: 12,
    border: "1px solid #1f2937",
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: 14,
  },

  row: {
    borderBottom: "1px solid #1f2937",
  },

  successBadge: {
    background: "#16a34a",
    padding: "4px 10px",
    borderRadius: 20,
    fontSize: 12,
    fontWeight: "bold",
  },
};