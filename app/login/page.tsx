"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const BASE_URL = "https://youcashm-backend.onrender.com";

export default function LoginPage() {
  const router = useRouter();

  const [showForm, setShowForm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
const [phone, setPhone] = useState(() =>
  typeof window !== "undefined"
    ? localStorage.getItem("admin_phone") || ""
    : ""
);

const [password, setPassword] = useState(() =>
  typeof window !== "undefined"
    ? localStorage.getItem("admin_password") || ""
    : ""
);
  
  const handleLogin = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }

      localStorage.setItem(
        "youcashm_admin_auth",
        data.token
      );
localStorage.setItem("admin_phone", phone);
localStorage.setItem("admin_password", password);

      router.replace("/");
    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom right, #020617, #0f172a)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "#111827",
          border: "1px solid #1e293b",
          borderRadius: "20px",
          padding: "35px",
          boxShadow: "0 0 40px rgba(34,197,94,0.15)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "34px",
            marginBottom: "10px",
          }}
        >
          🔐 YouCashM
        </h1>

        <p
          style={{
            textAlign: "center",
            opacity: 0.7,
            marginBottom: "30px",
          }}
        >
          Admin Access Portal
        </p>

        {!showForm ? (
          <button
            onClick={() => setShowForm(true)}
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: "12px",
              border: "none",
              background: "#22c55e",
              color: "black",
              fontWeight: "bold",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            Enter Admin Panel
          </button>
        ) : (
          <>
            <input
              placeholder="Phone Number"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
              style={inputStyle}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              style={inputStyle}
            />

            <button
              onClick={handleLogin}
              disabled={loading}
              style={{
                width: "100%",
                padding: "15px",
                borderRadius: "12px",
                border: "none",
                background: "#22c55e",
                color: "black",
                fontWeight: "bold",
                marginTop: "10px",
                cursor: "pointer",
              }}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            {error && (
              <p
                style={{
                  color: "#ef4444",
                  marginTop: "15px",
                  textAlign: "center",
                }}
              >
                {error}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "15px",
  marginBottom: "15px",
  borderRadius: "12px",
  border: "1px solid #334155",
  background: "#020617",
  color: "white",
  outline: "none",
} as const;