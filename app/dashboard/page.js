"use client";

import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const user = auth.currentUser;

  return (
    <div>
      <h1 className="bg-pink-500 text-white w-full h-10 text-2xl font-bold text-center">Dashboard</h1>
      <p>Email: {user?.email}</p>

      <button onClick={() => router.push("/todos")}>Go to Todo Manager</button>
    </div>
  );
}
