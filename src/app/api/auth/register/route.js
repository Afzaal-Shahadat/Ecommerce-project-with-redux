import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    // Connect to MongoDB
    await connectDB();

    // Get data from request
    const { name, email, password } = await req.json();

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return new Response(JSON.stringify({ error: "User already exists" }), { status: 400 });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user with default role "user"
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "user",
    });

    return new Response(JSON.stringify({ message: "User registered successfully", user: { name: user.name, email: user.email, role: user.role } }), { status: 201 });

  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 });
  }
}