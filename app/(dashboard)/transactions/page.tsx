"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

type Tx = {
  userId: string;
  phone: string;
  type: "Deposit" | "Withdrawal";
  amount: number;
  date: string;
  transaction_id: string;
  status?: string;
  mobile_no?: string;
};

type Filter = "ALL" | "Deposit" | "Withdrawal";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export default function TransactionsPage() {
  const [txs, setTxs] = useState<Tx[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Filter>("ALL");
  const [selected, setSelected] = useState<Tx | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(`${BASE_URL}/api/admin/deposits`)
      .then((r) => r.json())
      .then((d1) => {
        fetch(`${BASE_URL}/api/admin/withdrawals`)
          .then((r) => r.json())
          .then((d2) => {
            const merged = [
              ...(d1.deposits || []),
              ...(d2.withdrawals || []),
            ];
            setTxs(merged);
            setLoading(false);
          });
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = txs
    .filter((t) => (filter === "ALL" ? true : t.type === filter))
    .filter(
      (t) =>
        t.phone?.toLowerCase().includes(search.toLowerCase()) ||
        t.transaction_id?.toLowerCase().includes(search.toLowerCase())
    );

  const totalDeposits = txs
    .filter((t) => t.type === "Deposit")
    .reduce((a, b) => a + b.amount, 0);

  const totalWithdrawals = txs
    .filter((t) => t.type === "Withdrawal")
    .reduce((a, b) => a + b.amount, 0);

  const profit = totalDeposits - totalWithdrawals;

  return (
    <div style={styles.wrapper}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>📊 Transactions Control Center</h1>

        <input
          placeholder="Search user / TX ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />
      </div>

      {/* STATS */}
      <div style={styles.statsRow}>
        <div style={styles.card}>
          <p>Deposits</p>
          <h2 style={{ color: "#4ade80" }}>
            {totalDeposits.toLocaleString()}
          </h2>
        </div>

        <div style={styles.card}>
          <p>Withdrawals</p>
          <h2 style={{ color: "#f87171" }}>
            {totalWithdrawals.toLocaleString()}
          </h2>
        </div>

        <div style={styles.card}>
          <p>Net Profit</p>
          <h2 style={{ color: profit >= 0 ? "#4ade80" : "#f87171" }}>
            {profit.toLocaleString()}
          </h2>
        </div>
      </div>

      {/* FILTER TABS */}
      <div style={styles.tabs}>
        {["ALL", "Deposit", "Withdrawal"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as Filter)}
            style={{
              ...styles.tab,
              background: filter === f ? "#4f46e5" : "#111827",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* TABLE */}
      <div style={styles.tableWrap}>
        {loading ? (
          <p style={{ color: "#aaa" }}>Loading transactions...</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>User</th>
                <th>Type</th>
                <th>Amount</th>
                <th>TX ID</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
               {filtered.length === 0 ? (
    <tr>
      <td colSpan={7} style={{ color: "#94a3b8", textAlign: "center" }}>
        No transactions available
      </td>
    </tr>
  ) : (
              filtered.map((t, i) => (
                <tr key={i} style={styles.row}>
                  <td>{t.phone}</td>

                  <td>
                    <span
                      style={
                        t.type === "Deposit"
                          ? styles.depositBadge
                          : styles.withdrawBadge
                      }
                    >
                      {t.type}
                    </span>
                  </td>

                  <td
                    style={{
                      color:
                        t.type === "Deposit" ? "#4ade80" : "#f87171",
                      fontWeight: "bold",
                    }}
                  >
                    {t.amount}
                  </td>

                  <td style={{ fontSize: 12, color: "#94a3b8" }}>
                    {t.transaction_id}
                  </td>

                  <td style={{ color: "#94a3b8" }}>
                    {new Date(t.date).toLocaleString()}
                  </td>

                  <td>
                    <button
                      onClick={() => setSelected(t)}
                      style={styles.viewBtn}
                    >
                      View
                    </button>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        )}
      </div>

      {/* DRAWER */}
      {selected && (
        <div style={styles.drawer}>
          <div style={styles.drawerContent}>
            <h2>🧾 Transaction Detail</h2>

            <p><b>User:</b> {selected.phone}</p>
            <p><b>Type:</b> {selected.type}</p>
            <p><b>Amount:</b> {selected.amount}</p>
            <p><b>TX ID:</b> {selected.transaction_id}</p>
            <p><b>Date:</b> {selected.date}</p>

            <button
              onClick={() => setSelected(null)}
              style={styles.closeBtn}
            >
              Close
            </button>
          </div>
        </div>
      )}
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

  tabs: {
    display: "flex",
    gap: 10,
    marginBottom: 15,
  },

  tab: {
    padding: "8px 14px",
    borderRadius: 20,
    border: "none",
    color: "white",
    cursor: "pointer",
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

  depositBadge: {
    background: "#16a34a",
    padding: "4px 10px",
    borderRadius: 20,
    fontSize: 12,
  },

  withdrawBadge: {
    background: "#ef4444",
    padding: "4px 10px",
    borderRadius: 20,
    fontSize: 12,
  },

  viewBtn: {
    background: "#4f46e5",
    border: "none",
    padding: "6px 10px",
    borderRadius: 8,
    color: "white",
    cursor: "pointer",
  },

  drawer: {
    position: "fixed",
    right: 0,
    top: 0,
    width: "300px",
    height: "100%",
    background: "#111827",
    borderLeft: "1px solid #1f2937",
    padding: 20,
  },

  drawerContent: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },

  closeBtn: {
    marginTop: 20,
    background: "#ef4444",
    border: "none",
    padding: 10,
    color: "white",
    borderRadius: 8,
    cursor: "pointer",
  },
};