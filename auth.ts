import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { Role } from "@/types/roles";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),

  trustHost: true,

  secret: process.env.AUTH_SECRET,

  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),

    GitHub({
      clientId: process.env.AUTH_GITHUB_ID!,
      clientSecret: process.env.AUTH_GITHUB_SECRET!,
    }),
  ],

  callbacks: {
    async session({ session, user }) {
      if (session.user && user?.id) {
        const databaseUser = await prisma.user.findUnique({
          where: { id: user.id },
          select: { role: true, email: true },
        });

        const adminEmails = process.env.ADMIN_EMAILS
          ? process.env.ADMIN_EMAILS.split(",").map((e) => e.trim().toLowerCase())
          : [];
        const isConfiguredAdmin =
          databaseUser?.role === Role.ADMIN ||
          (!!databaseUser?.email && adminEmails.includes(databaseUser.email.toLowerCase()));

        if (isConfiguredAdmin && databaseUser?.role !== Role.ADMIN) {
          await prisma.user.update({
            where: { id: user.id },
            data: { role: Role.ADMIN },
          });
        }

        session.user.id = user.id;
        session.user.role = isConfiguredAdmin ? Role.ADMIN : Role.USER;
      }
      return session;
    },

    async signIn({ user }) {
      if (user?.email && process.env.ADMIN_EMAILS) {
        const adminEmails = process.env.ADMIN_EMAILS.split(",").map((e) => e.trim().toLowerCase());
        if (adminEmails.includes(user.email.toLowerCase())) {
          await prisma.user.updateMany({
            where: { email: user.email },
            data: { role: Role.ADMIN },
          });
        }
      }
      return true;
    },
  },
});