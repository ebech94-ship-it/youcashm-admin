"use client";

export default function ServicesPage() {
  const services = [
    { name: "Crash Engine", status: "RUNNING" },
    { name: "Bet System", status: "ACTIVE" },
    { name: "Withdraw Engine", status: "STANDBY" },
  ];

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>System Services</h1>

      <div style={{ display: "grid", gap: 10 }}>
        {services.map((s, i) => (
          <div
            key={i}
            style={{
              padding: 15,
              border: "1px solid #ccc",
              borderRadius: 8,
              background: "#0f172a",
              color: "white",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>{s.name}</span>

            <span
              style={{
                color:
                  s.status === "RUNNING"
                    ? "#16a34a"
                    : s.status === "ACTIVE"
                    ? "#3b82f6"
                    : "#f59e0b",
                fontWeight: "bold",
              }}
            >
              {s.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}