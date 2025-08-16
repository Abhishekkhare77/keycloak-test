"use client";
import React from "react";
import { signOut } from "next-auth/react";

const SignOutBtn = () => {
  return (
    <button onClick={() => signOut({ callbackUrl: "/" })}>Sign Out</button>
  );
};

export default SignOutBtn;
