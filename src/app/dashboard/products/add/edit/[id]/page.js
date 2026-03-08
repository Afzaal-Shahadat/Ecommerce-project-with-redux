"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function EditProductPage({ params }) {
  const router = useRouter();
  const [form, setForm] = useState({ title: "", price: "", description: "" });

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`/api/products`);
      const data = await res.json();
      const product = data.find((p) => p._id === params.id);
      if (product) setForm({ title: product.title, price: product.price, description: product.description });
    };
    fetchProduct();
  }, [params.id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: params.id, ...form }),
    });
    router.push("/dashboard/products"); // redirect after update
  };

  return (
    <main className="p-10 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-5">Edit Product</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input type="text" name="title" placeholder="Title" value={form.title} onChange={handleChange} className="p-2 border" required />
        <input type="number" name="price" placeholder="Price" value={form.price} onChange={handleChange} className="p-2 border" required />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} className="p-2 border" required />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded">Update Product</button>
      </form>
    </main>
  );
}