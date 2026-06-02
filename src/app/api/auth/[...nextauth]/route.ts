import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import * as bcrypt from "bcrypt";
import type { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",

      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Missing email or password");
        }

        // FIND EMPLOYEE
        const employee = await prisma.employee.findUnique({
          where: {
            email: credentials.email,
          },
        });

        if (!employee) {
          throw new Error("Employee not found");
        }

        // CHECK PASSWORD
        const passwordMatch = await bcrypt.compare(
          credentials.password,
          employee.password
        );

        if (!passwordMatch) {
          throw new Error("Invalid password");
        }

        // RETURN USER
        return {
          id: employee.id,
          name: employee.name,
          email: employee.email,
          role: employee.role,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
  async jwt({ token, user }: any) {
    if (user) {
      token.id = user.id as string;
      token.role = (user as any).role;
    }

    return token;
  },

  async session({ session, token }: any) {
    if (session.user) {
      session.user.id = token.id as string;
      (session.user as any).role = token.role;
    }

    return session;
  },
},

  secret: process.env.NEXTAUTH_SECRET,

  pages: {
    signIn: "/login",
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
























