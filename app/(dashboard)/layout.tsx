"use client";

import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* SIDEBAR */}
      <aside
        style={{
          width: "220px",
          background: "#0f172a",
          color: "white",
          padding: "20px",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>YouCashM Admin</h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Link href="/users">Users</Link>
          <Link href="/deposits">Deposits</Link>
          <Link href="/withdrawals">Withdrawals</Link>
          <Link href="/services">Services</Link>
        </nav>
      </aside>

      {/* MAIN AREA */}
      <main style={{ flex: 1, padding: "20px" }}>
        {children}
      </main>
    </div>
  );
}