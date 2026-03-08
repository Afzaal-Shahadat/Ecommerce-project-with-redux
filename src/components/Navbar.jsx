"use client";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function Navbar() {
  const { data: session } = useSession()
  return (
    <nav className="bg-black text-white p-4">
      <Link href="/">Home</Link>

      <Link href="/products">Products</Link>

      <Link href="/cart">Cart</Link>
      {!session && <Link href="/login">Login</Link>}
      {!session && <Link href="/register">Register</Link>}
      {session && <span>Welcome {session.user.role}</span>}
      {session && <button onClick={() => signOut()}>Logout</button>}
    </nav>
  )
}