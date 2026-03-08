"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    await fetch("/api/products", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    fetchProducts(); // refresh products list
  };

  if (loading) return <p className="p-10">Loading...</p>;

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-5">Dashboard - Products</h1>

      {/* Add Product Button */}
      <Link
        href="/dashboard/products/add"
        className="bg-green-600 text-white p-2 rounded mb-5 inline-block"
      >
        Add Product
      </Link>

      <table className="w-full border mt-5">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Title</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product._id}>
              <td className="p-2 border">{product.title}</td>
              <td className="p-2 border">${product.price}</td>

              <td className="p-2 border flex gap-2">
                <Link
                  href={`/dashboard/products/edit/${product._id}`}
                  className="bg-blue-600 text-white p-1 rounded"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(product._id)}
                  className="bg-red-600 text-white p-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}