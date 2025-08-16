"use client";
import { signIn } from "next-auth/react";

export default function Login() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <button
        onClick={() => signIn("keycloak")}
        className="rounded-2xl px-4 py-2 shadow bg-black text-white"
      >
        Sign in with Keycloak
      </button>
    </main>
  );
}
