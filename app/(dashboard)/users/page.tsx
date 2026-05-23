"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

type User = {
  _id: string;
  phone: string;
  balance: number;
  totalBets: number;
  wins: number;
  bestMultiplier: number;
  profit: number;
  createdAt: string;
};

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(`${BASE_URL}/api/admin/users`)
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = users.filter((u) =>
    u.phone.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.wrapper}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>👥 Users Panel</h1>

        <input
          placeholder="Search user phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />
      </div>

      {/* STATS */}
      <div style={styles.statsRow}>
        <div style={styles.card}>
          <p>Total Users</p>
          <h2>{users.length}</h2>
        </div>

        <div style={styles.card}>
          <p>Active Balance Pool</p>
          <h2>
            {users.reduce((sum, u) => sum + u.balance, 0).toLocaleString()}
          </h2>
        </div>
      </div>

      {/* TABLE */}
      <div style={styles.tableWrap}>
        {loading ? (
          <p style={{ color: "#aaa" }}>Loading users...</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Phone</th>
                <th>Balance</th>
                <th>Bets</th>
                <th>Wins</th>
                <th>Best X</th>
                <th>Profit</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
               {filtered.length === 0 ? (
    <tr>
      <td colSpan={7} style={{ color: "#94a3b8", textAlign: "center" }}>
        No users found
      </td>
    </tr>
  ) : (
              filtered.map((u) => (
                <tr key={u._id} style={styles.row}>
                  <td>{u.phone}</td>
                  <td style={{ color: "#4ade80" }}>
                    {u.balance.toFixed(2)}
                  </td>
                  <td>{u.totalBets}</td>
                  <td>{u.wins}</td>
                  <td>x{u.bestMultiplier}</td>
                  <td
                    style={{
                      color: u.profit >= 0 ? "#4ade80" : "#f87171",
                    }}
                  >
                    {u.profit}
                  </td>
                  <td>
                    <span style={styles.activeDot}>● Active</span>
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
    width: 250,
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

  activeDot: {
    color: "#4ade80",
    fontWeight: "bold",
  },
};