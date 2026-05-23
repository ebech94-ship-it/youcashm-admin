const BASE_URL = "http://localhost:5000"; // change to render later

export async function getUsers() {
  const res = await fetch(`${BASE_URL}/api/users`);
  return res.json();
}

export async function getDeposits() {
  const res = await fetch(`${BASE_URL}/api/deposit/history`);
  return res.json();
}

export async function getWithdrawals() {
  const res = await fetch(`${BASE_URL}/api/withdraw/history`);
  return res.json();
}