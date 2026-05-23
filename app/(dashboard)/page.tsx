"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

import { useRouter } from "next/navigation";
import { io } from "socket.io-client";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const socket = io(`${BASE_URL ?? ""}/socket/admin`, {
  autoConnect: false,
});

type Summary = {
  totalDeposits: number;
  totalWithdrawals: number;
  profit: number;
};
type FeedItem = {
  message: string;
  time: string;
};
type StatsUpdate = Summary;

type DepositEvent = {
  amount: number;
  phone: string;
};

type WithdrawalEvent = {
  amount: number;
  phone: string;
};

type GameEvent = {
  message: string;
};

export default function HomePage() {

  const router = useRouter();
  const [summary, setSummary] = useState<Summary>({
    totalDeposits: 0,
    totalWithdrawals: 0,
    profit: 0 ,
  });

  const [users, setUsers] = useState(0);
const [feed, setFeed] = useState<FeedItem[]>([]);

 useEffect(() => {
    const token = localStorage.getItem("youcashm_admin_auth");

    if (!token) {
      router.replace("/login");
    }
  }, [router]);
  

  // INITIAL LOAD
  useEffect(() => {
    fetch(`${BASE_URL}/api/admin/transactions`)
      .then((r) => r.json())
      .then((d) => setSummary(d.summary || {}));

    fetch(`${BASE_URL}/api/admin/users`)
      .then((r) => r.json())
      .then((d) => setUsers(d.users?.length || 0));
  }, []);

   const addFeed = (message: string) => {
    setFeed((prev) => [
      {
        message,
        time: new Date().toLocaleTimeString(),
      },
      ...prev.slice(0, 8),
    ]);
  };

  // SOCKET LIVE LAYER
  useEffect(() => {
    socket.on("connect", () => {
      console.log("Admin socket connected");
    });

   socket.on("stats:update", (data: StatsUpdate) => {
  setSummary(data);
});

socket.on("deposit:new", (data: DepositEvent) => {
  setSummary((prev) => ({
    ...prev,
    totalDeposits: prev.totalDeposits + data.amount,
    profit: prev.profit + data.amount,
  }));

  addFeed(`💰 Deposit: ${data.amount} XAF from ${data.phone}`);
});

socket.on("withdrawal:new", (data: WithdrawalEvent) => {
  setSummary((prev) => ({
    ...prev,
    totalWithdrawals: prev.totalWithdrawals + data.amount,
    profit: prev.profit - data.amount,
  }));

  addFeed(`🏧 Withdrawal: ${data.amount} XAF to ${data.phone}`);
});

socket.on("game:event", (data: GameEvent) => {
  addFeed(`🎮 ${data.message}`);
});
    return () => {
      socket.disconnect();
    };
  }, []);

 

  return (
    <div style={styles.wrapper}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>⚡ Admin Control Center</h1>
        <p style={styles.sub}>
          Live financial intelligence & system monitoring
        </p>
      </div>

      {/* KPI CARDS */}
      <div style={styles.grid}>
        <Card title="Users" value={users} color="#60a5fa" />
        <Card
          title="Deposits"
          value={summary.totalDeposits}
          color="#4ade80"
        />
        <Card
          title="Withdrawals"
          value={summary.totalWithdrawals}
          color="#f87171"
        />
        <Card
          title="Net Profit"
          value={summary.profit}
          color={summary.profit >= 0 ? "#4ade80" : "#f87171"}
        />
      </div>

      {/* SYSTEM PANEL */}
      <div style={styles.panelRow}>
        <div style={styles.panel}>
          <h3>🟢 System Status</h3>
          <p>Backend: ONLINE</p>
          <p>Database: CONNECTED</p>
          <p>Game Engine: RUNNING</p>
          <p>Socket: LIVE</p>
        </div>

        <div style={styles.panel}>
          <h3>⚡ Quick Access</h3>
          <a href="/users" style={styles.link}>👥 Users</a>
          <a href="/deposits" style={styles.link}>💰 Deposits</a>
          <a href="/withdrawals" style={styles.link}>🏧 Withdrawals</a>
          <a href="/transactions" style={styles.link}>📊 Transactions</a>
        </div>
      </div>

      {/* LIVE FEED */}
      <div style={styles.activity}>
        <h3>🔥 Live Activity Feed</h3>

        <div style={styles.feed}>
          {feed.length === 0 ? (
            <p style={{ color: "#64748b" }}>Waiting for live events...</p>
          ) : (
            feed.map((f, i) => (
              <p key={i}>
                <span style={{ color: "#64748b" }}>{f.time}</span> —{" "}
                {f.message}
              </p>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- COMPONENT ---------------- */
function Card({
  title,
  value,
  color,
}: {
  title: string;
  value: number;
  color: string;
}) {
  return (
    <div style={{ ...styles.card, borderColor: color }}>
      <p style={{ color: "#94a3b8" }}>{title}</p>
      <h2 style={{ color }}>{value.toLocaleString()}</h2>
    </div>
  );
}

/* ---------------- STYLES ---------------- */
const styles: Record<string, CSSProperties> = {
  wrapper: {
    padding: 20,
    background: "#0b1220",
    minHeight: "100vh",
    color: "white",
    fontFamily: "Arial",
  },

  header: {
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
  },

  sub: {
    color: "#94a3b8",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 15,
    marginTop: 20,
  },

  card: {
    padding: 15,
    borderRadius: 14,
    background: "linear-gradient(145deg, #111827, #0f172a)",
    border: "1px solid #1f2937",
  },

  panelRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 15,
    marginTop: 25,
  },

  panel: {
    background: "#0f172a",
    padding: 15,
    borderRadius: 14,
    border: "1px solid #1f2937",
  },

  link: {
    display: "block",
    marginTop: 8,
    color: "#60a5fa",
    textDecoration: "none",
  },

  activity: {
    marginTop: 25,
    padding: 15,
    background: "#0f172a",
    borderRadius: 14,
    border: "1px solid #1f2937",
  },

  feed: {
    marginTop: 10,
    color: "#e2e8f0",
    lineHeight: "1.8",
    maxHeight: 220,
    overflowY: "auto",
  },
};