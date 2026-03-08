import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        await connectDB();

        const user = await User.findOne({ email: credentials.email });
        if (!user) throw new Error("No user found");

        const isValid = await bcrypt.compare(credentials.password, user.password);
        if (!isValid) throw new Error("Incorrect password");

        return user; // returned object goes into JWT
      },
    }),
  ],

  session: { strategy: "jwt" }, // use JWT to store session

  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = user.role; // add role to token
      return token;
    },

    async session({ session, token }) {
      session.user.role = token.role; // add role to session
      return session;
    },
  },

  pages: {
    signIn: "/login", // redirect to our login page
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };