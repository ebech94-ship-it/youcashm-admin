"use client";

export default function DashboardPage() {
  // temporary mock data (we will replace with API later)
  const stats = {
    users: 124,
    deposits: 58,
    withdrawals: 19,
    systemStatus: "RUNNING",
  };

  return (
    <div>
      <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>
        Admin Dashboard
      </h1>

      {/* GRID CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "15px",
        }}
      >
        <Card title="Users" value={stats.users} />
        <Card title="Deposits" value={stats.deposits} />
        <Card title="Withdrawals" value={stats.withdrawals} />
        <Card
          title="System"
          value={stats.systemStatus}
          highlight={stats.systemStatus === "RUNNING"}
        />
      </div>
    </div>
  );
}

function Card({
  title,
  value,
  highlight,
}: {
  title: string;
  value: string | number;
  highlight?: boolean;
}) {
  return (
    <div
      style={{
        background: "#0f172a",
        color: "white",
        padding: "15px",
        borderRadius: "10px",
        border: highlight ? "2px solid #22c55e" : "1px solid #1e293b",
      }}
    >
      <h3 style={{ marginBottom: "10px", fontSize: "14px", opacity: 0.8 }}>
        {title}
      </h3>

      <p style={{ fontSize: "22px", fontWeight: "bold" }}>{value}</p>
    </div>
  );
}