"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Something went wrong");
    } else {
      alert("User registered successfully! Please login.");
      router.push("/login");
    }
  };

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-5">Register</h1>
      {error && <p className="text-red-500 mb-3">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md">
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} className="p-2 border" required />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="p-2 border" required />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} className="p-2 border" required />
        <button type="submit" className="bg-blue-600 text-white p-2 mt-3 rounded">Register</button>
      </form>
    </main>
  );
}