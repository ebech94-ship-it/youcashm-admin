"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const BASE_URL = "http://localhost:5000";

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }

      localStorage.setItem("youcashm_admin_auth", data.token);
      router.push("/");
    } catch  {
      setError("Server error");
    }
  };

  return (
    <div style={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#0f172a", color: "white" }}>
      <div style={{ width: 320, padding: 20, border: "1px solid #1e293b", borderRadius: 10 }}>
        <h2>Admin Login</h2>

        <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: "100%", margin: "10px 0", padding: 10 }} />

        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: "100%", marginBottom: 10, padding: 10 }} />

        <button onClick={handleLogin} style={{ width: "100%", padding: 10, background: "#22c55e" }}>
          Login
        </button>

        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
}