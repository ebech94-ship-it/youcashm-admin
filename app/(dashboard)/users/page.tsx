"use client";

import { useEffect, useState } from "react";
import { getUsers } from "@/lib/api/client";

type User = {
  phone: string;
  balance: number;
  totalBets: number;
  wins: number;
  profit: number;
};
export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
   
  const load = async () => {
    const data = await getUsers();
    setUsers(data.users || []);
  };
  
 load();
  }, []);

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Users Ledger</h1>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#0f172a", color: "white" }}>
            <th>Phone</th>
            <th>Balance</th>
            <th>Bets</th>
            <th>Wins</th>
            <th>Profit</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u, i) => (
            <tr key={i} style={{ borderBottom: "1px solid #ddd" }}>
              <td>{u.phone}</td>
              <td style={{ color: "#16a34a" }}>{u.balance}</td>
              <td>{u.totalBets}</td>
              <td>{u.wins}</td>
              <td style={{ color: "#3b82f6" }}>{u.profit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}