"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({ title: "", price: "", description: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    router.push("/dashboard/products"); // redirect after adding
  };

  return (
    <main className="p-10 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-5">Add Product</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input type="text" name="title" placeholder="Title" value={form.title} onChange={handleChange} className="p-2 border" required />
        <input type="number" name="price" placeholder="Price" value={form.price} onChange={handleChange} className="p-2 border" required />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} className="p-2 border" required />
        <button type="submit" className="bg-green-600 text-white p-2 rounded">Add Product</button>
      </form>
    </main>
  );
}