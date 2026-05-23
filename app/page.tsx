"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem("youcashm_admin_auth");

    if (auth) {
      router.push("/"); // dashboard root (we fix next step)
    } else {
      router.push("/login");
    }
  }, [router]);

  return null;
}