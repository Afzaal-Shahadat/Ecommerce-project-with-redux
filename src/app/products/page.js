"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

import { useDispatch } from "react-redux";
import { addToCart } from "@/store/cartSlice";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  const dispatch = useDispatch();

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-5">All Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {products.map((product) => (
          <div key={product._id} className="border p-5 rounded shadow">

            <h2 className="text-xl font-bold">{product.title}</h2>

            <p className="text-gray-600">{product.description}</p>

            <p className="text-green-600 font-semibold">
              ${product.price}
            </p>

            <div className="flex gap-2 mt-3">

              <Link
                href={`/products/${product._id}`}
                className="bg-blue-600 text-white p-2 rounded"
              >
                View Details
              </Link>

              <button
                onClick={() => handleAddToCart(product)}
                className="bg-green-600 text-white p-2 rounded"
              >
                Add to Cart
              </button>

            </div>

          </div>
        ))}
      </div>
    </main>
  );
}