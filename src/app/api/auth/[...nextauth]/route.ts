import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

// /api/auth/* (로그인, 콜백 /api/auth/callback/google, 로그아웃, 세션)
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
