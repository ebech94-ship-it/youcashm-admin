"use client";

import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#020617",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      {/* SIDEBAR */}
      <aside
        style={{
          width: "240px",
          background: "#0f172a",
          padding: "20px",
          borderRight: "1px solid #1e293b",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h2
            style={{
              marginBottom: "30px",
              color: "#22c55e",
            }}
          >
            YouCashM Admin
          </h2>

          <nav
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <NavItem href="/" icon="🏠" text="Dashboard" />
            <NavItem href="/users" icon="👤" text="Users" />
            <NavItem href="/deposits" icon="💰" text="Deposits" />
            <NavItem href="/withdrawals" icon="🏧" text="Withdrawals" />
            <NavItem
              href="/transactions"
              icon="📊"
              text="Transactions"
            />
          </nav>
        </div>

        <LogoutButton />
      </aside>

      {/* MAIN */}
      <main
        style={{
          flex: 1,
          padding: "25px",
        }}
      >
        {children}
      </main>
    </div>
  );
}

function NavItem({
  href,
  icon,
  text,
}: {
  href: string;
  icon: string;
  text: string;
}) {
  return (
    <Link
      href={href}
      style={{
        textDecoration: "none",
        color: "white",
        background: "#111827",
        padding: "12px",
        borderRadius: "10px",
        display: "flex",
        gap: "10px",
        alignItems: "center",
      }}
    >
      <span>{icon}</span>
      <span>{text}</span>
    </Link>
  );
}

function LogoutButton() {
  const handleLogout = () => {
    localStorage.removeItem("youcashm_admin_auth");
    window.location.href = "/login";
  };

  return (
    <button
      onClick={handleLogout}
      style={{
        width: "100%",
        padding: "14px",
        borderRadius: "10px",
        border: "none",
        background: "#ef4444",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer",
        marginTop: "20px",
      }}
    >
      🚪 Logout
    </button>
  );
}