"use client";

import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "@/store/cartSlice";

export default function CartPage() {

  const cartItems = useSelector(state => state.cart.items);

  const dispatch = useDispatch();

  return (
    <main className="p-10">

      <h1 className="text-3xl font-bold mb-5">Cart</h1>

      {cartItems.length === 0 && <p>Your cart is empty</p>}

      {cartItems.map(item => (

        <div key={item._id} className="border p-3 mb-3">

          <h2>{item.title}</h2>

          <p>${item.price}</p>

          <button
            onClick={() => dispatch(removeFromCart(item._id))}
            className="bg-red-600 text-white p-1 rounded"
          >
            Remove
          </button>

        </div>

      ))}

    </main>
  );
}