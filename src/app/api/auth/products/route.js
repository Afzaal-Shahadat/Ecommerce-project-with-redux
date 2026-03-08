import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import { getToken } from "next-auth/jwt";

// Secret for NextAuth JWT
const secret = process.env.NEXTAUTH_SECRET;

export async function GET(req) {
  try {
    await connectDB();
    const products = await Product.find();
    return new Response(JSON.stringify(products), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Failed to fetch products" }), { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectDB();

    // Check admin
    const token = await getToken({ req, secret });
    if (!token || token.role !== "admin") {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }

    const { title, price, description } = await req.json();
    const product = await Product.create({ title, price, description });
    return new Response(JSON.stringify(product), { status: 201 });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Failed to create product" }), { status: 500 });
  }
}

export async function PUT(req) {
  try {
    await connectDB();

    const token = await getToken({ req, secret });
    if (!token || token.role !== "admin") {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }

    const { id, title, price, description } = await req.json();
    const product = await Product.findByIdAndUpdate(id, { title, price, description }, { new: true });
    return new Response(JSON.stringify(product), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Failed to update product" }), { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    await connectDB();

    const token = await getToken({ req, secret });
    if (!token || token.role !== "admin") {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }

    const { id } = await req.json();
    await Product.findByIdAndDelete(id);
    return new Response(JSON.stringify({ message: "Product deleted" }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Failed to delete product" }), { status: 500 });
  }
}