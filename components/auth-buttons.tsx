"use client";
import { signIn, signOut } from "next-auth/react";

export function AuthButtons({ signedIn }: { signedIn: boolean }) {
  if (signedIn) return <button className="button ghost" onClick={() => signOut()}>Sign out</button>;
  return <div className="auth-buttons"><button className="button ghost" onClick={() => signIn("google", { callbackUrl: "/register" })}>Continue with Google</button><button className="button dark" onClick={() => signIn("github", { callbackUrl: "/register" })}>GitHub</button></div>;
}
